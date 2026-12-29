import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { CALM_THEMES, TopicKey } from "../../themes/themes";
import { calmInterpolate } from "../../core/motion";

export const demoCalmSchema = z.object({
  topic: z.enum(["sains", "kesehatan", "sejarah"]),
  title: z.string(),
  subtitle: z.string(),
});

export type DemoCalmProps = z.infer<typeof demoCalmSchema>;

const SUN_COLORS: Record<TopicKey, { core: string; highlight: string; shadow: string }> = {
  sains: { core: "#E89B54", highlight: "#F9D69B", shadow: "#D17D3A" },
  kesehatan: { core: "#DD6E4F", highlight: "#F4AD92", shadow: "#BE5337" },
  sejarah: { core: "#C96A4B", highlight: "#E8A68B", shadow: "#A64E33" },
};

// Jalur siluet bukit didefinisikan sekali agar bentuk dasar & masker clipPath 100% identik
const BACK_HILL_PATH =
  "M -100 840 Q 280 512 680 692 T 1480 618 T 2120 760 L 2120 1080 L -100 1080 Z";
const MID_HILL_PATH =
  "M -120 910 Q 340 650 820 790 T 1740 710 T 2180 860 L 2180 1080 L -120 1080 Z";
const WATER_PATH =
  "M -140 932 Q 420 822 980 912 T 2240 892 L 2240 1080 L -140 1080 Z";

