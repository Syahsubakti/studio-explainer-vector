import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CalmPalette } from "../../../themes/themes";
import { calmInterpolate } from "../../../core/motion";
import { getSceneOpacity } from "../schema";

interface SceneProps {
  palette: CalmPalette;
  durationInFrames: number;
}

export const Scene1Hook: React.FC<SceneProps> = ({ palette, durationInFrames }) => {
  const frame = useCurrentFrame();
  const opacity = getSceneOpacity(frame, durationInFrames, 12);

  // Hentakan visual lembut tepat di detik ke-0.6 hingga ke-2.2
  const boltProgress = calmInterpolate(frame, [14, 30], [0, 1]);
  const boltScale = calmInterpolate(frame, [14, 28], [0.55, 1]);
  const impactDecay = Math.max(0, 1 - Math.max(0, frame - 22) / 26);
  const microShakeX = frame >= 22 ? Math.sin((frame - 22) * 1.5) * 9 * impactDecay : 0;

  const haloScale = calmInterpolate(frame, [0, durationInFrames], [0.92, 1.08]);
  const buttonPress = frame >= 20 && frame <= 46 ? calmInterpolate(frame, [20, 28], [0, 12]) : 0;
  const titleY = calmInterpolate(frame, [6, 30], [36, 0]);
  const titleOpacity = calmInterpolate(frame, [6, 26], [0, 1]);
  const subOpacity = calmInterpolate(frame, [30, 56], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.background,
        opacity,
        transform: `translateX(${microShakeX}px)`,
      }}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="s1-head-clip">
            <circle cx="315" cy="760" r="126" />
          </clipPath>
          <clipPath id="s1-dome-clip">
            <path d="M 650 865 A 105 90 0 0 1 860 865 Z" />
          </clipPath>
        </defs>

        {/* Ambient Spotlight Halo */}
        <g transform={`translate(540, 770) scale(${haloScale})`}>
          <circle cx="0" cy="0" r="440" fill="#FAF6EC" opacity="0.55" />
          <circle cx="0" cy="0" r="300" fill={palette.surface} opacity="0.65" />
          <circle cx="0" cy="0" r="185" fill={palette.accent} opacity={0.14 + boltProgress * 0.14} />
        </g>

        {/* Meja / lantai horizon */}
        <rect x="0" y="950" width="1080" height="970" fill={palette.surface} />
        <rect x="0" y="950" width="1080" height="8" fill="#FAF7F0" opacity="0.65" />

        {/* Siluet Karakter Geometris (Kiri) dengan Half-Split Cel Shading */}
        <g>
          <ellipse cx="315" cy="1065" rx="165" ry="22" fill="#1F2F24" opacity="0.2" />
          {/* Bahu & Badan Half-Split */}
          <path d="M 165 1060 C 165 930 230 890 315 890 L 315 1060 Z" fill="#2C4432" />
          <path d="M 315 890 C 400 890 465 930 465 1060 L 315 1060 Z" fill={palette.primary} />
          {/* Leher */}
          <rect x="285" y="845" width="60" height="60" rx="18" fill="#C98968" />
          {/* Kepala Half-Split dalam clipPath */}
          <g clipPath="url(#s1-head-clip)">
            <circle cx="315" cy="760" r="126" fill="#E3A585" />
            <rect x="180" y="620" width="135" height="280" fill="#C98968" />
            {/* Rambut geometris */}
            <path d="M 185 735 C 195 625 415 620 445 725 C 390 695 280 705 185 735 Z" fill={palette.textPrimary} />
          </g>
          {/* Specular highlight kepala */}
          <path
            d="M 378 688 A 88 88 0 0 1 415 745"
            fill="none"
            stroke="#FAF7F0"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>

        {/* Pedestal Tombol Setrum (Kanan) — Flat 2.0 */}
        <g>
          {/* Contact Shadow tegas */}
          <ellipse cx="755" cy="1058" rx="160" ry="24" fill="#1F2F24" opacity="0.28" />
          {/* Cincin denyut energi tombol */}
          <circle cx="755" cy="835" r={125 + boltProgress * 55} fill="none" stroke={palette.accent} strokeWidth="6" opacity={(1 - boltProgress) * 0.65} />
          {/* Kubah Tombol Merah Terakota */}
          <g transform={`translate(0, ${buttonPress})`}>
            <g clipPath="url(#s1-dome-clip)">
              <path d="M 650 865 A 105 90 0 0 1 860 865 Z" fill={palette.accent} />
              <rect x="755" y="760" width="120" height="120" fill="#B54D32" />
            </g>
            {/* Specular highlight tombol */}
            <path
              d="M 684 824 A 72 60 0 0 1 730 792"
              fill="none"
              stroke="#FAF7F0"
              strokeWidth="10"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
          {/* Alas Tombol Half-Split */}
          <rect x="615" y="865" width="140" height="185" rx="16" fill="#465C4E" />
          <rect x="755" y="865" width="140" height="185" rx="16" fill="#2E3F34" />
          <rect x="605" y="855" width="300" height="28" rx="14" fill="#637A6B" />
          <rect x="755" y="855" width="150" height="28" rx="14" fill="#465C4E" />
          {/* Kilau alas */}
          <line x1="638" y1="912" x2="638" y2="1015" stroke="#FAF7F0" strokeWidth="8" strokeLinecap="round" opacity="0.45" />
        </g>

        {/* Sambaran Petir Geometris Flat 2.0 (Hook 3 Detik) */}
        <g
          transform={`translate(565, 515) scale(${boltScale})`}
          opacity={boltProgress}
        >
          <circle cx="0" cy="0" r="145" fill="#F2C864" opacity="0.22" />
          {/* Sisi terang petir */}
          <polygon points="35,-165 -68,12 8,12 -38,168 92,-22 10,-22" fill="#E9B44C" />
          {/* Sisi bayangan petir */}
          <polygon points="35,-165 10,-22 92,-22 -38,168 18,8 8,12" fill="#C98A2B" opacity="0.55" />
          {/* Garis kilau petir */}
          <line x1="16" y1="-122" x2="-38" y2="-16" stroke="#FAF7F0" strokeWidth="8" strokeLinecap="round" opacity="0.75" />
        </g>
      </svg>

      {/* Blok Tipografi Hook — Area Aman 9:16 */}
      <div
        style={{
          position: "absolute",
          top: 1180,
          left: 92,
          right: 110,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            opacity: titleOpacity,
          }}
        >
          <div style={{ width: 72, height: 8, borderRadius: 4, backgroundColor: palette.accent }} />
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 3,
              color: palette.accent,
              textTransform: "uppercase",
            }}
          >
            PERCAYA GAK?
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 78,
            lineHeight: 1.08,
            fontWeight: 800,
            color: palette.textPrimary,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          LEBIH PILIH DISETRUM
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: 40,
            lineHeight: 1.35,
            fontWeight: 600,
            color: palette.textSecondary,
            opacity: subOpacity,
          }}
        >
          daripada duduk diam 15 menit tanpa HP.
        </p>
      </div>
    </AbsoluteFill>
  );
};