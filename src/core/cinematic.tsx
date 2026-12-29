import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { calmInterpolate } from "./motion";

export type TransitionKind =
  | "punch-cut"
  | "zoom-through"
  | "whip-left"
  | "whip-up"
  | "curtain-wipe"
  | "iris-circle";

export type CameraMove =
  | "push-in"
  | "pull-out"
  | "pan-left"
  | "pan-right"
  | "tilt-up"
  | "static";

export type SfxName =
  | "whoosh"
  | "ting"
  | "pop"
  | "zap"
  | "click"
  | "tick"
  | "impact"
  | "chime";

export interface SfxCue {
  sound: SfxName;
  atFrame: number;
  volume?: number;
}

interface SceneStageProps {
  durationInFrames: number;
  transition: TransitionKind;
  camera: CameraMove;
  backgroundColor: string;
  darkMood?: boolean;
  caption?: string;
  highlightWord?: string;
  accentColor?: string;
  sfxCues?: SfxCue[];
  enableSfx?: boolean;
  children: React.ReactNode;
}

export const SceneStage: React.FC<SceneStageProps> = ({
  durationInFrames,
  transition,
  camera,
  backgroundColor,
  darkMood = false,
  caption,
  highlightWord,
  accentColor = "#DD6E4F",
  sfxCues = [],
  enableSfx = true,
  children,
}) => {
  const frame = useCurrentFrame();

  // 1. Kalkulasi transisi masuk (10-12 frame yang lincah namun mulus)
  const enterDur = transition === "punch-cut" ? 8 : 12;
  const p = calmInterpolate(frame, [0, enterDur], [0, 1]);

  let outerTransform = "";
  let outerClipPath: string | undefined = undefined;
  let outerOpacity = 1;

  if (transition === "punch-cut") {
    const s = 1.12 - p * 0.12;
    outerTransform = `scale(${s})`;
    outerOpacity = Math.min(1, frame / 3);
  } else if (transition === "zoom-through") {
    const s = 1.38 - p * 0.38;
    outerTransform = `scale(${s})`;
    outerOpacity = p;
  } else if (transition === "whip-left") {
    const tx = (1 - p) * 1080;
    const stretch = 1 + (1 - p) * 0.08;
    outerTransform = `translateX(${tx}px) scaleX(${stretch})`;
  } else if (transition === "whip-up") {
    const ty = (1 - p) * 1920;
    outerTransform = `translateY(${ty}px)`;
  } else if (transition === "curtain-wipe") {
    const edge = p * 135;
    outerClipPath = `polygon(0% 0%, ${edge}% 0%, ${Math.max(0, edge - 35)}% 100%, 0% 100%)`;
  } else if (transition === "iris-circle") {
    const rad = p * 125;
    outerClipPath = `circle(${rad}% at 50% 44%)`;
  }

  // 2. Gerak kamera virtual berkelanjutan agar layar tidak pernah mati
  const camT = calmInterpolate(frame, [0, durationInFrames], [0, 1]);
  let camTransform = "scale(1)";
  if (camera === "push-in") {
    camTransform = `scale(${1 + camT * 0.085})`;
  } else if (camera === "pull-out") {
    camTransform = `scale(${1.09 - camT * 0.09})`;
  } else if (camera === "pan-left") {
    camTransform = `scale(1.07) translateX(${26 - camT * 52}px)`;
  } else if (camera === "pan-right") {
    camTransform = `scale(1.07) translateX(${-26 + camT * 52}px)`;
  } else if (camera === "tilt-up") {
    camTransform = `scale(1.07) translateY(${30 - camT * 60}px)`;
  }

  // 3. Animasi masuk subtitel kinetik
  const capP = calmInterpolate(frame, [4, 15], [0, 1]);

  const renderCaptionText = (text: string, hl?: string) => {
    if (!hl) return text;
    const idx = text.toLowerCase().indexOf(hl.toLowerCase());
    if (idx === -1) return text;
    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + hl.length);
    const after = text.slice(idx + hl.length);
    return (
      <>
        {before}
        <span
          style={{
            color: darkMood ? "#F4CA64" : accentColor,
            textDecoration: "underline",
            textDecorationThickness: "6px",
            textUnderlineOffset: "8px",
          }}
        >
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        clipPath: outerClipPath,
        transform: outerTransform || undefined,
        opacity: outerOpacity,
        overflow: "hidden",
      }}
    >
      {/* Pemutar Efek Suara (SFX) Sinkron */}
      {enableSfx &&
        sfxCues.map((cue, idx) => (
          <Sequence key={idx} from={Math.max(0, cue.atFrame)} durationInFrames={45}>
            <Audio src={staticFile(`sfx/${cue.sound}.wav`)} volume={cue.volume ?? 0.42} />
          </Sequence>
        ))}

      {/* Lapisan Kamera Virtual */}
      <AbsoluteFill style={{ transform: camTransform, transformOrigin: "50% 45%" }}>
        {children}
      </AbsoluteFill>

      {/* Lapisan Partikel Atmosfer Ringan + Vignette Sinematik */}
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id={`vig-${transition}-${darkMood ? "d" : "l"}`} cx="50%" cy="45%" r="68%">
            <stop offset="60%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#0F1713" stopOpacity={darkMood ? "0.42" : "0.14"} />
          </radialGradient>
        </defs>
        {/* 5 partikel debu cahaya halus yang melayang */}
        {[
          { x: 160, y: 420, r: 5, sp: 0.7 },
          { x: 890, y: 540, r: 7, sp: 0.9 },
          { x: 240, y: 1180, r: 6, sp: 0.5 },
          { x: 820, y: 1090, r: 4, sp: 1.1 },
          { x: 540, y: 290, r: 5, sp: 0.6 },
        ].map((dot, i) => (
          <circle
            key={i}
            cx={dot.x + Math.sin(frame * 0.05 * dot.sp + i) * 16}
            cy={dot.y - frame * 0.45 * dot.sp}
            r={dot.r}
            fill={darkMood ? "#F4CA64" : "#FAF7F0"}
            opacity={darkMood ? 0.28 : 0.45}
          />
        ))}
        <rect
          x="0"
          y="0"
          width="1080"
          height="1920"
          fill={`url(#vig-${transition}-${darkMood ? "d" : "l"})`}
        />
      </svg>

      {/* Subtitel Kinetik di Zona Aman Vertikal 9:16 */}
      {caption ? (
        <div
          style={{
            position: "absolute",
            bottom: 290,
            left: 78,
            right: 98,
            display: "flex",
            justifyContent: "center",
            pointerEvents: "none",
            opacity: capP,
            transform: `translateY(${(1 - capP) * 26}px) scale(${0.96 + capP * 0.04})`,
          }}
        >
          <div
            style={{
              backgroundColor: darkMood ? "rgba(18, 28, 22, 0.86)" : "rgba(250, 247, 240, 0.94)",
              color: darkMood ? "#F4EFE6" : "#1E2D24",
              padding: "24px 36px",
              borderRadius: 28,
              borderBottom: `8px solid ${darkMood ? "#F4CA64" : accentColor}`,
              boxShadow: "0 18px 40px rgba(18, 28, 22, 0.16)",
              fontSize: 44,
              lineHeight: 1.24,
              fontWeight: 800,
              textAlign: "center",
              letterSpacing: -0.5,
            }}
          >
            {renderCaptionText(caption, highlightWord)}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};