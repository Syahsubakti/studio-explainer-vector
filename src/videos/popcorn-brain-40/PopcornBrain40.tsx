import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { CALM_THEMES } from "../../themes/themes";
import {
  Scene01Question,
  Scene02ShockConsole,
  Scene03PhoneOff,
  Scene04FactDossier,
  Scene05Virginia,
  Scene06QuietRoom,
  Scene07NoDistractions,
  Scene08SpotlightButton,
} from "./scenes/Batch1Scenes";

export const popcornBrain40Schema = z.object({
  topic: z.enum(["sains", "kesehatan", "sejarah"]),
  enableAudio: z.boolean(),
  enableSfx: z.boolean(),
  audioFile: z.string(),
});

export type PopcornBrain40Props = z.infer<typeof popcornBrain40Schema>;

export const PopcornBrain40: React.FC<PopcornBrain40Props> = ({
  topic,
  enableAudio,
  enableSfx,
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const palette = CALM_THEMES[topic];

  // Tumpang tindih 12 frame agar transisi whip/iris/curtain mulus menimpa adegan sebelumnya
  const ov = 12;

  const timeline = [
    { from: 0, dur: 54 + ov, Comp: Scene01Question },          // 00:00.0 - 00:01.8
    { from: 54, dur: 75 + ov, Comp: Scene02ShockConsole },     // 00:01.8 - 00:04.3
    { from: 129, dur: 87 + ov, Comp: Scene03PhoneOff },        // 00:04.3 - 00:07.2
    { from: 216, dur: 93 + ov, Comp: Scene04FactDossier },     // 00:07.2 - 00:10.3
    { from: 309, dur: 105 + ov, Comp: Scene05Virginia },       // 00:10.3 - 00:13.8
    { from: 414, dur: 93 + ov, Comp: Scene06QuietRoom },       // 00:13.8 - 00:16.9
    { from: 507, dur: 105 + ov, Comp: Scene07NoDistractions }, // 00:16.9 - 00:20.4
    { from: 612, dur: 183, Comp: Scene08SpotlightButton },     // 00:20.4 - 00:26.5
  ];

  const progressPct = Math.min(100, (frame / durationInFrames) * 100);
  const activeIdx =
    timeline.findIndex((s, i) => {
      const nextFrom = timeline[i + 1]?.from ?? durationInFrames;
      return frame >= s.from && frame < nextFrom;
    }) + 1;

  const isDark = activeIdx === 1 || activeIdx === 8;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.background,
        fontFamily: "'Segoe UI', 'Inter', system-ui, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Voice Over ElevenLabs */}
      {enableAudio && audioFile ? <Audio src={staticFile(audioFile)} volume={1} /> : null}

      {/* Urutan Adegan Batch 1 (01 - 08) */}
      {timeline.map(({ from, dur, Comp }, idx) => (
        <Sequence key={idx} from={from} durationInFrames={dur}>
          <Comp palette={palette} durationInFrames={dur} enableSfx={enableSfx} />
        </Sequence>
      ))}

      {/* Indikator Kemajuan Halus di Area Aman Atas */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 78,
          right: 78,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span
            style={{
              backgroundColor: isDark ? "rgba(244, 239, 230, 0.16)" : "rgba(30, 45, 36, 0.1)",
              color: isDark ? "#F4EFE6" : palette.textPrimary,
              padding: "8px 20px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            ADEGAN {String(activeIdx).padStart(2, "0")} / 40
          </span>
          <span
            style={{
              color: isDark ? "#F4CA64" : palette.accent,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 2,
            }}
          >
            POPCORN BRAIN
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 8,
            borderRadius: 4,
            backgroundColor: isDark ? "rgba(244, 239, 230, 0.2)" : "rgba(30, 45, 36, 0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: "100%",
              borderRadius: 4,
              backgroundColor: isDark ? "#F4CA64" : palette.accent,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};