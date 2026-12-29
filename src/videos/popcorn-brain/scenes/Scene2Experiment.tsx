import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CalmPalette } from "../../../themes/themes";
import { CALM_EASE, calmInterpolate } from "../../../core/motion";
import { getSceneOpacity } from "../schema";

interface SceneProps {
  palette: CalmPalette;
  durationInFrames: number;
}

export const Scene2Experiment: React.FC<SceneProps> = ({ palette, durationInFrames }) => {
  const frame = useCurrentFrame();
  const opacity = getSceneOpacity(frame, durationInFrames, 14);

  // Jarum jam menyapu 15 menit (0 -> 90 derajat)
  const clockAngle = calmInterpolate(frame, [20, Math.round(durationInFrames * 0.48)], [0, 90]);

  // Tiga label larangan muncul berurutan
  const pill1 = calmInterpolate(frame, [95, 120], [0, 1]);
  const pill2 = calmInterpolate(frame, [135, 160], [0, 1]);
  const pill3 = calmInterpolate(frame, [175, 200], [0, 1]);

  // Fase penekanan tombol setrum mulai pertengahan adegan
  const shockStart = Math.round(durationInFrames * 0.52);
  const counterEnd = Math.round(durationInFrames * 0.9);
  const shockCount = Math.round(
    interpolate(frame, [shockStart, counterEnd], [0, 190], {
      easing: CALM_EASE,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const isPressingPhase = frame >= shockStart;
  const pressWave = isPressingPhase ? Math.max(0, Math.sin((frame - shockStart) * 0.34)) : 0;
  const handY = isPressingPhase ? calmInterpolate(frame, [shockStart - 15, shockStart + 10], [-140, 0]) + pressWave * 28 : -160;
  const handOpacity = calmInterpolate(frame, [shockStart - 18, shockStart + 6], [0, 1]);
  const buttonDepress = pressWave * 16;
  const sparkOpacity = pressWave > 0.72 ? (pressWave - 0.72) / 0.28 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: palette.background, opacity }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="s2-clock-clip">
            <circle cx="540" cy="465" r="142" />
          </clipPath>
          <clipPath id="s2-dome-clip">
            <path d="M 455 955 A 85 72 0 0 1 625 955 Z" />
          </clipPath>
        </defs>

        {/* Berkas cahaya jendela ruang eksperimen */}
        <polygon points="740,0 1080,0 640,1150 280,1150" fill="#FAF7F0" opacity="0.45" />

        {/* Garis dinding & meja eksperimen */}
        <rect x="0" y="995" width="1080" height="925" fill={palette.surface} />
        <rect x="0" y="995" width="1080" height="16" fill="#D5CBB8" />

        {/* Jam Dinding 15 Menit — Flat 2.0 */}
        <g>
          <ellipse cx="546" cy="482" rx="154" ry="154" fill="#1F2F24" opacity="0.1" />
          {/* Bingkai luar half-split */}
          <circle cx="540" cy="465" r="158" fill={palette.primary} />
          <path d="M 540 307 A 158 158 0 0 0 540 623 Z" fill="#2A422F" />
          {/* Muka jam dalam clipPath */}
          <g clipPath="url(#s2-clock-clip)">
            <circle cx="540" cy="465" r="142" fill="#FAF7F0" />
            {/* Sektor 15 menit (kuadran kanan atas) */}
            <path
              d="M 540 465 L 540 323 A 142 142 0 0 1 682 465 Z"
              fill={palette.accent}
              opacity="0.22"
            />
            {/* Bayangan dalam tepi atas jam */}
            <circle cx="540" cy="480" r="142" fill="none" stroke="#1F2F24" strokeWidth="18" opacity="0.08" />
          </g>
          {/* Titik indikator jam */}
          <circle cx="540" cy="348" r="8" fill={palette.textPrimary} />
          <circle cx="657" cy="465" r="8" fill={palette.accent} />
          <circle cx="540" cy="582" r="8" fill={palette.textSecondary} opacity="0.5" />
          <circle cx="423" cy="465" r="8" fill={palette.textSecondary} opacity="0.5" />
          {/* Jarum jam berputar halus */}
          <g transform={`translate(540, 465) rotate(${clockAngle})`}>
            <rect x="-7" y="-102" width="14" height="106" rx="7" fill={palette.accent} />
          </g>
          <circle cx="540" cy="465" r="16" fill={palette.textPrimary} />
          {/* Label 15 MENIT */}
          <rect x="442" y="646" width="196" height="48" rx="24" fill={palette.primary} />
          <text
            x="540"
            y="679"
            textAnchor="middle"
            fill="#FAF7F0"
            fontSize="24"
            fontWeight="700"
            letterSpacing="2"
          >
            15 MENIT
          </text>
        </g>

        {/* Kotak Tombol Setrum di Meja */}
        <g>
          <ellipse cx="540" cy="1088" rx="185" ry="24" fill="#1F2F24" opacity="0.25" />

          {/* Percikan listrik saat tombol ditekan */}
          <g opacity={sparkOpacity}>
            <polygon points="390,875 432,895 412,922 452,935 398,948 416,918" fill="#E9B44C" />
            <polygon points="690,875 648,895 668,922 628,935 682,948 664,918" fill="#E9B44C" />
          </g>

          {/* Kubah tombol */}
          <g transform={`translate(0, ${buttonDepress})`}>
            <g clipPath="url(#s2-dome-clip)">
              <path d="M 455 955 A 85 72 0 0 1 625 955 Z" fill={palette.accent} />
              <rect x="540" y="875" width="95" height="90" fill="#B54D32" />
            </g>
            <path
              d="M 484 920 A 56 46 0 0 1 522 896"
              fill="none"
              stroke="#FAF7F0"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>

          {/* Kotak mesin half-split */}
          <rect x="390" y="955" width="150" height="128" rx="16" fill="#465C4E" />
          <rect x="540" y="955" width="150" height="128" rx="16" fill="#2E3F34" />
          <rect x="380" y="948" width="320" height="24" rx="12" fill="#637A6B" />
          <rect x="540" y="948" width="160" height="24" rx="12" fill="#465C4E" />
          <line x1="414" y1="992" x2="414" y2="1058" stroke="#FAF7F0" strokeWidth="7" strokeLinecap="round" opacity="0.4" />
        </g>

        {/* Tangan Geometris Menekan Tombol */}
        <g transform={`translate(0, ${handY})`} opacity={handOpacity}>
          {/* Lengan */}
          <rect x="506" y="640" width="68" height="165" rx="34" fill="#E3A585" />
          <rect x="506" y="640" width="34" height="165" rx="17" fill="#C98968" opacity="0.55" />
          {/* Jari telunjuk menekan ke bawah */}
          <rect x="520" y="772" width="40" height="118" rx="20" fill="#E3A585" />
          <line x1="546" y1="795" x2="546" y2="862" stroke="#FAF7F0" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        </g>
      </svg>

      {/* Kartu Penghitung 190x atau 3 Larangan */}
      <div
        style={{
          position: "absolute",
          top: 1145,
          left: 88,
          right: 108,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {!isPressingPhase ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {[
              { label: "Tanpa Layar", op: pill1 },
              { label: "Tanpa Musik", op: pill2 },
              { label: "Tanpa Obrolan", op: pill3 },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  opacity: item.op,
                  transform: `translateY(${(1 - item.op) * 18}px)`,
                  backgroundColor: "#FAF7F0",
                  color: palette.textPrimary,
                  padding: "14px 26px",
                  borderRadius: 999,
                  fontSize: 28,
                  fontWeight: 700,
                  borderLeft: `8px solid ${palette.primary}`,
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 20,
              backgroundColor: "#FAF7F0",
              padding: "20px 34px",
              borderRadius: 28,
              borderLeft: `12px solid ${palette.accent}`,
              width: "fit-content",
            }}
          >
            <span style={{ fontSize: 82, fontWeight: 800, color: palette.accent, lineHeight: 1 }}>
              {shockCount}×
            </span>
            <span style={{ fontSize: 30, fontWeight: 700, color: palette.textSecondary }}>
              SENGATAN LISTRIK
            </span>
          </div>
        )}

        <h2 style={{ margin: 0, fontSize: 60, lineHeight: 1.12, fontWeight: 800, color: palette.textPrimary }}>
          Eksperimen Universitas Virginia
        </h2>
        <p style={{ margin: 0, fontSize: 34, lineHeight: 1.38, color: palette.textSecondary, fontWeight: 500 }}>
          {isPressingPhase
            ? "Satu peserta menekan tombol setrum hingga 190 kali demi mengusir bosan."
            : "Peserta hanya diminta duduk sendiri di ruangan sunyi bersama satu tombol setrum."}
        </p>
      </div>
    </AbsoluteFill>
  );
};