export const DemoCalmVector: React.FC<DemoCalmProps> = ({
  topic,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const palette = CALM_THEMES[topic];
  const sun = SUN_COLORS[topic];

  // Gerak kamera & parallax halus (30 fps, 150 frame = 5 detik)
  const sunY = calmInterpolate(frame, [0, 100], [490, 265]);
  const sunScale = calmInterpolate(frame, [0, 100], [0.9, 1]);
  const haloPulse = calmInterpolate(frame, [0, 150], [0.96, 1.05]);

  const cloud1X = calmInterpolate(frame, [0, 150], [0, 95]);
  const cloud2X = calmInterpolate(frame, [0, 150], [40, -70]);

  const backHillX = calmInterpolate(frame, [0, 150], [0, -28]);
  const midHillX = calmInterpolate(frame, [0, 150], [0, -58]);
  const frontWaveX = calmInterpolate(frame, [0, 150], [0, -90]);

  const boatX = calmInterpolate(frame, [0, 150], [1160, 1015]);
  const boatBob = Math.sin(frame / 14) * 5;
  const shimmerOffset = Math.sin(frame / 10) * 14;

  const titleOpacity = calmInterpolate(frame, [14, 48], [0, 1]);
  const titleY = calmInterpolate(frame, [14, 48], [28, 0]);
  const subOpacity = calmInterpolate(frame, [32, 68], [0, 1]);
  const subY = calmInterpolate(frame, [32, 68], [20, 0]);
  const badgeWidth = calmInterpolate(frame, [20, 60], [0, 136]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.background,
        fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      <svg
        viewBox="0 0 1920 1080"
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <clipPath id="sun-disc-clip">
            <circle cx="0" cy="0" r="106" />
          </clipPath>
          <clipPath id="cloud1-clip">
            <rect x="860" y="150" width="220" height="54" rx="27" />
            <circle cx="935" cy="152" r="44" />
            <circle cx="1005" cy="162" r="32" />
          </clipPath>
          <clipPath id="cloud2-clip">
            <rect x="1540" y="210" width="185" height="46" rx="23" />
            <circle cx="1615" cy="212" r="35" />
          </clipPath>
          <clipPath id="tree-crown-clip">
            <circle cx="0" cy="-98" r="56" />
          </clipPath>
          {/* Masker presisi untuk mengunci pencahayaan dan bayangan di dalam bukit */}
          <clipPath id="back-hill-clip">
            <path d={BACK_HILL_PATH} />
          </clipPath>
          <clipPath id="mid-hill-clip">
            <path d={MID_HILL_PATH} />
          </clipPath>
          <clipPath id="water-clip">
            <path d={WATER_PATH} />
          </clipPath>
        </defs>

        {/* 1. Ambient Spotlight Halo di langit */}
        <g transform={`translate(1410, ${sunY}) scale(${haloPulse})`}>
          <circle cx="0" cy="0" r="520" fill="#FFF9EC" opacity="0.22" />
          <circle cx="0" cy="0" r="340" fill="#FFF9EC" opacity="0.26" />
          <circle cx="0" cy="0" r="210" fill={sun.highlight} opacity="0.34" />
        </g>

        {/* Pita cakrawala lembut */}
        <rect x="0" y="430" width="1920" height="650" fill={palette.surface} />
        <rect x="0" y="430" width="1920" height="8" fill="#FFF9EC" opacity="0.35" />

        {/* 2. Berkas sinar matahari geometris halus */}
        <g opacity="0.14">
          <polygon points={`1360,${sunY} 1520,${sunY} 960,1080 620,1080`} fill="#FFF9EC" />
          <polygon points={`1440,${sunY} 1570,${sunY} 1380,1080 1130,1080`} fill="#FFF9EC" />
        </g>

        {/* 3. Matahari dengan Half-Split Cel Shading & Specular Highlight */}
        <g transform={`translate(1410, ${sunY}) scale(${sunScale})`}>
          <circle cx="0" cy="0" r="144" fill={sun.core} opacity="0.18" />
          <circle cx="0" cy="0" r="106" fill={sun.core} />
          <g clipPath="url(#sun-disc-clip)">
            <circle cx="-36" cy="28" r="106" fill={sun.shadow} opacity="0.35" />
            <circle cx="28" cy="-24" r="92" fill={sun.highlight} opacity="0.45" />
          </g>
          <path
            d="M 42 -66 A 76 76 0 0 1 74 -22"
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.72"
          />
        </g>

        {/* 4. Awan geometris berbayangan bawah */}
        <g transform={`translate(${cloud1X}, 0)`}>
          <g clipPath="url(#cloud1-clip)">
            <rect x="840" y="90" width="260" height="130" fill="#FAF7F0" />
            <rect x="840" y="182" width="260" height="36" fill={palette.muted} opacity="0.22" />
            <circle cx="880" cy="180" r="70" fill={palette.muted} opacity="0.12" />
          </g>
        </g>

        <g transform={`translate(${cloud2X}, 0)`}>
          <g clipPath="url(#cloud2-clip)">
            <rect x="1520" y="160" width="220" height="110" fill="#FAF7F0" />
            <rect x="1520" y="236" width="220" height="28" fill={palette.muted} opacity="0.2" />
          </g>
        </g>

        {/* 5. Bukit Belakang — rim light & bayangan terkunci rapat di dalam back-hill-clip */}
        <g transform={`translate(${backHillX}, 0)`}>
          <path d={BACK_HILL_PATH} fill={palette.muted} />
          <g clipPath="url(#back-hill-clip)">
            {/* Rim light mengikuti persis tepi atas bukit */}
            <path
              d={BACK_HILL_PATH}
              fill="none"
              stroke="#FFF9EC"
              strokeWidth="14"
              opacity="0.42"
            />
            {/* Bayangan lereng kiri puncak 1 (x < 400, membelakangi matahari) */}
            <path
              d="M -100 400 L 400 400 Q 340 720 190 1080 L -100 1080 Z"
              fill="#1D2633"
              opacity="0.18"
            />
            {/* Bayangan lereng kanan puncak 2 (x > 1768, sisi jauh dari matahari) */}
            <path
              d="M 1768 400 L 2200 400 L 2200 1080 L 1940 1080 Q 1840 740 1768 400 Z"
              fill="#1D2633"
              opacity="0.16"
            />
          </g>
        </g>

        {/* 6. Bukit Tengah — rim light & bayangan terkunci rapat di dalam mid-hill-clip */}
        <g transform={`translate(${midHillX}, 0)`}>
          <path d={MID_HILL_PATH} fill={palette.secondary} />
          <g clipPath="url(#mid-hill-clip)">
            {/* Rim light mengikuti persis tepi atas bukit tengah */}
            <path
              d={MID_HILL_PATH}
              fill="none"
              stroke="#FFF9EC"
              strokeWidth="14"
              opacity="0.46"
            />
            {/* Bayangan lereng kiri puncak tengah (x < 486, membelakangi matahari) */}
            <path
              d="M -120 500 L 486 500 Q 430 820 270 1080 L -120 1080 Z"
              fill="#182C38"
              opacity="0.17"
            />
          </g>
        </g>

        {/* 7. Pulau Kecil & Pohon Geometris */}
        <g transform={`translate(${midHillX + 310}, 868)`}>
          <ellipse cx="0" cy="22" rx="115" ry="16" fill="#182C38" opacity="0.22" />
          <rect x="-9" y="-58" width="9" height="68" fill="#5A4538" />
          <rect x="0" y="-58" width="9" height="68" fill="#7D6250" />
          <g clipPath="url(#tree-crown-clip)">
            <circle cx="0" cy="-98" r="56" fill={palette.accent} />
            <rect x="-60" y="-160" width="60" height="125" fill="#1B3022" opacity="0.22" />
            <rect x="0" y="-160" width="60" height="125" fill="#FFF9EC" opacity="0.14" />
          </g>
          <path
            d="M 22 -134 A 38 38 0 0 1 38 -102"
            fill="none"
            stroke="#FFFDF7"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.58"
          />
          <ellipse cx="-14" cy="10" rx="44" ry="8" fill="#182C38" opacity="0.24" />
        </g>

        {/* 8. Perairan Tenang dengan Rim Light & Pantulan Matahari */}
        <g transform={`translate(${frontWaveX}, 0)`}>
          <path d={WATER_PATH} fill={palette.primary} />
          <g clipPath="url(#water-clip)">
            <path
              d={WATER_PATH}
              fill="none"
              stroke="#FFF9EC"
              strokeWidth="10"
              opacity="0.3"
            />
            <rect x={1360 + shimmerOffset} y="924" width="230" height="10" rx="5" fill={sun.highlight} opacity="0.55" />
            <rect x={1395 - shimmerOffset * 0.6} y="952" width="165" height="9" rx="4.5" fill={sun.highlight} opacity="0.45" />
            <rect x={1425 + shimmerOffset * 0.5} y="978" width="110" height="8" rx="4" fill={sun.highlight} opacity="0.35" />
            <rect x="240" y="968" width="210" height="8" rx="4" fill={palette.secondary} opacity="0.38" />
            <rect x="760" y="1002" width="260" height="8" rx="4" fill={palette.secondary} opacity="0.3" />
          </g>
        </g>

        {/* 9. Perahu Layar Minimalis */}
        <g transform={`translate(${boatX}, ${916 + boatBob})`}>
          <ellipse cx="-10" cy="22" rx="92" ry="13" fill="#122733" opacity="0.38" />
          <rect x="-3" y="-128" width="6" height="114" rx="3" fill={palette.textPrimary} />
          <polygon points="-6,-116 -6,-26 -62,-26" fill="#DDD4C3" />
          <polygon points="6,-122 6,-26 78,-26" fill="#FDF9F0" />
          <line
            x1="15"
            y1="-102"
            x2="62"
            y2="-36"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <polygon points="0,-16 84,-16 62,18 0,18" fill={sun.core} />
          <polygon points="-84,-16 0,-16 0,18 -62,18" fill={sun.shadow} />
          <line
            x1="60"
            y1="-8"
            x2="48"
            y2="10"
            stroke="#FFF9EC"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.82"
          />
        </g>
      </svg>

      {/* Blok Tipografi Editorial */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 160,
          maxWidth: 700,
          display: "flex",
          flexDirection: "column",
          gap: 18,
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
          <div
            style={{
              width: badgeWidth,
              height: 6,
              borderRadius: 3,
              backgroundColor: sun.core,
            }}
          />
          <span
            style={{
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: palette.textSecondary,
            }}
          >
            {palette.name}
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 96,
            lineHeight: 1.06,
            fontWeight: 700,
            color: palette.textPrimary,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          {title}
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: 34,
            lineHeight: 1.45,
            fontWeight: 400,
            color: palette.textSecondary,
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          {subtitle}
        </p>
      </div>
    </AbsoluteFill>
  );
};