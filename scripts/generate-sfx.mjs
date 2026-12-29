import fs from "fs";
import path from "path";

const SR = 44100;
const outDir = path.join(process.cwd(), "public", "sfx");
fs.mkdirSync(outDir, { recursive: true });

function writeWav(filename, samples) {
  const numSamples = samples.length;
  const dataSize = numSamples * 2;
  const buf = Buffer.alloc(44 + dataSize);

  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(outDir, filename), buf);
  console.log("[SFX] Dibuat: public/sfx/" + filename);
}

function makeSamples(durationSec, fn) {
  const n = Math.floor(SR * durationSec);
  const arr = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = fn(i / SR, i, n);
  }
  return arr;
}

// 1. WHOOSH: Filtered sweeping air swoosh untuk transisi cepat
{
  let lp = 0;
  let hpPrev = 0;
  const dur = 0.42;
  const samples = makeSamples(dur, (t) => {
    const p = t / dur;
    const env = Math.pow(Math.sin(Math.PI * p), 1.45);
    const noise = Math.random() * 2 - 1;
    const alpha = 0.025 + 0.24 * Math.sin(Math.PI * p);
    lp = lp + alpha * (noise - lp);
    const body = Math.sin(2 * Math.PI * (140 + 260 * Math.sin(Math.PI * p)) * t) * 0.16;
    const out = (lp * 1.45 - hpPrev * 0.35 + body) * env;
    hpPrev = lp;
    return out * 0.85;
  });
  writeWav("whoosh.wav", samples);
}

// 2. TING: Bell kristal jernih untuk highlight & poin penting
{
  const dur = 0.72;
  const samples = makeSamples(dur, (t) => {
    const attack = Math.min(1, t / 0.005);
    const f1 = Math.sin(2 * Math.PI * 1567.98 * t) * Math.exp(-t * 6.2) * 0.52;
    const f2 = Math.sin(2 * Math.PI * 3135.96 * t) * Math.exp(-t * 9.5) * 0.28;
    const f3 = Math.sin(2 * Math.PI * 4703.94 * t) * Math.exp(-t * 14.0) * 0.14;
    return (f1 + f2 + f3) * attack;
  });
  writeWav("ting.wav", samples);
}

// 3. POP: Gelembung vektor renyah saat ikon/kartu muncul
{
  const dur = 0.14;
  let phase = 0;
  const samples = makeSamples(dur, (t) => {
    const freq = 230 + 620 * Math.pow(t / dur, 0.7);
    phase += (2 * Math.PI * freq) / SR;
    const attack = Math.min(1, t / 0.004);
    const env = Math.exp(-t * 26) * attack;
    return Math.sin(phase) * env * 0.82;
  });
  writeWav("pop.wav", samples);
}

// 4. ZAP: Sengatan listrik tajam untuk efek petir/setrum
{
  const dur = 0.36;
  let phase = 0;
  const samples = makeSamples(dur, (t) => {
    const mod = Math.sin(2 * Math.PI * 68 * t) * 180;
    const freq = 155 + mod + (Math.random() - 0.5) * 95;
    phase += (2 * Math.PI * freq) / SR;
    const saw = ((phase / Math.PI) % 2) - 1;
    const crackle = (Math.random() > 0.84 ? (Math.random() * 2 - 1) * 0.9 : 0);
    const attack = Math.min(1, t / 0.006);
    const env = Math.exp(-t * 8.2) * attack;
    return (saw * 0.48 + crackle * 0.55) * env * 0.78;
  });
  writeWav("zap.wav", samples);
}

// 5. CLICK: Sakelar mekanis tajam (layar mati / lampu sorot menyala)
{
  const dur = 0.09;
  const samples = makeSamples(dur, (t) => {
    const attack = Math.min(1, t / 0.002);
    const tone = Math.sin(2 * Math.PI * 980 * t) * Math.exp(-t * 58) * 0.55;
    const snap = (Math.random() * 2 - 1) * Math.exp(-t * 95) * 0.45;
    return (tone + snap) * attack;
  });
  writeWav("click.wav", samples);
}

// 6. TICK: Detik jam dinding bersih
{
  const dur = 0.09;
  const samples = makeSamples(dur, (t) => {
    const attack = Math.min(1, t / 0.0015);
    const a = Math.sin(2 * Math.PI * 1650 * t) * Math.exp(-t * 62) * 0.45;
    const b = Math.sin(2 * Math.PI * 3400 * t) * Math.exp(-t * 85) * 0.3;
    return (a + b) * attack;
  });
  writeWav("tick.wav", samples);
}

// 7. IMPACT: Hentakan sub-bass hangat (hook & stempel)
{
  const dur = 0.48;
  let phase = 0;
  const samples = makeSamples(dur, (t) => {
    const freq = 44 + 92 * Math.exp(-t * 14);
    phase += (2 * Math.PI * freq) / SR;
    const attack = Math.min(1, t / 0.006);
    const env = Math.exp(-t * 5.8) * attack;
    const thud = Math.sin(phase) * 0.82;
    const punch = (Math.random() * 2 - 1) * Math.exp(-t * 48) * 0.22;
    return (thud + punch) * env;
  });
  writeWav("impact.wav", samples);
}

// 8. CHIME: Akor hangat berkilau untuk momen inspirasi / DMN
{
  const dur = 1.1;
  const notes = [523.25, 659.25, 783.99, 987.77];
  const samples = makeSamples(dur, (t) => {
    let sum = 0;
    for (let i = 0; i < notes.length; i++) {
      const lt = t - i * 0.055;
      if (lt > 0) {
        const att = Math.min(1, lt / 0.012);
        sum += Math.sin(2 * Math.PI * notes[i] * lt) * Math.exp(-lt * 4.2) * att * 0.24;
      }
    }
    return sum;
  });
  writeWav("chime.wav", samples);
}