import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { calmInterpolate } from "../../core/motion";
import { ComicSceneItem } from "./types";

interface FxProps {
  fx: ComicSceneItem["fx"];
  callout?: string;
}

export const ComicFxOverlay: React.FC<FxProps> = ({ fx, callout }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // 1. Shock Flash (kilatan putih-kuning tajam di 6 frame awal)
  const flashOp =
    fx === "shock-flash" || fx === "zap-bolt"
      ? calmInterpolate(frame, [0, 3, 9], [0.85, 0.35, 0])
      : 0;

  // 2. Starburst Callout Pop-up
  const popScale = calmInterpolate(frame, [2, 10], [0.2, 1]);
  const popRot = Math.sin(frame * 0.25) * 3 - 8;

  // 3. Speed Lines berdenyut
  const linePulse = 0.72 + Math.sin(frame * 1.4) * 0.25;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <defs>
        <pattern id="comic-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="3.2" fill="#0F1713" opacity="0.22" />
        </pattern>
        <radialGradient id="comic-vig" cx="50%" cy="48%" r="70%">
          <stop offset="58%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#0D1410" stopOpacity="0.45" />
        </radialGradient>
      </defs>

      {/* Halftone & Vignette Komik */}
      {fx === "halftone" ? (
        <rect x="0" y="0" width={width} height={height} fill="url(#comic-dots)" opacity="0.55" />
      ) : null}
      <rect x="0" y="0" width={width} height={height} fill="url(#comic-vig)" />

      {/* Speed Lines Radial (Garis Kecepatan Anime/Komik) */}
      {(fx === "speed-lines" || fx === "shock-flash") ? (
        <g transform={`translate(${width / 2}, ${height * 0.46})`} opacity={linePulse}>
          {Array.from({ length: 28 }).map((_, i) => {
            const angle = (i * 360) / 28 + (frame % 3) * 2;
            const innerR = Math.min(width, height) * (0.34 + (i % 3) * 0.04);
            const outerR = Math.max(width, height) * 0.95;
            const sw = i % 2 === 0 ? 7 : 3;
            return (
              <line
                key={i}
                x1={Math.cos((angle * Math.PI) / 180) * innerR}
                y1={Math.sin((angle * Math.PI) / 180) * innerR}
                x2={Math.cos((angle * Math.PI) / 180) * outerR}
                y2={Math.sin((angle * Math.PI) / 180) * outerR}
                stroke={i % 4 === 0 ? "#F4CA64" : "#FAF7F0"}
                strokeWidth={sw}
                opacity="0.72"
              />
            );
          })}
        </g>
      ) : null}

      {/* Sambaran Petir Listrik (Zap Bolt) */}
      {fx === "zap-bolt" && frame < 26 ? (
        <g opacity={frame % 4 < 2 ? 0.95 : 0.4}>
          <polygon
            points={`${width * 0.14},${height * 0.18} ${width * 0.36},${height * 0.34} ${width * 0.28},${height * 0.36} ${width * 0.46},${height * 0.52} ${width * 0.22},${height * 0.4} ${width * 0.3},${height * 0.37}`}
            fill="#F4CA64"
            stroke="#FAF7F0"
            strokeWidth="4"
          />
          <polygon
            points={`${width * 0.88},${height * 0.22} ${width * 0.65},${height * 0.38} ${width * 0.74},${height * 0.4} ${width * 0.56},${height * 0.56} ${width * 0.8},${height * 0.43} ${width * 0.72},${height * 0.4}`}
            fill="#F4CA64"
            stroke="#FAF7F0"
            strokeWidth="4"
          />
        </g>
      ) : null}

      {/* Stiker Ledakan Komik (Starburst Callout) */}
      {callout ? (
        <g
          transform={`translate(${width * 0.75}, ${height * 0.22}) rotate(${popRot}) scale(${popScale})`}
        >
          <polygon
            points="0,-118 32,-68 95,-92 78,-32 135,-10 82,28 112,86 46,72 20,124 -22,74 -88,96 -68,36 -130,8 -76,-30 -102,-88 -38,-68"
            fill="#DD6E4F"
            stroke="#1E2D24"
            strokeWidth="10"
          />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#FAF7F0"
            fontSize="44"
            fontWeight="900"
            stroke="#1E2D24"
            strokeWidth="3"
          >
            {callout}
          </text>
        </g>
      ) : null}

      {/* Kilatan Impact Flash */}
      {flashOp > 0 ? (
        <rect x="0" y="0" width={width} height={height} fill="#FFF9E6" opacity={flashOp} />
      ) : null}
    </svg>
  );
};