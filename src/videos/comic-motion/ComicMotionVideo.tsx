import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { calmInterpolate } from "../../core/motion";
import { ComicFxOverlay } from "./ComicFxOverlay";
import { ComicMotionProps, ComicSceneItem } from "./types";
import timelineData from "./timeline.json";
import rawCaptionsData from "./captions.json";

export interface WordTiming {
  word: string;
  start: number;
  end: number;
}

export interface CaptionChunk {
  start: number;
  end: number;
  words: WordTiming[];
}

interface CaptionsPayload {
  durationSeconds?: number;
  chunks?: CaptionChunk[];
}

const SCENES = timelineData as ComicSceneItem[];
const CAPTIONS_PAYLOAD = rawCaptionsData as unknown as CaptionsPayload;

// Format teks: hanya huruf pertama pada awal tampilan yang kapital, selebihnya huruf kecil
const formatSentenceCaseWord = (rawWord: string, isFirstInChunk: boolean): string => {
  const lower = rawWord.toLowerCase();
  if (!isFirstInChunk) return lower;
  return lower.replace(
    /^([^a-zA-ZÀ-ÿ]*)([a-zA-ZÀ-ÿ])/,
    (_match, prefix: string, firstChar: string) => `${prefix}${firstChar.toUpperCase()}`
  );
};

// Bangun cadangan kapsul 4-kata bila captions.json lokal belum diisi Whisper
const buildFallbackChunks = (): CaptionChunk[] => {
  const chunks: CaptionChunk[] = [];
  for (const sc of SCENES) {
    const tokens = (sc.caption || "").trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) continue;
    const totalChars = tokens.reduce((acc, t) => acc + Math.max(2, t.length), 0);
    const dur = Math.max(0.25, sc.endSec - sc.startSec);
    let cursor = sc.startSec;
    const timed: WordTiming[] = tokens.map((token) => {
      const share = (Math.max(2, token.length) / totalChars) * dur;
      const item = { word: token, start: cursor, end: cursor + share };
      cursor += share;
      return item;
    });

    let bucket: WordTiming[] = [];
    for (const w of timed) {
      const chars = bucket.reduce((a, x) => a + x.word.length + 1, 0) + w.word.length;
      if (bucket.length >= 4 || (bucket.length >= 2 && chars > 24)) {
        chunks.push({
          start: bucket[0].start,
          end: bucket[bucket.length - 1].end,
          words: bucket,
        });
        bucket = [];
      }
      bucket.push(w);
    }
    if (bucket.length > 0) {
      chunks.push({
        start: bucket[0].start,
        end: bucket[bucket.length - 1].end,
        words: bucket,
      });
    }
  }
  return chunks;
};

const CAPTION_CHUNKS: CaptionChunk[] =
  Array.isArray(CAPTIONS_PAYLOAD.chunks) && CAPTIONS_PAYLOAD.chunks.length > 0
    ? CAPTIONS_PAYLOAD.chunks
    : buildFallbackChunks();

