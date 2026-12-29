import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CalmPalette } from "../../../themes/themes";
import { calmInterpolate } from "../../../core/motion";
import { getSceneOpacity } from "../schema";

interface SceneProps {
  palette: CalmPalette;
  durationInFrames: number;
}

const POP_ITEMS = [
  { offset: 0, dx: -210, peakY: 360, kind: "heart", color: "#DD6E4F" },
  { offset: 14, dx: 185, peakY: 390, kind: "bell", color: "#E9B44C" },
  { offset: 28, dx: -95, peakY: 420, kind: "play", color: "#3A5A40" },
  { offset: 42, dx: 240, peakY: 330, kind: "pop", color: "#FAF7F0" },
  { offset: 56, dx: -245, peakY: 310, kind: "pop", color: "#F5DC9B" },
  { offset: 70, dx: 75, peakY: 440, kind: "dot", color: "#DD6E4F" },
  { offset: 84, dx: -155, peakY: 380, kind: "bell", color: "#7EB6CE" },
  { offset: 98, dx: 130, peakY: 410, kind: "heart", color: "#DD6E4F" },
];

export const Scene3Popcorn: React.FC<SceneProps> = ({ palette, durationInFrames }) => {
  const frame = useCurrentFrame();
  const opacity = getSceneOpacity(frame, durationInFrames, 14);

  const lidBounce = Math.abs(Math.sin(frame * 0.24)) * 22;
  const lidTilt = Math.sin(frame * 0.24) * 5;
  const dopamineLevel = 58 + Math.sin(frame * 0.14) * 18 + calmInterpolate(frame, [0, durationInFrames], [0, 22]);

  return (
    <AbsoluteFill style={{ backgroundColor: palette.background, opacity }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="s3-pot-clip">
            <path d="M 330 820 L 750 820 L 705 1040 Q 700 1068 670 1068 L 410 1068 Q 380 1068 375 1040 Z" />
          </clipPath>
        </defs>

        {/* Ambient Spotlight Halo */}
        <circle cx="540" cy="790" r="410" fill="#FAF6EC" opacity="0.6" />
        <circle cx="540" cy="790" r="275" fill={palette.surface} opacity="0.72" />

        {/* Meja kompor bawah */}
        <rect x="0" y="1068" width="1080" height="852" fill={palette.surface} />
        <rect x="0" y="1068" width="1080" height="10" fill="#FAF7F0" opacity="0.65" />

        {/* Letupan Popcorn & Ikon Notifikasi */}
        {POP_ITEMS.map((item, idx) => {
          const cycle = 76;
          const t = ((frame + item.offset) % cycle) / cycle;
          const x = 540 + item.dx * t;
          const y = 800 - Math.sin(t * Math.PI) * item.peakY;
          const s = t < 0.15 ? t / 0.15 : t > 0.85 ? (1 - t) / 0.15 : 1;
          const rot = (t - 0.5) * 40;

          return (
            <g
              key={idx}
              transform={`translate(${x}, ${y}) scale(${s}) rotate(${rot})`}
              opacity={s}
            >
              {item.kind === "pop" && (
                <g>
                  <circle cx="-14" cy="0" r="22" fill={item.color} />
                  <circle cx="14" cy="-6" r="20" fill={item.color} />
                  <circle cx="0" cy="-18" r="22" fill="#FAF7F0" />
                  <circle cx="2" cy="8" r="18" fill="#E8C97E" />
                </g>
              )}
              {item.kind === "heart" && (
                <g>
                  <circle cx="0" cy="0" r="38" fill={item.color} />
                  <path
                    d="M 0 16 C -22 2 -22 -16 -10 -18 C -3 -19 0 -12 0 -12 C 0 -12 3 -19 10 -18 C 22 -16 22 2 0 16 Z"
                    fill="#FAF7F0"
                  />
                </g>
              )}
              {item.kind === "bell" && (
                <g>
                  <circle cx="0" cy="0" r="36" fill={item.color} />
                  <path d="M -14 10 L 14 10 L 11 -6 A 11 11 0 0 0 -11 -6 Z" fill="#FAF7F0" />
                  <circle cx="0" cy="14" r="5" fill="#FAF7F0" />
                </g>
              )}
              {item.kind === "play" && (
                <g>
                  <rect x="-36" y="-26" width="72" height="52" rx="16" fill={item.color} />
                  <polygon points="-9,-12 16,0 -9,12" fill="#FAF7F0" />
                </g>
              )}
              {item.kind === "dot" && (
                <g>
                  <rect x="-42" y="-24" width="84" height="48" rx="24" fill={item.color} />
                  <text x="0" y="9" textAnchor="middle" fill="#FAF7F0" fontSize="26" fontWeight="800">
                    99+
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Tutup Panci Bergetar (Flat 2.0 Half-Split) */}
        <g transform={`translate(540, ${792 - lidBounce}) rotate(${lidTilt})`}>
          <circle cx="0" cy="-54" r="24" fill={palette.textPrimary} />
          <path d="M -215 0 Q -205 -48 0 -48 L 0 0 Z" fill="#6DA36C" />
          <path d="M 0 -48 Q 205 -48 215 0 L 0 0 Z" fill={palette.primary} />
          <line x1="-155" y1="-16" x2="-60" y2="-28" stroke="#FAF7F0" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
        </g>

        {/* Panci Utama — Referensi Flat 2.0 Half-Split + Specular Highlight + Contact Shadow */}
        <g>
          {/* Contact Shadow tegas di bawah panci */}
          <ellipse cx="540" cy="1076" rx="198" ry="26" fill="#1F2F24" opacity="0.28" />
          {/* Gagang panci kiri & kanan */}
          <rect x="275" y="858" width="70" height="28" rx="14" fill={palette.textPrimary} />
          <rect x="735" y="858" width="70" height="28" rx="14" fill="#1E2D24" />
          {/* Badan Panci dalam clipPath */}
          <g clipPath="url(#s3-pot-clip)">
            <rect x="320" y="810" width="220" height="270" fill={palette.accent} />
            <rect x="540" y="810" width="220" height="270" fill="#BA5236" />
            {/* Garis sabuk dekoratif */}
            <rect x="320" y="910" width="440" height="26" fill={palette.textPrimary} opacity="0.85" />
          </g>
          {/* Bibir atas panci */}
          <rect x="318" y="806" width="444" height="28" rx="14" fill="#E88467" />
          <rect x="540" y="806" width="222" height="28" rx="14" fill="#C96043" />
          {/* Specular highlight khas pot Flat 2.0 di sisi kiri */}
          <line
            x1="382"
            y1="862"
            x2="404"
            y2="1018"
            stroke="#FAF7F0"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>
      </svg>

      {/* Meteran Dopamin & Teks Editorial Area Aman */}
      <div
        style={{
          position: "absolute",
          top: 1150,
          left: 88,
          right: 108,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            backgroundColor: "#FAF7F0",
            borderRadius: 24,
            padding: "18px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, fontWeight: 700, color: palette.textSecondary }}>
            <span>KECANDUAN DOPAMIN CEPAT</span>
            <span style={{ color: palette.accent }}>{Math.min(100, Math.round(dopamineLevel))}%</span>
          </div>
          <div style={{ width: "100%", height: 18, borderRadius: 9, backgroundColor: palette.surface, overflow: "hidden" }}>
            <div
              style={{
                width: `${Math.min(100, dopamineLevel)}%`,
                height: "100%",
                borderRadius: 9,
                backgroundColor: palette.accent,
              }}
            />
          </div>
        </div>

        <h2 style={{ margin: 0, fontSize: 68, lineHeight: 1.08, fontWeight: 800, color: palette.textPrimary }}>
          POPCORN BRAIN
        </h2>
        <p style={{ margin: 0, fontSize: 34, lineHeight: 1.38, color: palette.textSecondary, fontWeight: 500 }}>
          Geser, tertawa, kaget—otak ikut melompat liar hingga dunia nyata terasa terlalu lambat.
        </p>
      </div>
    </AbsoluteFill>
  );
};