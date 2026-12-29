import argparse
import difflib
import json
import re
from pathlib import Path
from typing import Any, Dict, List

from faster_whisper import WhisperModel

TYPO_MAP = {
    "popkon": "popcorn",
    "popkorn": "popcorn",
    "bren": "brain",
    "dopamine": "dopamin",
    "virjinia": "Virginia",
    "disetrumnya": "disetrum",
    "notif": "notifikasi",
    "amygdala": "amigdala",
    "amigdalanya": "amigdala",
    "velkro": "velcro",
    "teplon": "teflon",
    "negativiti": "negativity",
    "diupdate": "di-update",
    "greget": "greget",
}

ALIGN_ALIASES = {
    "gak": ["enggak"],
    "ga": ["enggak"],
    "nggak": ["enggak"],
    "ngga": ["enggak"],
    "1": ["satu"],
    "2": ["dua"],
    "3": ["tiga"],
    "5": ["lima"],
    "10": ["sepuluh"],
    "15": ["lima", "belas"],
    "190": ["seratus", "sembilan", "puluh"],
    "diupdate": ["di", "update"],
    "di-update": ["di", "update"],
}


def norm_word(w: str) -> str:
    return re.sub(r"[^a-z0-9]", "", w.lower())


def expand_for_align(w: str) -> List[str]:
    n = norm_word(w)
    if not n:
        return []
    return ALIGN_ALIASES.get(n, [n])


def clean_indonesian_token(token: str) -> str:
    raw = token.strip()
    if not raw:
        return ""
    m = re.match(r"^([^A-Za-z0-9-]*)([A-Za-z0-9-]+)([^A-Za-z0-9-]*)$", raw)
    if not m:
        return raw
    pre, core, post = m.groups()
    low = core.lower()
    if low in TYPO_MAP:
        fixed = TYPO_MAP[low]
        if core[0].isupper() and fixed[0].islower():
            fixed = fixed.capitalize()
        return f"{pre}{fixed}{post}"
    return raw


def build_caption_chunks(words: List[Dict[str, Any]], max_words: int = 4) -> List[Dict[str, Any]]:
    if not words:
        return []
    chunks: List[Dict[str, Any]] = []
    current: List[Dict[str, Any]] = []

    for idx, w in enumerate(words):
        current.append(w)
        token = w["word"]
        ends_sentence = bool(re.search(r"[.!?,;:]$", token))
        next_gap = (words[idx + 1]["start"] - w["end"]) if idx + 1 < len(words) else 0.0
        long_pause = next_gap > 0.38
        char_len = sum(len(x["word"]) for x in current) + max(0, len(current) - 1)

        if (
            len(current) >= max_words
            or (ends_sentence and len(current) >= 2)
            or long_pause
            or (len(current) >= 2 and char_len >= 24)
        ):
            chunks.append(
                {
                    "start": current[0]["start"],
                    "end": current[-1]["end"],
                    "words": current,
                }
            )
            current = []

    if current:
        chunks.append(
            {
                "start": current[0]["start"],
                "end": current[-1]["end"],
                "words": current,
            }
        )

    for i in range(len(chunks) - 1):
        gap = chunks[i + 1]["start"] - chunks[i]["end"]
        if 0 < gap < 0.25:
            chunks[i]["end"] = chunks[i + 1]["start"]

    return chunks


