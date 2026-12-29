import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { CALM_THEMES } from "../../themes/themes";
import { calmInterpolate } from "../../core/motion";

export const demoCalmSchema = z.object({
  topic: z.enum(["sains", "kesehatan", "sejarah"]),
  title: z.string(),
  subtitle: z.string(),
});

export type DemoCalmProps = z.infer<typeof demoCalmSchema>;

export const DemoCalmVector: React.FC<DemoCalmProps> = ({
  topic,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const palette = CALM_THEMES[topic];

  // Gerak kamera & parallax halus (30 fps, durasi 150 frame = 5 detik)
  const sunY = calmInterpolate(frame, [0, 95], [560, 290]);
  const sunScale = calmInterpolate(frame, [0, 95], [0.88, 1]);
  const cloud1X = calmInterpolate(frame, [0, 150], [-40, 120]);
  const cloud2X = calmInterpolate(frame, [0, 150], [60, -90]);

  const backHillX = calmInterpolate(frame, [0, 150], [0, -35]);
  const midHillX = calmInterpolate(frame, [0, 150], [0, -70]);
  const frontWaveX = calmInterpolate(frame, [0, 150], [0, -110]);

  const titleOpacity = calmInterpolate(frame, [18, 52], [0, 1]);
  const titleY = calmInterpolate(frame, [18, 52], [32, 0]);
  const subOpacity = calmInterpolate(frame, [38, 72], [0, 1]);
  const subY = calmInterpolate(frame, [38, 72], [22, 0]);
  const badgeWidth = calmInterpolate(frame, [24, 65], [0, 140]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.background,
        fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Kanvas SVG Lineless Flat Vector */}
      <svg
        viewBox="0 0 1920 1080"
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Pita cakrawala lembut */}
        <rect x="0" y="420" width="1920" height="660" fill={palette.surface} />

        {/* Matahari geometris datar */}
        <g transform={`translate(1380, ${sunY}) scale(${sunScale})`}>
          <circle cx="0" cy="0" r="155" fill={palette.accent} opacity="0.22" />
          <circle cx="0" cy="0" r="110" fill={palette.accent} />
        </g>

        {/* Awan geometris bergerak perlahan */}
        <g transform={`translate(${cloud1X}, 0)`} opacity="0.88">
          <rect x="260" y="185" width="230" height="58" rx="29" fill="#FAF7F0" />
          <circle cx="330" cy="185" r="46" fill="#FAF7F0" />
          <circle cx="400" cy="195" r="34" fill="#FAF7F0" />
        </g>

        <g transform={`translate(${cloud2X}, 0)`} opacity="0.78">
          <rect x="1140" y="135" width="190" height="48" rx="24" fill="#FAF7F0" />
          <circle cx="1210" cy="136" r="36" fill="#FAF7F0" />
        </g>

        {/* Lapisan bukit belakang (parallax lambat) */}
        <g transform={`translate(${backHillX}, 0)`}>
          <path
            d="M -100 840 Q 280 510 680 690 T 1480 620 T 2120 760 L 2120 1080 L -100 1080 Z"
            fill={palette.muted}
          />
        </g>

        {/* Lapisan bukit tengah (parallax sedang) */}
        <g transform={`translate(${midHillX}, 0)`}>
          <path
            d="M -120 910 Q 340 650 820 790 T 1740 710 T 2180 860 L 2180 1080 L -120 1080 Z"
            fill={palette.secondary}
          />
        </g>

        {/* Lapisan lembah & perairan tenang (parallax depan) */}
        <g transform={`translate(${frontWaveX}, 0)`}>
          <path
            d="M -140 930 Q 420 820 980 910 T 2240 890 L 2240 1080 L -140 1080 Z"
            fill={palette.primary}
          />
          <rect x="220" y="968" width="240" height="10" rx="5" fill={palette.secondary} opacity="0.45" />
          <rect x="760" y="996" width="320" height="10" rx="5" fill={palette.secondary} opacity="0.35" />
          <rect x="1340" y="962" width="260" height="10" rx="5" fill={palette.secondary} opacity="0.45" />
        </g>
      </svg>

      {/* Blok Tipografi Editorial dengan margin aman > 8% */}
      <div
        style={{
          position: "absolute",
          top: 155,
          left: 165,
          maxWidth: 880,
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
          <div
            style={{
              width: badgeWidth,
              height: 6,
              borderRadius: 3,
              backgroundColor: palette.accent,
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