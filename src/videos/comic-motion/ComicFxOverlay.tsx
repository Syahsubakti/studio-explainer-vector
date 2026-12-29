import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { calmInterpolate } from "../../core/motion";
import { ComicSceneItem } from "./types";

interface FxProps {
  fx: ComicSceneItem["fx"];
  callout?: string;
}

const BURST_POINTS =
  "0,-116 26,-62 84,-98 72,-40 134,-34 86,8 128,62 66,58 70,112 16,74 -22,118 -44,64 -108,84 -78,28 -134,-6 -76,-36 -104,-92 -42,-64";

export const ComicFxOverlay: React.FC<FxProps> = ({ fx, callout }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // 1. Shock Flash (kilatan putih-kuning tajam di awal adegan)
  const flashOp =
    fx === "shock-flash" || fx === "zap-bolt"
      ? calmInterpolate(frame, [0, 3, 9], [0.85, 0.35, 0])
      : 0;

  // 2. Animasi masuk lencana bintang komik modern (overshoot cepat ala komik)
  const popScale = calmInterpolate(frame, [1, 7, 12], [0.15, 1.1, 1.0]);
  const popRot = Math.sin(frame * 0.22) * 2.4 - 7;
  const sparklePulse1 = 0.72 + Math.sin(frame * 0.45) * 0.28;
  const sparklePulse2 = 0.72 + Math.cos(frame * 0.45 + 1.2) * 0.28;

  // 3. Speed Lines berdenyut
  const linePulse = 0.72 + Math.sin(frame * 1.4) * 0.25;

  const badgeFontSize = callout && callout.length > 6 ? 34 : 42;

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
        <pattern id="badge-halftone" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="2.2" fill="#FFF8DC" opacity="0.34" />
        </pattern>
        <linearGradient id="badge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF3B5C" />
          <stop offset="55%" stopColor="#FF6B2B" />
          <stop offset="100%" stopColor="#FFB703" />
        </linearGradient>
        <linearGradient id="badge-sheen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <clipPath id="badge-burst-clip">
          <polygon points={BURST_POINTS} />
        </clipPath>
        <radialGradient id="comic-vig" cx="50%" cy="48%" r="70%">
          <stop offset="58%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#0D1410" stopOpacity="0.42" />
        </radialGradient>
      </defs>

      {/* Halftone & Vignette Komik */}
      {fx === "halftone" ? (
        <rect x="0" y="0" width={width} height={height} fill="url(#comic-dots)" opacity="0.55" />
      ) : null}
      <rect x="0" y="0" width={width} height={height} fill="url(#comic-vig)" />

      {/* Speed Lines Radial (Garis Kecepatan Anime/Komik) */}
      {fx === "speed-lines" || fx === "shock-flash" ? (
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

      {/* Lencana Ledakan Bintang Komik Modern (Neo-Comic Callout) */}
      {callout ? (
        <g
          transform={`translate(${width * 0.76}, ${height * 0.2}) rotate(${popRot}) scale(${popScale * 0.92})`}
        >
          {/* Garis gerak energi modern di sekitar lencana */}
          <line x1="-152" y1="-58" x2="-122" y2="-44" stroke="#FFD166" strokeWidth="6" strokeLinecap="round" />
          <line x1="128" y1="-88" x2="154" y2="-106" stroke="#4CC9F0" strokeWidth="6" strokeLinecap="round" />
          <line x1="130" y1="68" x2="158" y2="82" stroke="#FFD166" strokeWidth="6" strokeLinecap="round" />

          {/* Bayangan tinta tegas neo-comic */}
          <polygon points={BURST_POINTS} transform="translate(10, 12)" fill="#0B1020" />

          {/* Badan utama bergradasi cerah + bingkai tinta hitam tegas */}
          <polygon
            points={BURST_POINTS}
            fill="url(#badge-grad)"
            stroke="#0B1020"
            strokeWidth="8"
            strokeLinejoin="round"
          />

          {/* Tekstur bintik halftone & kilap atas di dalam lencana */}
          <g clipPath="url(#badge-burst-clip)">
            <rect x="-150" y="-140" width="300" height="280" fill="url(#badge-halftone)" />
            <ellipse cx="-18" cy="-76" rx="115" ry="58" fill="url(#badge-sheen)" />
          </g>

          {/* Garis aksen bagian dalam agar berdimensi */}
          <polygon
            points={BURST_POINTS}
            transform="scale(0.84)"
            fill="none"
            stroke="#FFF3B0"
            strokeWidth="3.5"
            strokeLinejoin="round"
            opacity="0.7"
          />

          {/* Bintang kilau 4-sudut ala komik modern */}
          <g transform={`translate(-118, -92) scale(${sparklePulse1})`}>
            <path
              d="M 0,-22 Q 3,-3 22,0 Q 3,3 0,22 Q -3,3 -22,0 Q -3,-3 0,-22 Z"
              fill="#FFF3B0"
              stroke="#0B1020"
              strokeWidth="3"
            />
          </g>
          <g transform={`translate(122, -62) scale(${sparklePulse2 * 0.8})`}>
            <path
              d="M 0,-20 Q 3,-3 20,0 Q 3,3 0,20 Q -3,3 -20,0 Q -3,-3 0,-20 Z"
              fill="#4CC9F0"
              stroke="#0B1020"
              strokeWidth="3"
            />
          </g>
          <g transform={`translate(-108, 86) scale(${sparklePulse2 * 0.68})`}>
            <path
              d="M 0,-18 Q 3,-3 18,0 Q 3,3 0,18 Q -3,3 -18,0 Q -3,-3 0,-18 Z"
              fill="#FFD166"
              stroke="#0B1020"
              strokeWidth="3"
            />
          </g>

          {/* Teks miring tebal berbayangan tajam */}
          <text
            x="4"
            y="18"
            textAnchor="middle"
            fill="#0B1020"
            fontFamily="'Arial Black', Arial, Helvetica, sans-serif"
            fontSize={badgeFontSize}
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="1"
          >
            {callout}
          </text>
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Arial Black', Arial, Helvetica, sans-serif"
            fontSize={badgeFontSize}
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="1"
            stroke="#0B1020"
            strokeWidth="2.5"
            paintOrder="stroke fill"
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