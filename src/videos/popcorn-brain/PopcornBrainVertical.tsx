import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CALM_THEMES } from "../../themes/themes";
import { PopcornBrainProps } from "./schema";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Experiment } from "./scenes/Scene2Experiment";
import { Scene3Popcorn } from "./scenes/Scene3Popcorn";
import { Scene4DMN } from "./scenes/Scene4DMN";
import { Scene5Challenge } from "./scenes/Scene5Challenge";
import { Scene6CTA } from "./scenes/Scene6CTA";

export const PopcornBrainVertical: React.FC<PopcornBrainProps> = ({
  topic,
  enableAudio,
  audioFile,
  audioVolume,
  scene2StartSec,
  scene3StartSec,
  scene4StartSec,
  scene5StartSec,
  scene6StartSec,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const palette = CALM_THEMES[topic];

  // Konversi detik ke frame dengan urutan aman & tumpang tindih 14 frame untuk transisi mulus
  const overlap = 14;
  const s1 = 0;
  const s2 = Math.round(scene2StartSec * fps);
  const s3 = Math.max(s2 + 30, Math.round(scene3StartSec * fps));
  const s4 = Math.max(s3 + 30, Math.round(scene4StartSec * fps));
  const s5 = Math.max(s4 + 30, Math.round(scene5StartSec * fps));
  const s6 = Math.max(s5 + 30, Math.round(scene6StartSec * fps));

  const d1 = s2 - s1 + overlap;
  const d2 = s3 - s2 + overlap;
  const d3 = s4 - s3 + overlap;
  const d4 = s5 - s4 + overlap;
  const d5 = s6 - s5 + overlap;
  const d6 = Math.max(30, durationInFrames - s6);

  const isDarkScene = frame >= s4 && frame < s5;
  const progressPct = Math.min(100, (frame / durationInFrames) * 100);

  const chapterLabel =
    frame < s2
      ? "01 · HOOK"
      : frame < s3
      ? "02 · EKSPERIMEN"
      : frame < s4
      ? "03 · POPCORN BRAIN"
      : frame < s5
      ? "04 · MODE RAHASIA"
      : frame < s6
      ? "05 · TANTANGAN"
      : "06 · PENUTUP";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.background,
        fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Audio Voice Over ElevenLabs */}
      {enableAudio && audioFile ? (
        <Audio src={staticFile(audioFile)} volume={audioVolume} />
      ) : null}

      {/* Urutan 6 Adegan Flat 2.0 Vector */}
      <Sequence from={s1} durationInFrames={d1}>
        <Scene1Hook palette={palette} durationInFrames={d1} />
      </Sequence>

      <Sequence from={s2} durationInFrames={d2}>
        <Scene2Experiment palette={palette} durationInFrames={d2} />
      </Sequence>

      <Sequence from={s3} durationInFrames={d3}>
        <Scene3Popcorn palette={palette} durationInFrames={d3} />
      </Sequence>

      <Sequence from={s4} durationInFrames={d4}>
        <Scene4DMN palette={palette} durationInFrames={d4} />
      </Sequence>

      <Sequence from={s5} durationInFrames={d5}>
        <Scene5Challenge palette={palette} durationInFrames={d5} />
      </Sequence>

      <Sequence from={s6} durationInFrames={d6}>
        <Scene6CTA palette={palette} durationInFrames={d6} />
      </Sequence>

      {/* Bilah Babak & Progress Bar Halus di Area Aman Atas */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 84,
          right: 84,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              backgroundColor: isDarkScene ? "rgba(244, 239, 230, 0.14)" : "rgba(38, 56, 43, 0.08)",
              color: isDarkScene ? "#F4EFE6" : palette.textPrimary,
              padding: "10px 22px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            {chapterLabel}
          </span>
          <span
            style={{
              color: isDarkScene ? "#CFE0D3" : palette.textSecondary,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            CALM STUDIO
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 4,
            backgroundColor: isDarkScene ? "rgba(244, 239, 230, 0.2)" : "rgba(38, 56, 43, 0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              borderRadius: 4,
              backgroundColor: isDarkScene ? "#F2C864" : palette.accent,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};