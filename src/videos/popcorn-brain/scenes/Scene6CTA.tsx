import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CalmPalette } from "../../../themes/themes";
import { calmInterpolate } from "../../../core/motion";
import { getSceneOpacity } from "../schema";

interface SceneProps {
  palette: CalmPalette;
  durationInFrames: number;
}

export const Scene6CTA: React.FC<SceneProps> = ({ palette, durationInFrames }) => {
  const frame = useCurrentFrame();
  const opacity = getSceneOpacity(frame, durationInFrames, 14);

  const chargePct = Math.round(calmInterpolate(frame, [10, 95], [20, 100]));
  const bar1 = calmInterpolate(frame, [10, 28], [0, 1]);
  const bar2 = calmInterpolate(frame, [28, 48], [0, 1]);
  const bar3 = calmInterpolate(frame, [48, 70], [0, 1]);
  const bar4 = calmInterpolate(frame, [70, 95], [0, 1]);

  const cardY = calmInterpolate(frame, [30, 68], [32, 0]);
  const cardOp = calmInterpolate(frame, [30, 62], [0, 1]);
  const ctaPulse = 1 + Math.sin(frame * 0.14) * 0.03;

  return (
    <AbsoluteFill style={{ backgroundColor: palette.background, opacity }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        {/* Ambient Spotlight Halo */}
        <circle cx="540" cy="690" r="395" fill="#FAF6EC" opacity="0.65" />
        <circle cx="540" cy="690" r="260" fill={palette.secondary} opacity="0.18" />

        {/* Meja pijakan bawah */}
        <rect x="0" y="960" width="1080" height="960" fill={palette.surface} />
        <rect x="0" y="960" width="1080" height="10" fill="#FAF7F0" opacity="0.65" />

        {/* Baterai Otak Vertikal — Flat 2.0 Half-Split + Contact Shadow */}
        <g transform="translate(540, 690)">
          <ellipse cx="0" cy="272" rx="160" ry="22" fill="#1F2F24" opacity="0.24" />
          {/* Kutub atas baterai */}
          <rect x="-56" y="-246" width="56" height="36" rx="10" fill="#5D7565" />
          <rect x="0" y="-246" width="56" height="36" rx="10" fill="#3D5244" />
          {/* Rangka luar baterai half-split */}
          <rect x="-148" y="-212" width="148" height="462" rx="36" fill={palette.primary} />
          <rect x="0" y="-212" width="148" height="462" rx="36" fill="#2A422F" />
          {/* Ruang dalam baterai */}
          <rect x="-118" y="-182" width="236" height="402" rx="22" fill="#FAF7F0" />

          {/* 4 Bar Pengisian Daya */}
          <rect x="-98" y="122" width="196" height="78" rx="14" fill={palette.secondary} opacity={bar1} />
          <rect x="-98" y="28" width="196" height="78" rx="14" fill={palette.secondary} opacity={bar2} />
          <rect x="-98" y="-66" width="196" height="78" rx="14" fill="#82B880" opacity={bar3} />
          <rect x="-98" y="-160" width="196" height="78" rx="14" fill="#82B880" opacity={bar4} />

          {/* Specular highlight rangka kiri */}
          <line x1="-130" y1="-156" x2="-130" y2="180" stroke="#FAF7F0" strokeWidth="8" strokeLinecap="round" opacity="0.45" />

          {/* Lencana Persentase 100% */}
          <rect x="-90" y="-36" width="180" height="72" rx="36" fill={palette.textPrimary} />
          <text x="0" y="14" textAnchor="middle" fill="#FAF7F0" fontSize="42" fontWeight="800">
            {chargePct}%
          </text>
        </g>
      </svg>

      {/* Kartu Pertanyaan & Ajakan Komentar — Area Aman */}
      <div
        style={{
          position: "absolute",
          top: 1090,
          left: 88,
          right: 108,
          display: "flex",
          flexDirection: "column",
          gap: 26,
          opacity: cardOp,
          transform: `translateY(${cardY}px)`,
        }}
      >
        <div
          style={{
            backgroundColor: "#FAF7F0",
            borderRadius: 32,
            padding: "36px 38px",
            borderLeft: `12px solid ${palette.accent}`,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 2, color: palette.accent, textTransform: "uppercase" }}>
            JUJUR YA...
          </span>
          <h2 style={{ margin: 0, fontSize: 52, lineHeight: 1.18, fontWeight: 800, color: palette.textPrimary }}>
            Sanggup bertahan berapa menit duduk diam tanpa HP?
          </h2>
        </div>

        <div
          style={{
            alignSelf: "flex-start",
            transform: `scale(${ctaPulse})`,
            backgroundColor: palette.primary,
            color: "#FAF7F0",
            padding: "22px 42px",
            borderRadius: 999,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          Tulis di Kolom Komentar — Berani Gak?
        </div>
      </div>
    </AbsoluteFill>
  );
};