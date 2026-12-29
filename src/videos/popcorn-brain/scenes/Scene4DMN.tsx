import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CalmPalette } from "../../../themes/themes";
import { calmInterpolate } from "../../../core/motion";
import { getSceneOpacity } from "../schema";

interface SceneProps {
  palette: CalmPalette;
  durationInFrames: number;
}

const NODES = [
  { x: 430, y: 805 },
  { x: 540, y: 745 },
  { x: 650, y: 805 },
  { x: 465, y: 925 },
  { x: 615, y: 925 },
  { x: 540, y: 855 },
];

const EDGES: [number, number][] = [
  [0, 1], [1, 2], [0, 5], [1, 5], [2, 5], [0, 3], [3, 5], [5, 4], [2, 4], [3, 4],
];

export const Scene4DMN: React.FC<SceneProps> = ({ palette, durationInFrames }) => {
  const frame = useCurrentFrame();
  const opacity = getSceneOpacity(frame, durationInFrames, 16);

  const networkProgress = calmInterpolate(frame, [45, Math.round(durationInFrames * 0.58)], [0, 1]);
  const bulbReveal = calmInterpolate(frame, [Math.round(durationInFrames * 0.45), Math.round(durationInFrames * 0.72)], [0, 1]);
  const bulbFloat = Math.sin(frame * 0.08) * 10;

  return (
    <AbsoluteFill style={{ backgroundColor: "#243629", opacity }}>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="s4-brain-clip">
            <path d="M 380 940 C 330 890 330 780 390 735 C 430 675 520 660 540 690 C 560 660 650 675 690 735 C 750 780 750 890 700 940 C 665 985 595 998 540 975 C 485 998 415 985 380 940 Z" />
          </clipPath>
          <clipPath id="s4-bulb-clip">
            <circle cx="0" cy="-16" r="64" />
          </clipPath>
        </defs>

        {/* Ambient Spotlight Halo Hening */}
        <circle cx="540" cy="825" r="445" fill={palette.primary} opacity="0.45" />
        <circle cx="540" cy="825" r="300" fill={palette.secondary} opacity={0.18 + bulbReveal * 0.14} />

        {/* Pancuran Air Minimalis (Shower) di Atas */}
        <g>
          <path d="M 540 220 L 540 285" stroke="#89A392" strokeWidth="18" strokeLinecap="round" />
          {/* Kepala shower half-split */}
          <path d="M 455 342 C 460 288 500 278 540 278 L 540 342 Z" fill="#9BB5A4" />
          <path d="M 540 278 C 580 278 620 288 625 342 L 540 342 Z" fill="#6F8A78" />
          <rect x="448" y="336" width="184" height="18" rx="9" fill="#B6CEBE" />

          {/* Tetesan air geometris jatuh perlahan */}
          {[-64, -22, 22, 64].map((dx, i) => {
            const t = ((frame + i * 16) % 52) / 52;
            const dy = 365 + t * 255;
            const dropOp = t < 0.2 ? t / 0.2 : t > 0.78 ? (1 - t) / 0.22 : 0.72;
            return (
              <rect
                key={i}
                x={540 + dx - 4}
                y={dy}
                width="8"
                height="28"
                rx="4"
                fill={palette.muted}
                opacity={dropOp}
              />
            );
          })}
        </g>

        {/* Siluet Otak Geometris dengan Half-Split Shading */}
        <g>
          <ellipse cx="540" cy="1042" rx="190" ry="22" fill="#17241B" opacity="0.45" />
          <g clipPath="url(#s4-brain-clip)">
            <rect x="310" y="650" width="230" height="370" fill="#466B4E" />
            <rect x="540" y="650" width="230" height="370" fill="#35523C" />
          </g>
          {/* Garis penghubung Default Mode Network */}
          {EDGES.map(([a, b], idx) => {
            const p1 = NODES[a];
            const p2 = NODES[b];
            const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
            const segStart = idx * 0.08;
            const localP = Math.max(0, Math.min(1, (networkProgress - segStart) / 0.35));
            return (
              <line
                key={idx}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke="#F2C864"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - localP)}
                opacity={0.85}
              />
            );
          })}

          {/* Titik-titik simpul saraf DMN */}
          {NODES.map((n, idx) => {
            const nodeOp = Math.max(0.25, Math.min(1, (networkProgress - idx * 0.1) * 3));
            return (
              <g key={idx} opacity={nodeOp}>
                <circle cx={n.x} cy={n.y} r="24" fill="#F2C864" opacity="0.22" />
                <circle cx={n.x} cy={n.y} r="13" fill="#FAF7F0" />
              </g>
            );
          })}
        </g>

        {/* Lampu Ide Brilian Terbit di Atas Otak */}
        <g
          transform={`translate(540, ${580 - bulbReveal * 42 + bulbFloat}) scale(${0.7 + bulbReveal * 0.3})`}
          opacity={bulbReveal}
        >
          <circle cx="0" cy="-16" r="118" fill="#F2C864" opacity="0.16" />
          <circle cx="0" cy="-16" r="88" fill="#F2C864" opacity="0.24" />
          <g clipPath="url(#s4-bulb-clip)">
            <rect x="-70" y="-85" width="70" height="140" fill="#F2C864" />
            <rect x="0" y="-85" width="70" height="140" fill="#D9A13B" />
          </g>
          {/* Specular highlight bohlam */}
          <path d="M -38 -44 A 42 42 0 0 1 -8 -58" fill="none" stroke="#FAF7F0" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
          {/* Dudukan ulir bohlam */}
          <rect x="-26" y="42" width="52" height="30" rx="10" fill="#89A392" />
          <rect x="-18" y="74" width="36" height="12" rx="6" fill="#637A6B" />
        </g>
      </svg>

      {/* Teks Editorial Kontras Cream di Area Aman */}
      <div
        style={{
          position: "absolute",
          top: 1145,
          left: 88,
          right: 108,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 64, height: 7, borderRadius: 4, backgroundColor: "#F2C864" }} />
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 3, color: "#F2C864", textTransform: "uppercase" }}>
            MODE RAHASIA OTAK
          </span>
        </div>
        <h2 style={{ margin: 0, fontSize: 62, lineHeight: 1.1, fontWeight: 800, color: "#F4EFE6" }}>
          Default Mode Network
        </h2>
        <p style={{ margin: 0, fontSize: 34, lineHeight: 1.4, color: "#CFE0D3", fontWeight: 500 }}>
          Saat berhenti menatap layar, otak merangkai memori dan melahirkan ide-ide terbaik.
        </p>
      </div>
    </AbsoluteFill>
  );
};