const ComicSceneView: React.FC<{
  scene: ComicSceneItem;
  durationInFrames: number;
  projectFolder: string;
  imageExt: string;
  enableSfx: boolean;
}> = ({ scene, durationInFrames, projectFolder, imageExt, enableSfx }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const enterDur = scene.transition === "punch-cut" ? 6 : 10;
  const p = calmInterpolate(frame, [0, enterDur], [0, 1]);

  let outerTransform = "";
  let outerClip: string | undefined = undefined;
  let outerOp = 1;

  if (scene.transition === "punch-cut") {
    outerTransform = `scale(${1.18 - p * 0.18})`;
    outerOp = Math.min(1, frame / 2);
  } else if (scene.transition === "zoom-through") {
    outerTransform = `scale(${1.42 - p * 0.42})`;
    outerOp = p;
  } else if (scene.transition === "whip-left") {
    outerTransform = `translateX(${(1 - p) * width}px) scaleX(${1 + (1 - p) * 0.08})`;
  } else if (scene.transition === "whip-up") {
    outerTransform = `translateY(${(1 - p) * height}px)`;
  } else if (scene.transition === "curtain-wipe") {
    const edge = p * 135;
    outerClip = `polygon(0% 0%, ${edge}% 0%, ${Math.max(0, edge - 35)}% 100%, 0% 100%)`;
  } else if (scene.transition === "iris-circle") {
    outerClip = `circle(${p * 125}% at 50% 48%)`;
  }

  const t = calmInterpolate(frame, [0, durationInFrames], [0, 1]);
  let camTransform = "scale(1.04)";
  if (scene.camera === "crash-zoom") {
    const z = calmInterpolate(frame, [0, 12], [1.28, 1.08]) + t * 0.06;
    camTransform = `scale(${z})`;
  } else if (scene.camera === "push-in") {
    camTransform = `scale(${1.02 + t * 0.12})`;
  } else if (scene.camera === "pull-out") {
    camTransform = `scale(${1.16 - t * 0.12})`;
  } else if (scene.camera === "pan-left") {
    camTransform = `scale(1.12) translateX(${32 - t * 64}px)`;
  } else if (scene.camera === "pan-right") {
    camTransform = `scale(1.12) translateX(${-32 + t * 64}px)`;
  } else if (scene.camera === "dutch-tilt") {
    const deg = -2.5 + t * 5;
    camTransform = `scale(1.14) rotate(${deg}deg)`;
  }

  const shakeActive = (scene.fx === "shock-flash" || scene.fx === "zap-bolt") && frame < 18;
  const shakeDecay = shakeActive ? 1 - frame / 18 : 0;
  const shakeX = shakeActive ? Math.sin(frame * 2.8) * 18 * shakeDecay : 0;
  const shakeY = shakeActive ? Math.cos(frame * 3.4) * 14 * shakeDecay : 0;

  const imgPath = `scenes/${projectFolder}/${String(scene.index).padStart(2, "0")}.${imageExt}`;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#141C17",
        transform: outerTransform || undefined,
        clipPath: outerClip,
        opacity: outerOp,
        overflow: "hidden",
      }}
    >
      {enableSfx && scene.sfx ? (
        <Sequence from={0} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${scene.sfx}.wav`)} volume={0.45} />
        </Sequence>
      ) : null}

      <AbsoluteFill
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px) ${camTransform}`,
          transformOrigin: "50% 45%",
        }}
      >
        <Img
          src={staticFile(imgPath)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      <ComicFxOverlay fx={scene.fx} callout={scene.callout} />
    </AbsoluteFill>
  );
};

// Subtitel Presisi: Fon Arial Ramping, Latar Hitam Transparan, Kapital Awal Saja, Tanpa Efek Melembung
const SyncedSubtitleLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;
  const nowSec = frame / Math.max(1, fps);

  const activeCaption = CAPTION_CHUNKS.find(
    (c) => nowSec >= c.start - 0.05 && nowSec <= c.end + 0.12
  );

  if (!activeCaption) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: isVertical ? Math.round(height * 0.155) : Math.round(height * 0.08),
        left: Math.round(width * 0.06),
        right: Math.round(width * 0.06),
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "fit-content",
          maxWidth: isVertical ? 900 : 1400,
          boxSizing: "border-box",
          backgroundColor: "rgba(0, 0, 0, 0.72)",
          padding: isVertical ? "14px 30px" : "12px 26px",
          borderRadius: 18,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          rowGap: 6,
          columnGap: isVertical ? 14 : 12,
          textAlign: "center",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        {activeCaption.words.map((w, idx) => {
          const isSpeaking = nowSec >= w.start - 0.04 && nowSec <= w.end + 0.06;
          const isSpoken = nowSec > w.end + 0.06;
          const displayWord = formatSentenceCaseWord(w.word, idx === 0);

          return (
            <span
              key={`${idx}-${w.start}`}
              style={{
                fontFamily: "Arial, Helvetica, sans-serif",
                fontSize: isVertical ? 46 : 38,
                fontWeight: 700,
                lineHeight: 1.28,
                color: isSpeaking
                  ? "#FFD166"
                  : isSpoken
                  ? "#FFFFFF"
                  : "rgba(255, 255, 255, 0.78)",
                textShadow: "0 2px 4px rgba(0, 0, 0, 0.75)",
              }}
            >
              {displayWord}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const ComicMotionVideo: React.FC<ComicMotionProps> = ({
  projectFolder,
  imageExt,
  audioFile,
  enableAudio,
  enableSfx,
  enableCaptions,
}) => {
  const { fps } = useVideoConfig();
  const overlap = 10;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#141C17",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {enableAudio && audioFile ? <Audio src={staticFile(audioFile)} volume={1} /> : null}

      {SCENES.map((scene, idx) => {
        const from = Math.round(scene.startSec * fps);
        const end = Math.round(scene.endSec * fps);
        const isLast = idx === SCENES.length - 1;
        const activeDur = Math.max(15, end - from);
        const dur = activeDur + (isLast ? 0 : overlap);
        return (
          <Sequence key={`${scene.index}-${idx}`} from={from} durationInFrames={dur}>
            <ComicSceneView
              scene={scene}
              durationInFrames={dur}
              projectFolder={projectFolder}
              imageExt={imageExt}
              enableSfx={enableSfx}
            />
          </Sequence>
        );
      })}

      {enableCaptions ? <SyncedSubtitleLayer /> : null}
    </AbsoluteFill>
  );
};