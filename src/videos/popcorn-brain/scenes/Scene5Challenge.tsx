import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CalmPalette } from "../../../themes/themes";
import { calmInterpolate } from "../../../core/motion";
import { getSceneOpacity } from "../schema";

interface SceneProps {
  palette: CalmPalette;
  durationInFrames: number;
}

export const Scene5Challenge: React.FC<SceneProps> = ({ palette, durationInFrames }) => {
  const frame = useCurrentFrame();
  const opacity = getSceneOpacity(frame, durationInFrames, 14);

  const cloudX = calmInterpolate(frame, [0, durationInFrames], [-35, 65]);
  const phoneDropY = calmInterpolate(frame, [16, 56], [-90, 0]);
  const ringProgress = calmInterpolate(frame, [40, durationInFrames - 20], [0, 1]);
  const rippleScale = 1 + ((frame % 75) / 75) * 0.45;
  const rippleOp = (1 - (frame % 75) / 75) * 0.35;

  const circumference = 2 * Math.PI * 102;

  return (
    <AbsoluteFill style={{ backgroundColor: palette.background, opacity }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="s5-window-clip">
            <path d="M 270 760 L 270 500 A 270 270 0 0 1 810 500 L 810 760 Z" />
          </clipPath>
          <clipPath id="s5-cloud-clip">
            <rect x="380" y="420" width="190" height="44" rx="22" />
            <circle cx="448" cy="422" r="34" />
            <circle cx="508" cy="430" r="26" />
          </clipPath>
        </defs>

        {/* Jendela Lengkung Nordic — Langit Hening */}
        <g>
          {/* Bingkai luar half-split */}
          <path d="M 250 778 L 250 500 A 290 290 0 0 1 830 500 L 830 778 Z" fill={palette.surface} />
          <g clipPath="url(#s5-window-clip)">
            <rect x="260" y="210" width="560" height="560" fill="#DDE8EC" />
            <rect x="260" y="545" width="560" height="230" fill="#F2DFC4" />
            {/* Matahari hangat */}
            <circle cx="670" cy="435" r="95" fill="#FAF6EC" opacity="0.55" />
            <circle cx="670" cy="435" r="56" fill="#E9B44C" />
            {/* Awan bergerak perlahan */}
            <g transform={`translate(${cloudX}, 0)`}>
              <g clipPath="url(#s5-cloud-clip)">
                <rect x="360" y="370" width="230" height="105" fill="#FAF7F0" />
                <rect x="360" y="446" width="230" height="26" fill="#7EB6CE" opacity="0.22" />
              </g>
            </g>
            {/* Bukit siluet tenang */}
            <path d="M 240 760 Q 430 610 620 695 T 840 660 L 840 780 L 240 780 Z" fill={palette.secondary} />
          </g>
          {/* Palang kayu jendela */}
          <rect x="533" y="230" width="14" height="530" fill={palette.background} />
          <rect x="270" y="535" width="540" height="14" fill={palette.background} />
        </g>

        {/* Meja Kayu Minimalis */}
        <rect x="0" y="965" width="1080" height="955" fill={palette.surface} />
        <rect x="0" y="965" width="1080" height="12" fill="#FAF7F0" opacity="0.65" />

        {/* Cincin Napas Tenang di sekitar Ponsel */}
        <ellipse
          cx="350"
          cy="1040"
          rx={165 * rippleScale}
          ry={34 * rippleScale}
          fill="none"
          stroke={palette.secondary}
          strokeWidth="5"
          opacity={rippleOp}
        />

        {/* Ponsel Diletakkan Telungkup — Flat 2.0 */}
        <g transform={`translate(350, ${1025 + phoneDropY})`}>
          <ellipse cx="0" cy="28" rx="158" ry="22" fill="#1F2F24" opacity="0.24" />
          {/* Badan ponsel perspektif telungkup half-split */}
          <polygon points="-148,14 -88,-32 148,-32 88,14" fill={palette.primary} />
          <polygon points="0,-32 148,-32 88,14 0,14" fill="#2A422F" />
          {/* Tepi ketebalan ponsel */}
          <polygon points="-148,14 88,14 88,26 -148,26" fill="#1F2F24" />
          {/* Modul kamera belakang menandakan ponsel telungkup */}
          <rect x="-82" y="-22" width="44" height="18" rx="7" fill="#1F2F24" />
          <circle cx="-68" cy="-13" r="4" fill="#7EB6CE" />
          <circle cx="-50" cy="-13" r="4" fill="#7EB6CE" />
          {/* Kilau halus punggung ponsel */}
          <line x1="-18" y1="-22" x2="62" y2="-22" stroke="#FAF7F0" strokeWidth="5" strokeLinecap="round" opacity="0.4" />
        </g>

        {/* Pengatur Waktu 03:00 Bulat di Kanan */}
        <g transform="translate(755, 965)">
          <circle cx="0" cy="14" r="118" fill="#1F2F24" opacity="0.1" />
          <circle cx="0" cy="0" r="118" fill="#FAF7F0" />
          <circle cx="0" cy="0" r="102" fill="none" stroke={palette.surface} strokeWidth="14" />
          <circle
            cx="0"
            cy="0"
            r="102"
            fill="none"
            stroke={palette.secondary}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - ringProgress)}
            transform="rotate(-90)"
          />
          <text x="0" y="14" textAnchor="middle" fill={palette.textPrimary} fontSize="54" fontWeight="800">
            03:00
          </text>
          <text x="0" y="48" textAnchor="middle" fill={palette.textSecondary} fontSize="20" fontWeight="700" letterSpacing="2">
            MENIT HENING
          </text>
        </g>
      </svg>

      {/* Tipografi Area Aman */}
      <div
        style={{
          position: "absolute",
          top: 1160,
          left: 88,
          right: 108,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 64, height: 7, borderRadius: 4, backgroundColor: palette.secondary }} />
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 3, color: palette.primary, textTransform: "uppercase" }}>
            MULAI HARI INI
          </span>
        </div>
        <h2 style={{ margin: 0, fontSize: 64, lineHeight: 1.1, fontWeight: 800, color: palette.textPrimary }}>
          Tantangan 3 Menit
        </h2>
        <p style={{ margin: 0, fontSize: 34, lineHeight: 1.4, color: palette.textSecondary, fontWeight: 500 }}>
          Letakkan HP, tatap langit atau dinding, dan izinkan otak bernapas dalam hening.
        </p>
      </div>
    </AbsoluteFill>
  );
};