def main():
    parser = argparse.ArgumentParser(description="Whisper AI Sync v2.1 untuk ComicMotionVideo")
    parser.add_argument("--audio", required=True, help="Path file audio MP3/WAV")
    parser.add_argument("--timeline", default="src/videos/comic-motion/timeline.json")
    parser.add_argument("--captions", default="src/videos/comic-motion/captions.json")
    parser.add_argument("--model", default="small", help="base atau small")
    parser.add_argument("--lang", default="id", help="Kode bahasa audio")
    args = parser.parse_args()

    audio_path = Path(args.audio)
    timeline_path = Path(args.timeline)
    captions_path = Path(args.captions)

    if not audio_path.exists():
        raise FileNotFoundError(f"Audio tidak ditemukan: {audio_path}")

    print(f"[1/3] Memuat Whisper AI '{args.model}' (CPU int8, VAD Filter aktif)...")
    model = WhisperModel(args.model, device="cpu", compute_type="int8")

    segments_gen, info = model.transcribe(
        str(audio_path),
        language=args.lang,
        initial_prompt=(
            "Edukasi psikologi bahasa Indonesia yang jelas dan akurat. Negativity bias, amigdala, "
            "alarm bahaya, super paranoid, di-update, perekat velcro, licin seperti teflon, "
            "menetralisir luka, sepuluh pujian, satu hinaan, jam dua pagi, lima pengalaman positif, "
            "lima detik, lima hari, terngiang-ngiang, kolom komentar."
        ),
        word_timestamps=True,
        vad_filter=True,
        vad_parameters={"min_silence_duration_ms": 280},
    )

    words: List[Dict[str, Any]] = []
    for seg in segments_gen:
        if not seg.words:
            continue
        for w in seg.words:
            token = clean_indonesian_token(w.word)
            if token:
                words.append(
                    {
                        "word": token,
                        "start": round(float(w.start), 3),
                        "end": round(float(w.end), 3),
                    }
                )

    if not words:
        raise RuntimeError("Whisper tidak mendeteksi kata pada audio.")

    duration = float(getattr(info, "duration", 0.0) or 0.0)
    if duration <= 0:
        duration = float(words[-1]["end"]) + 0.5
    duration = round(max(5.0, duration), 3)

    chunks = build_caption_chunks(words, max_words=4)
    print(f"[2/3] Terdeteksi {len(words)} kata -> {len(chunks)} kapsul subtitel | Durasi: {duration:.2f} detik.")

    captions_path.write_text(
        json.dumps({"durationSeconds": duration, "chunks": chunks}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"    -> Tersimpan: {captions_path}")

    if not timeline_path.exists():
        return

    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))

    # Pecah & seragamkan token naskah serta token hasil Whisper
    script_tokens: List[str] = []
    scene_ranges = []
    for sc in timeline:
        st_i = len(script_tokens)
        for raw_w in sc.get("caption", "").split():
            script_tokens.extend(expand_for_align(raw_w))
        en_i = len(script_tokens)
        scene_ranges.append((st_i, en_i))

    whisper_tokens: List[str] = []
    whisper_token_to_word: List[int] = []
    for w_idx, w in enumerate(words):
        for tk in expand_for_align(w["word"]):
            whisper_tokens.append(tk)
            whisper_token_to_word.append(w_idx)

    matcher = difflib.SequenceMatcher(None, script_tokens, whisper_tokens, autojunk=False)
    mapped: List[Any] = [None] * len(script_tokens)

    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                mapped[i1 + k] = whisper_token_to_word[j1 + k]
        elif tag == "replace":
            s_len = max(1, i2 - i1)
            w_len = max(1, j2 - j1)
            for k in range(i2 - i1):
                j_pos = min(len(whisper_token_to_word) - 1, j1 + int((k / s_len) * w_len))
                mapped[i1 + k] = whisper_token_to_word[j_pos]

    # Interpolasi linear yang akurat untuk token yang belum terpetakan
    n_tok = len(mapped)
    known_indices = [idx for idx, val in enumerate(mapped) if val is not None]
    if not known_indices:
        raise RuntimeError("Pemetaan naskah ke hasil transkrip gagal.")

    for idx in range(n_tok):
        if mapped[idx] is not None:
            continue
        prev_k = max((k for k in known_indices if k < idx), default=None)
        next_k = min((k for k in known_indices if k > idx), default=None)
        if prev_k is None:
            mapped[idx] = mapped[next_k]
        elif next_k is None:
            mapped[idx] = mapped[prev_k]
        else:
            frac = (idx - prev_k) / max(1, next_k - prev_k)
            mapped[idx] = int(round(mapped[prev_k] + (mapped[next_k] - mapped[prev_k]) * frac))

    starts: List[float] = []
    for s_idx, (t_start, t_end) in enumerate(scene_ranges):
        if s_idx == 0:
            starts.append(0.0)
            continue
        if t_start < n_tok:
            w_idx = mapped[t_start]
            sec = max(0.0, float(words[w_idx]["start"]) - 0.05)
        else:
            sec = starts[-1] + 1.5
        sec = max(starts[-1] + 0.55, sec)
        starts.append(round(sec, 3))

    final_end = round(max(duration, float(words[-1]["end"]) + 0.4), 3)
    for s_idx, sc in enumerate(timeline):
        sc["startSec"] = starts[s_idx]
        sc["endSec"] = starts[s_idx + 1] if s_idx < len(timeline) - 1 else max(starts[s_idx] + 1.0, final_end)

    timeline_path.write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"[3/3] Selesai! {len(timeline)} adegan di {timeline_path} terkunci 100% ke audio.")


if __name__ == "__main__":
    main()