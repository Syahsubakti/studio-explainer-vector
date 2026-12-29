import React from "react";
import { useCurrentFrame } from "remotion";
import { CalmPalette } from "../../../themes/themes";
import { calmInterpolate } from "../../../core/motion";
import { SceneStage } from "../../../core/cinematic";

interface BatchSceneProps {
  palette: CalmPalette;
  durationInFrames: number;
  enableSfx: boolean;
}

/* ============================================================================
   ADEGAN 01 (00:00.0 - 00:01.8) : "Percaya enggak?"
   Visual: Tanda tanya 2D sculptural half-split + cincin sorot energi dinamis
============================================================================ */
export const Scene01Question: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();
  const popScale = calmInterpolate(frame, [0, 14], [0.68, 1]);
  const ringExpand = calmInterpolate(frame, [6, durationInFrames], [0.85, 1.32]);
  const badgeSlide = calmInterpolate(frame, [10, 24], [45, 0]);
  const badgeOp = calmInterpolate(frame, [10, 22], [0, 1]);

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="punch-cut"
      camera="push-in"
      backgroundColor="#1F2E25"
      darkMood
      caption="PERCAYA ENGGAK?!"
      highlightWord="PERCAYA"
      accentColor={palette.accent}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "impact", atFrame: 0, volume: 0.45 },
        { sound: "ting", atFrame: 12, volume: 0.32 },
      ]}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <clipPath id="b1s1-q-clip">
            <path d="M 418 688 C 418 538 662 538 662 678 C 662 762 582 798 582 868 L 498 868 C 498 762 574 736 574 680 C 574 632 504 632 504 688 Z" />
          </clipPath>
        </defs>

        {/* Ambient Spotlight Berlapis */}
        <g transform={`translate(540, 790) scale(${ringExpand})`}>
          <circle cx="0" cy="0" r="460" fill="#2B4234" opacity="0.55" />
          <circle cx="0" cy="0" r="320" fill="#3A5A40" opacity="0.42" />
          <circle cx="0" cy="0" r="205" fill="none" stroke="#F4CA64" strokeWidth="6" strokeDasharray="24 18" opacity="0.5" />
        </g>

        {/* Panggung pijakan bawah */}
        <rect x="0" y="1125" width="1080" height="795" fill="#18241C" />
        <rect x="0" y="1125" width="1080" height="6" fill="#F4CA64" opacity="0.35" />

        {/* Tanda Tanya Flat 2.0 Half-Split + Contact Shadow */}
        <g transform={`translate(540, 810) scale(${popScale}) translate(-540, -810)`}>
          <ellipse cx="540" cy="1125" rx="185" ry="24" fill="#0E1611" opacity="0.65" />

          {/* Badan Tanda Tanya dalam clipPath */}
          <g clipPath="url(#b1s1-q-clip)">
            <rect x="400" y="520" width="140" height="380" fill="#F4CA64" />
            <rect x="540" y="520" width="140" height="380" fill="#D49A32" />
          </g>
          {/* Specular Highlight */}
          <path
            d="M 455 620 C 482 586 530 578 564 586"
            fill="none"
            stroke="#FAF7F0"
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.78"
          />

          {/* Titik Tanda Tanya Half-Split */}
          <circle cx="540" cy="968" r="52" fill="#F4CA64" />
          <path d="M 540 916 A 52 52 0 0 1 540 1020 Z" fill="#D49A32" />
          <path
            d="M 510 946 A 32 32 0 0 1 536 932"
            fill="none"
            stroke="#FAF7F0"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Aksen bintang & percikan geometris editorial */}
          <g transform={`translate(0, ${badgeSlide})`} opacity={badgeOp}>
            <polygon points="270,630 282,662 314,674 282,686 270,718 258,686 226,674 258,662" fill="#DD6E4F" />
            <polygon points="815,740 825,766 850,776 825,786 815,812 805,786 780,776 805,766" fill="#F4CA64" />
            <circle cx="775" cy="595" r="18" fill="none" stroke="#90BE6D" strokeWidth="7" />
            <rect x="295" y="925" width="32" height="32" rx="8" fill="#7EB6CE" transform="rotate(24 311 941)" />
          </g>
        </g>
      </svg>
    </SceneStage>
  );
};

/* ============================================================================
   ADEGAN 02 (00:01.8 - 00:04.3) : "Manusia modern lebih memilih disetrum listrik..."
   Visual: Macro Low-Angle Konsol Setrum + Voltmeter Jarum Merah + Busur Listrik
============================================================================ */
export const Scene02ShockConsole: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();
  // Puncak sengatan tepat saat kata "disetrum" (~frame 32)
  const needleAngle = calmInterpolate(frame, [6, 38], [-62, 58]);
  const zapActive = frame >= 24 && frame <= 62;
  const zapFlash = zapActive ? (Math.sin(frame * 1.9) > -0.2 ? 1 : 0.25) : 0;
  const shakeX = zapActive ? Math.sin(frame * 2.7) * 9 : 0;
  const domePress = frame >= 24 ? calmInterpolate(frame, [24, 32], [0, 16]) : 0;

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="zoom-through"
      camera="push-in"
      backgroundColor={palette.background}
      caption="Lebih memilih DISETRUM listrik..."
      highlightWord="DISETRUM"
      accentColor={palette.accent}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "whoosh", atFrame: 0, volume: 0.36 },
        { sound: "zap", atFrame: 24, volume: 0.52 },
      ]}
    >
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ transform: `translateX(${shakeX}px)` }}
      >
        <defs>
          <clipPath id="b1s2-dome-clip">
            <path d="M 380 865 A 160 132 0 0 1 700 865 Z" />
          </clipPath>
          <clipPath id="b1s2-meter-clip">
            <path d="M 355 570 A 185 185 0 0 1 725 570 Z" />
          </clipPath>
        </defs>

        {/* Ambient Halo */}
        <circle cx="540" cy="790" r="450" fill="#FAF7F0" opacity="0.65" />
        <circle cx="540" cy="790" r="300" fill={palette.accent} opacity={0.1 + zapFlash * 0.16} />

        {/* Meja laboratorium bawah */}
        <rect x="0" y="1145" width="1080" height="775" fill={palette.surface} />
        <rect x="0" y="1145" width="1080" height="12" fill="#FAF7F0" opacity="0.7" />

        {/* Panel Voltmeter Analog di Atas Konsol */}
        <g transform="translate(0, -10)">
          <rect x="315" y="340" width="450" height="275" rx="34" fill="#2E3F34" />
          <rect x="315" y="340" width="225" height="275" rx="34" fill="#3F5647" />
          {/* Layar Dial Voltmeter */}
          <g clipPath="url(#b1s2-meter-clip)">
            <rect x="345" y="370" width="390" height="215" fill="#FAF7F0" />
            {/* Zona bahaya merah di sisi kanan dial */}
            <path d="M 540 570 L 650 385 L 745 570 Z" fill={palette.accent} opacity="0.32" />
            <path d="M 540 570 L 580 375 L 650 385 Z" fill="#F4CA64" opacity="0.35" />
          </g>
          {/* Jarum Voltmeter bergerak tajam ke kanan */}
          <g transform={`translate(540, 565) rotate(${needleAngle})`}>
            <polygon points="-7,0 0,-152 7,0" fill={palette.accent} />
          </g>
          <circle cx="540" cy="565" r="20" fill="#1E2D24" />
          <text x="540" y="602" textAnchor="middle" fill="#FAF7F0" fontSize="22" fontWeight="800" letterSpacing="3">
            HIGH VOLTAGE
          </text>
        </g>

        {/* Kabel Koil Samping Kiri & Kanan */}
        <path d="M 275 1015 C 165 1015 165 785 250 740" fill="none" stroke="#2E3F34" strokeWidth="22" strokeLinecap="round" />
        <path d="M 805 1015 C 915 1015 915 785 830 740" fill="none" stroke="#1F2E25" strokeWidth="22" strokeLinecap="round" />
        {/* Elektroda tembaga */}
        <rect x="225" y="688" width="48" height="72" rx="14" fill="#E89B54" />
        <rect x="807" y="688" width="48" height="72" rx="14" fill="#C97936" />

        {/* Busur Petir Geometris Flat 2.0 saat menyetrum */}
        <g opacity={zapFlash}>
          <polygon points="265,715 365,655 348,695 435,680 330,750 350,715" fill="#F4CA64" />
          <polygon points="815,715 715,655 732,695 645,680 750,750 730,715" fill="#F4CA64" />
          <polygon points="565,585 480,710 532,710 498,815 612,682 554,682" fill="#F4CA64" />
          <line x1="550" y1="612" x2="508" y2="695" stroke="#FAF7F0" strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* Konsol Tombol Setrum Besar (Low Angle Flat 2.0) */}
        <g>
          <ellipse cx="540" cy="1165" rx="285" ry="34" fill="#1E2D24" opacity="0.26" />

          {/* Kubah Tombol Merah */}
          <g transform={`translate(0, ${domePress})`}>
            <g clipPath="url(#b1s2-dome-clip)">
              <path d="M 380 865 A 160 132 0 0 1 700 865 Z" fill={palette.accent} />
              <rect x="540" y="720" width="180" height="160" fill="#B54D32" />
            </g>
            {/* Kilau Specular */}
            <path
              d="M 432 808 A 110 88 0 0 1 505 760"
              fill="none"
              stroke="#FAF7F0"
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.76"
            />
          </g>

          {/* Rumah Mesin Konsol Half-Split */}
          <rect x="275" y="865" width="265" height="285" rx="28" fill="#465C4E" />
          <rect x="540" y="865" width="265" height="285" rx="28" fill="#2E3F34" />
          {/* Pelat atas konsol */}
          <rect x="255" y="852" width="570" height="38" rx="19" fill="#637A6B" />
          <rect x="540" y="852" width="285" height="38" rx="19" fill="#465C4E" />
          {/* Lencana Petir Peringatan di Badan Konsol */}
          <polygon points="540,945 610,1065 470,1065" fill="#F4CA64" />
          <polygon points="548,975 516,1022 542,1022 532,1052 568,1008 544,1008" fill="#1E2D24" />
          {/* Specular highlight badan konsol */}
          <line x1="305" y1="922" x2="305" y2="1102" stroke="#FAF7F0" strokeWidth="10" strokeLinecap="round" opacity="0.4" />
        </g>
      </svg>
    </SceneStage>
  );
};

/* ============================================================================
   ADEGAN 03 (00:04.3 - 00:07.2) : "...daripada duduk diam tanpa HP."
   Visual: Ponsel Modern di Meja Nordic — Layar Padam Seketika + Ruang Sunyi
============================================================================ */
export const Scene03PhoneOff: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();
  // Animasi layar padam seperti TV/HP mati di frame 22-32
  const screenCollapse = calmInterpolate(frame, [20, 30], [1, 0.015]);
  const screenFade = calmInterpolate(frame, [28, 36], [1, 0]);
  const roomDim = calmInterpolate(frame, [24, 48], [0, 0.22]);

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="whip-left"
      camera="pull-out"
      backgroundColor={palette.background}
      caption="...daripada duduk diam TANPA HP."
      highlightWord="TANPA HP"
      accentColor={palette.primary}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "whoosh", atFrame: 0, volume: 0.36 },
        { sound: "click", atFrame: 22, volume: 0.55 },
      ]}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <clipPath id="b1s3-screen-clip">
            <rect x="358" y="458" width="364" height="684" rx="34" />
          </clipPath>
        </defs>

        {/* Pita horizon meja & dinding */}
        <rect x="0" y="980" width="1080" height="940" fill={palette.surface} />
        <rect x="0" y="980" width="1080" height="10" fill="#FAF7F0" opacity="0.7" />
        <circle cx="540" cy="780" r="420" fill="#FAF7F0" opacity="0.52" />

        {/* Tanaman hias kecil di latar kiri (memberi kedalaman meja) */}
        <g transform="translate(185, 965)">
          <ellipse cx="0" cy="24" rx="68" ry="12" fill="#1E2D24" opacity="0.2" />
          <path d="M 0 -55 C -45 -125 -85 -115 -60 -55 Z" fill={palette.secondary} />
          <path d="M 0 -55 C 45 -135 85 -120 58 -55 Z" fill={palette.primary} />
          <path d="M 0 -55 C -18 -155 18 -155 0 -55 Z" fill="#82B880" />
          <polygon points="-46,-55 0,-55 0,20 -36,20" fill="#E0A882" />
          <polygon points="0,-55 46,-55 36,20 0,20" fill="#C48862" />
        </g>

        {/* Cangkir kopi hangat di latar kanan */}
        <g transform="translate(880, 960)">
          <ellipse cx="0" cy="28" rx="62" ry="11" fill="#1E2D24" opacity="0.2" />
          <path d="M 38 -32 C 74 -32 74 10 38 10" fill="none" stroke="#465C4E" strokeWidth="14" strokeLinecap="round" />
          <rect x="-46" y="-48" width="46" height="74" rx="12" fill="#FAF7F0" />
          <rect x="0" y="-48" width="46" height="74" rx="12" fill="#DFD8C8" />
        </g>

        {/* Smartphone Hero Berdiri di Tengah — Flat 2.0 Half-Split */}
        <g>
          <ellipse cx="540" cy="1192" rx="225" ry="28" fill="#1E2D24" opacity="0.26" />
          {/* Bingkai luar ponsel */}
          <rect x="332" y="428" width="208" height="748" rx="54" fill="#3B4F43" />
          <rect x="540" y="428" width="208" height="748" rx="54" fill="#233229" />
          {/* Layar dasar gelap */}
          <rect x="358" y="458" width="364" height="684" rx="34" fill="#151E19" />

          {/* Konten layar yang menyusut lalu padam total */}
          <g clipPath="url(#b1s3-screen-clip)">
            <g
              transform={`translate(540, 800) scale(1, ${screenCollapse}) translate(-540, -800)`}
              opacity={screenFade}
            >
              <rect x="358" y="458" width="364" height="684" fill="#2F4A39" />
              {/* Kartu video vertikal mini di dalam layar */}
              <rect x="390" y="520" width="300" height="220" rx="22" fill={palette.accent} />
              <circle cx="540" cy="630" r="36" fill="#FAF7F0" opacity="0.9" />
              <polygon points="530,614 558,630 530,646" fill={palette.accent} />
              <rect x="390" y="772" width="220" height="26" rx="13" fill="#FAF7F0" opacity="0.85" />
              <rect x="390" y="818" width="160" height="20" rx="10" fill="#CFE0D3" opacity="0.6" />
              <rect x="390" y="875" width="300" height="190" rx="22" fill="#527862" />
            </g>

            {/* Garis kilatan putih tipis tepat saat layar mati */}
            {frame >= 26 && frame <= 34 ? (
              <rect x="378" y="796" width="324" height="8" rx="4" fill="#FAF7F0" opacity="0.9" />
            ) : null}

            {/* Ikon No-Signal / Power Off setelah layar padam */}
            {frame > 34 ? (
              <g opacity={calmInterpolate(frame, [34, 46], [0, 0.85])}>
                <circle cx="540" cy="800" r="72" fill="none" stroke="#637A6B" strokeWidth="10" />
                <path
                  d="M 512 778 A 42 42 0 1 0 568 778"
                  fill="none"
                  stroke="#DD6E4F"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <line x1="540" y1="752" x2="540" y2="796" stroke="#DD6E4F" strokeWidth="12" strokeLinecap="round" />
              </g>
            ) : null}

            {/* Pantulan kaca diagonal lembut */}
            <polygon points="358,458 530,458 358,860" fill="#FAF7F0" opacity="0.07" />
          </g>

          {/* Poni speaker atas */}
          <rect x="492" y="476" width="96" height="14" rx="7" fill="#0F1713" />
          {/* Specular highlight bodi kiri */}
          <line x1="346" y1="500" x2="346" y2="660" stroke="#FAF7F0" strokeWidth="6" strokeLinecap="round" opacity="0.45" />
        </g>

        {/* Atmosfer meredup hening begitu HP mati */}
        <rect x="0" y="0" width="1080" height="1920" fill="#18241C" opacity={roomDim} />
      </svg>
    </SceneStage>
  );
};

/* ============================================================================
   ADEGAN 04 (00:07.2 - 00:10.3) : "Serius, ini bukan karangan loh."
   Visual: Meja Arsip Riset Overhead + Hantaman Stempel "FAKTA RISET"
============================================================================ */
export const Scene04FactDossier: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();
  // Stempel menghantam kertas pada frame 26
  const stampScale = calmInterpolate(frame, [18, 28], [2.4, 1]);
  const stampOp = calmInterpolate(frame, [18, 24], [0, 1]);
  const ringExpand = frame >= 28 ? calmInterpolate(frame, [28, 46], [0.6, 1.35]) : 0;
  const ringOp = frame >= 28 ? calmInterpolate(frame, [28, 46], [0.55, 0]) : 0;
  const glassX = calmInterpolate(frame, [0, durationInFrames], [670, 725]);

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="curtain-wipe"
      camera="pan-right"
      backgroundColor={palette.surface}
      caption="Serius, ini BUKAN KARANGAN loh."
      highlightWord="BUKAN KARANGAN"
      accentColor={palette.accent}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "whoosh", atFrame: 0, volume: 0.34 },
        { sound: "impact", atFrame: 26, volume: 0.48 },
        { sound: "ting", atFrame: 32, volume: 0.28 },
      ]}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        {/* Latar meja kerja editorial */}
        <circle cx="540" cy="810" r="460" fill={palette.background} opacity="0.6" />

        {/* Map Folder Riset (Miring Dinamis) */}
        <g transform="translate(540, 825) rotate(-5) translate(-540, -825)">
          {/* Contact shadow map */}
          <rect x="206" y="446" width="690" height="780" rx="28" fill="#1E2D24" opacity="0.16" />
          {/* Tab folder atas */}
          <path d="M 190 420 L 420 420 L 460 465 L 190 465 Z" fill="#D4A36A" />
          <rect x="190" y="458" width="690" height="750" rx="26" fill="#E3B782" />
          <rect x="540" y="458" width="340" height="750" rx="26" fill="#CFA068" />

          {/* Lembaran Kertas Riset di Dalam Map */}
          <g transform="rotate(3 540 825)">
            <rect x="235" y="478" width="610" height="700" rx="18" fill="#FAF7F0" />
            {/* Kop Dokumen */}
            <rect x="285" y="530" width="210" height="24" rx="12" fill={palette.primary} />
            <rect x="285" y="572" width="360" height="16" rx="8" fill="#D5CBB8" />
            <rect x="285" y="604" width="310" height="16" rx="8" fill="#D5CBB8" />

            {/* Grafik Batang Riset Mini */}
            <rect x="285" y="665" width="510" height="210" rx="16" fill="#EFEAE0" />
            <rect x="335" y="795" width="54" height="58" rx="8" fill={palette.secondary} />
            <rect x="425" y="750" width="54" height="103" rx="8" fill={palette.secondary} />
            <rect x="515" y="720" width="54" height="133" rx="8" fill={palette.primary} />
            <rect x="605" y="692" width="54" height="161" rx="8" fill={palette.accent} />
            <rect x="695" y="742" width="54" height="111" rx="8" fill={palette.primary} />

            {/* Baris teks dokumen */}
            <rect x="285" y="915" width="490" height="16" rx="8" fill="#D5CBB8" />
            <rect x="285" y="950" width="430" height="16" rx="8" fill="#D5CBB8" />
            <rect x="285" y="985" width="460" height="16" rx="8" fill="#D5CBB8" />
            <rect x="285" y="1020" width="320" height="16" rx="8" fill="#D5CBB8" />
          </g>
        </g>

        {/* Kaca Pembesar Flat 2.0 di Sudut Kanan Atas */}
        <g transform={`translate(${glassX}, 540) rotate(22)`}>
          <rect x="-14" y="88" width="28" height="125" rx="14" fill="#2E3F34" />
          <circle cx="0" cy="0" r="92" fill="#7EB6CE" opacity="0.28" />
          <circle cx="0" cy="0" r="92" fill="none" stroke={palette.primary} strokeWidth="20" />
          <path d="M -46 -42 A 60 60 0 0 1 12 -60" fill="none" stroke="#FAF7F0" strokeWidth="10" strokeLinecap="round" opacity="0.8" />
        </g>

        {/* Cincin Hentakan Stempel */}
        <circle
          cx="540"
          cy="860"
          r={190 * ringExpand}
          fill="none"
          stroke={palette.accent}
          strokeWidth="8"
          opacity={ringOp}
        />

        {/* Stempel "FAKTA RISET" Menghantam Tegas */}
        <g
          transform={`translate(540, 860) rotate(-11) scale(${stampScale})`}
          opacity={stampOp}
        >
          <rect
            x="-235"
            y="-78"
            width="470"
            height="156"
            rx="22"
            fill="#FAF7F0"
            fillOpacity="0.92"
            stroke={palette.accent}
            strokeWidth="14"
          />
          <rect
            x="-215"
            y="-58"
            width="430"
            height="116"
            rx="14"
            fill="none"
            stroke={palette.accent}
            strokeWidth="4"
            strokeDasharray="12 8"
          />
          <text
            x="0"
            y="18"
            textAnchor="middle"
            fill={palette.accent}
            fontSize="60"
            fontWeight="900"
            letterSpacing="4"
          >
            FAKTA RISET
          </text>
        </g>
      </svg>
    </SceneStage>
  );
};

/* ============================================================================
   ADEGAN 05 (00:10.3 - 00:13.8) : "Di sebuah eksperimen psikologi Universitas Virginia..."
   Visual: Arsitektur Kubah Rotunda Universitas Virginia — Flat 2.0 Nordic Vector
============================================================================ */
export const Scene05Virginia: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();
  const cloudX = calmInterpolate(frame, [0, durationInFrames], [-30, 55]);
  const pinY = calmInterpolate(frame, [14, 30], [-75, 0]);
  const pinOp = calmInterpolate(frame, [14, 26], [0, 1]);

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="iris-circle"
      camera="push-in"
      backgroundColor="#E8DFCE"
      caption="Eksperimen Psikologi UNIVERSITAS VIRGINIA"
      highlightWord="UNIVERSITAS VIRGINIA"
      accentColor={palette.accent}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "whoosh", atFrame: 0, volume: 0.34 },
        { sound: "ting", atFrame: 22, volume: 0.36 },
      ]}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <clipPath id="b1s5-dome-clip">
            <path d="M 330 690 A 210 195 0 0 1 750 690 Z" />
          </clipPath>
        </defs>

        {/* Langit hangat & sorotan matahari */}
        <circle cx="810" cy="445" r="260" fill="#FAF7F0" opacity="0.52" />
        <circle cx="810" cy="445" r="92" fill="#E89B54" />
        <path d="M 810 353 A 92 92 0 0 1 810 537 Z" fill="#D17D3A" opacity="0.45" />

        {/* Awan lembut bergerak */}
        <g transform={`translate(${cloudX}, 0)`}>
          <rect x="175" y="420" width="215" height="48" rx="24" fill="#FAF7F0" />
          <circle cx="245" cy="422" r="36" fill="#FAF7F0" />
          <circle cx="315" cy="428" r="28" fill="#FAF7F0" />
        </g>

        {/* Halaman rumput kampus berlapis */}
        <rect x="0" y="1065" width="1080" height="855" fill={palette.secondary} />
        <path d="M 0 1065 Q 540 1005 1080 1065 L 1080 1200 L 0 1200 Z" fill="#7CA87E" />
        {/* Jalan setapak perspektif menuju kampus */}
        <polygon points="470,1085 610,1085 730,1920 350,1920" fill="#E6DDCC" />

        {/* Bangunan Ikonik Rotunda Universitas Virginia — Flat 2.0 Half-Split */}
        <g>
          <ellipse cx="540" cy="1095" rx="375" ry="26" fill="#26382B" opacity="0.22" />

          {/* Kubah Rotunda */}
          <g clipPath="url(#b1s5-dome-clip)">
            <rect x="320" y="485" width="220" height="215" fill="#FAF7F0" />
            <rect x="540" y="485" width="220" height="215" fill="#DFD7C5" />
          </g>
          {/* Mahkota kubah */}
          <rect x="512" y="476" width="56" height="26" rx="10" fill="#465C4E" />

          {/* Drum Bata Merah Terakota di bawah kubah */}
          <rect x="305" y="690" width="235" height="390" fill={palette.accent} />
          <rect x="540" y="690" width="235" height="390" fill="#B85337" />

          {/* Pedimen Segitiga Klasik */}
          <polygon points="265,785 540,655 815,785" fill="#FAF7F0" />
          <polygon points="540,655 815,785 540,785" fill="#E3DAC8" />
          <rect x="265" y="785" width="550" height="26" fill="#D5CBB8" />

          {/* 6 Pilar Putih Klasik */}
          {[312, 396, 480, 574, 658, 742].map((px, i) => (
            <g key={i}>
              <rect x={px} y="811" width="14" height="255" fill="#FAF7F0" />
              <rect x={px + 14} y="811" width="14" height="255" fill="#DFD7C5" />
            </g>
          ))}

          {/* Tangga masuk depan */}
          <rect x="285" y="1055" width="510" height="18" rx="4" fill="#FAF7F0" />
          <rect x="265" y="1073" width="550" height="22" rx="4" fill="#DFD7C5" />
        </g>

        {/* Pohon Kampus Kiri & Kanan (Half-Split Shading) */}
        {[
          { x: 165, y: 1085, s: 1.0 },
          { x: 915, y: 1085, s: 0.94 },
        ].map((tr, i) => (
          <g key={i} transform={`translate(${tr.x}, ${tr.y}) scale(${tr.s})`}>
            <ellipse cx="0" cy="8" rx="70" ry="12" fill="#26382B" opacity="0.22" />
            <rect x="-12" y="-92" width="24" height="96" fill="#6E5442" />
            <circle cx="0" cy="-148" r="72" fill={palette.primary} />
            <path d="M 0 -220 A 72 72 0 0 1 0 -76 Z" fill="#2A422F" />
            <path d="M -38 -182 A 48 48 0 0 1 -8 -196" fill="none" stroke="#FAF7F0" strokeWidth="7" strokeLinecap="round" opacity="0.45" />
          </g>
        ))}

        {/* Pin Lokasi Melayang di Atas Kubah */}
        <g transform={`translate(540, ${390 + pinY})`} opacity={pinOp}>
          <path d="M 0 65 C -38 22 -48 -8 -48 -32 A 48 48 0 1 1 48 -32 C 48 -8 38 22 0 65 Z" fill={palette.primary} />
          <circle cx="0" cy="-32" r="20" fill="#FAF7F0" />
        </g>
      </svg>
    </SceneStage>
  );
};

/* ============================================================================
   ADEGAN 06 (00:13.8 - 00:16.9) : "...duduk sendirian selama 15 menit..."
   Visual: Ruang Eksperimen Perspektif + Sinar Jendela Diagonal + Jam 15 Menit
============================================================================ */
export const Scene06QuietRoom: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();
  const minuteSweep = calmInterpolate(frame, [10, durationInFrames - 8], [0, 90]);

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="zoom-through"
      camera="push-in"
      backgroundColor="#ECE6DA"
      caption="Duduk sendirian selama 15 MENIT..."
      highlightWord="15 MENIT"
      accentColor={palette.accent}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "whoosh", atFrame: 0, volume: 0.34 },
        { sound: "tick", atFrame: 18, volume: 0.48 },
        { sound: "tick", atFrame: 46, volume: 0.48 },
        { sound: "tick", atFrame: 74, volume: 0.48 },
      ]}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <clipPath id="b1s6-clock-clip">
            <circle cx="540" cy="525" r="145" />
          </clipPath>
        </defs>

        {/* Dinding ruang lab perspektif */}
        <rect x="0" y="0" width="1080" height="1060" fill="#ECE6DA" />
        <polygon points="0,0 165,120 165,1060 0,1240" fill="#DED6C6" />
        <polygon points="1080,0 915,120 915,1060 1080,1240" fill="#D5CCB9" />
        {/* Lantai ruang */}
        <rect x="0" y="1060" width="1080" height="860" fill="#D5CBB8" />
        <rect x="165" y="1055" width="750" height="10" fill="#FAF7F0" opacity="0.65" />

        {/* Berkas Cahaya Jendela Diagonal Menyapu Lantai */}
        <polygon points="0,250 165,310 820,1220 260,1220" fill="#FAF7F0" opacity="0.46" />

        {/* Jam Dinding Besar 15 Menit di Atas Kursi */}
        <g>
          <circle cx="546" cy="542" r="164" fill="#1E2D24" opacity="0.12" />
          <circle cx="540" cy="525" r="164" fill={palette.primary} />
          <path d="M 540 361 A 164 164 0 0 0 540 689 Z" fill="#2A422F" />
          <g clipPath="url(#b1s6-clock-clip)">
            <circle cx="540" cy="525" r="145" fill="#FAF7F0" />
            {/* Sektor 15 menit merah terakota */}
            <path d="M 540 525 L 540 380 A 145 145 0 0 1 685 525 Z" fill={palette.accent} opacity="0.24" />
          </g>
          {/* Marka jam */}
          <rect x="535" y="395" width="10" height="24" rx="5" fill="#1E2D24" />
          <rect x="646" y="520" width="24" height="10" rx="5" fill={palette.accent} />
          <rect x="535" y="631" width="10" height="24" rx="5" fill="#8C998E" />
          <rect x="410" y="520" width="24" height="10" rx="5" fill="#8C998E" />
          {/* Jarum bergerak */}
          <g transform={`translate(540, 525) rotate(${minuteSweep})`}>
            <rect x="-7" y="-108" width="14" height="114" rx="7" fill={palette.accent} />
          </g>
          <circle cx="540" cy="525" r="16" fill="#1E2D24" />
        </g>

        {/* Kursi Minimalis Tunggal di Tengah Ruang Sunyi — Flat 2.0 */}
        <g transform="translate(540, 1020)">
          {/* Bayangan kontak kursi panjang ke kanan */}
          <ellipse cx="42" cy="118" rx="175" ry="24" fill="#1E2D24" opacity="0.2" />
          {/* Kaki kursi */}
          <line x1="-88" y1="-15" x2="-104" y2="115" stroke="#2E3F34" strokeWidth="18" strokeLinecap="round" />
          <line x1="88" y1="-15" x2="104" y2="115" stroke="#1E2D24" strokeWidth="18" strokeLinecap="round" />
          <line x1="-66" y1="0" x2="-74" y2="95" stroke="#465C4E" strokeWidth="14" strokeLinecap="round" />
          <line x1="66" y1="0" x2="74" y2="95" stroke="#2E3F34" strokeWidth="14" strokeLinecap="round" />
          {/* Sandaran kursi half-split */}
          <rect x="-102" y="-195" width="102" height="150" rx="22" fill="#D4A36A" />
          <rect x="0" y="-195" width="102" height="150" rx="22" fill="#BC8B54" />
          {/* Dudukan kursi */}
          <rect x="-112" y="-32" width="224" height="32" rx="14" fill="#C4925A" />
          <line x1="-82" y1="-168" x2="-82" y2="-72" stroke="#FAF7F0" strokeWidth="8" strokeLinecap="round" opacity="0.52" />
        </g>
      </svg>
    </SceneStage>
  );
};

/* ============================================================================
   ADEGAN 07 (00:16.9 - 00:20.4) : "...tanpa layar, tanpa musik, tanpa obrolan."
   Visual: 3 Kartu Bento Flat 2.0 Muncul Berurutan Tepat Pada Setiap Kata
============================================================================ */
export const Scene07NoDistractions: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();

  const card1 = calmInterpolate(frame, [4, 18], [0, 1]);
  const card2 = calmInterpolate(frame, [34, 48], [0, 1]);
  const card3 = calmInterpolate(frame, [66, 80], [0, 1]);

  const items = [
    { title: "TANPA LAYAR", sub: "Tidak ada HP atau notifikasi", p: card1, y: 420, icon: "phone" },
    { title: "TANPA MUSIK", sub: "Tidak ada lagu atau audio", p: card2, y: 695, icon: "music" },
    { title: "TANPA OBROLAN", sub: "Hanya suara pikiran sendiri", p: card3, y: 970, icon: "chat" },
  ];

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="whip-up"
      camera="pan-left"
      backgroundColor={palette.background}
      caption="Tanpa layar, tanpa musik, TANPA OBROLAN."
      highlightWord="TANPA OBROLAN"
      accentColor={palette.accent}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "pop", atFrame: 6, volume: 0.48 },
        { sound: "pop", atFrame: 36, volume: 0.48 },
        { sound: "pop", atFrame: 68, volume: 0.48 },
      ]}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        {/* Aksen lingkaran lembut di latar */}
        <circle cx="540" cy="805" r="460" fill="#FAF7F0" opacity="0.58" />

        {items.map((item, idx) => {
          const slideX = (1 - item.p) * (idx % 2 === 0 ? -90 : 90);
          return (
            <g
              key={item.title}
              transform={`translate(${slideX}, ${item.y})`}
              opacity={item.p}
            >
              {/* Contact shadow kartu */}
              <rect x="118" y="16" width="844" height="218" rx="36" fill="#1E2D24" opacity="0.12" />
              {/* Badan kartu krem */}
              <rect x="110" y="0" width="844" height="218" rx="36" fill="#FAF7F0" />
              {/* Aksen kiri kartu */}
              <rect x="110" y="0" width="22" height="218" rx="11" fill={palette.accent} />

              {/* Kotak Ikon Flat 2.0 di Kiri */}
              <g transform="translate(242, 109)">
                <circle cx="0" cy="0" r="74" fill={palette.surface} />
                {item.icon === "phone" && (
                  <g>
                    <rect x="-26" y="-44" width="52" height="88" rx="10" fill={palette.primary} />
                    <rect x="-18" y="-32" width="36" height="60" rx="4" fill="#FAF7F0" />
                  </g>
                )}
                {item.icon === "music" && (
                  <g>
                    <path d="M -38 8 A 38 38 0 0 1 38 8" fill="none" stroke={palette.primary} strokeWidth="12" strokeLinecap="round" />
                    <rect x="-46" y="4" width="20" height="36" rx="8" fill={palette.primary} />
                    <rect x="26" y="4" width="20" height="36" rx="8" fill="#2A422F" />
                  </g>
                )}
                {item.icon === "chat" && (
                  <g>
                    <rect x="-42" y="-32" width="84" height="56" rx="18" fill={palette.primary} />
                    <polygon points="-22,20 -34,42 -4,22" fill={palette.primary} />
                    <circle cx="-18" cy="-4" r="6" fill="#FAF7F0" />
                    <circle cx="0" cy="-4" r="6" fill="#FAF7F0" />
                    <circle cx="18" cy="-4" r="6" fill="#FAF7F0" />
                  </g>
                )}
                {/* Coretan larangan merah diagonal */}
                <circle cx="0" cy="0" r="62" fill="none" stroke={palette.accent} strokeWidth="11" />
                <line x1="-44" y1="-44" x2="44" y2="44" stroke={palette.accent} strokeWidth="12" strokeLinecap="round" />
              </g>

              {/* Teks Kartu */}
              <text x="355" y="98" fill={palette.textPrimary} fontSize="48" fontWeight="900">
                {item.title}
              </text>
              <text x="355" y="148" fill={palette.textSecondary} fontSize="29" fontWeight="600">
                {item.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </SceneStage>
  );
};

/* ============================================================================
   ADEGAN 08 (00:20.4 - 00:26.5) : "Tapi di depan meja mereka ditaruh satu tombol..."
   Visual: Lampu Sorot Menyala Dramatis Menyoroti Satu Tombol Setrum di Ruang Gelap
============================================================================ */
export const Scene08SpotlightButton: React.FC<BatchSceneProps> = ({
  palette,
  durationInFrames,
  enableSfx,
}) => {
  const frame = useCurrentFrame();
  // Lampu sorot menyala tiba-tiba di frame 14
  const spotOn = calmInterpolate(frame, [12, 18], [0, 1]);
  const pulse = 1 + Math.sin(frame * 0.14) * 0.08;
  const questionOp = calmInterpolate(frame, [95, 118], [0, 1]);

  return (
    <SceneStage
      durationInFrames={durationInFrames}
      transition="curtain-wipe"
      camera="push-in"
      backgroundColor="#1A261F"
      darkMood
      caption={
        frame < 102
          ? "Di depan meja ditaruh SATU TOMBOL setrum..."
          : "Dan tebak... APA YANG TERJADI?"
      }
      highlightWord={frame < 102 ? "SATU TOMBOL" : "APA YANG TERJADI?"}
      accentColor={palette.accent}
      enableSfx={enableSfx}
      sfxCues={[
        { sound: "whoosh", atFrame: 0, volume: 0.32 },
        { sound: "click", atFrame: 13, volume: 0.52 },
        { sound: "impact", atFrame: 102, volume: 0.44 },
      ]}
    >
      <svg viewBox="0 0 1080 1920" width="1080" height="1920">
        <defs>
          <clipPath id="b1s8-dome-clip">
            <path d="M 435 942 A 105 86 0 0 1 645 942 Z" />
          </clipPath>
        </defs>

        {/* Kerucut Lampu Sorot Gantung dari Atas */}
        <g opacity={spotOn}>
          <polygon points="480,300 600,300 960,1260 120,1260" fill="#F4CA64" opacity="0.11" />
          <polygon points="502,300 578,300 820,1260 260,1260" fill="#FAF7F0" opacity="0.09" />
        </g>

        {/* Kap Lampu Gantung Flat 2.0 */}
        <rect x="534" y="0" width="12" height="235" fill="#465C4E" />
        <path d="M 465 305 L 510 230 L 570 230 L 615 305 Z" fill="#3B4F43" />
        <path d="M 540 230 L 570 230 L 615 305 L 540 305 Z" fill="#233229" />
        <ellipse cx="540" cy="305" rx="75" ry="14" fill="#F4CA64" opacity={0.25 + spotOn * 0.75} />

        {/* Meja Gelap Minimalis */}
        <rect x="0" y="1095" width="1080" height="825" fill="#233229" />
        <rect x="0" y="1095" width="1080" height="12" fill="#3B4F43" />
        {/* Genangan cahaya di permukaan meja */}
        <ellipse cx="540" cy="1125" rx="340" ry="52" fill="#F4CA64" opacity={spotOn * 0.16} />

        {/* Kabel menjulur ke kanan meja */}
        <path
          d="M 685 1042 C 790 1042 820 1135 940 1125 C 1010 1120 1040 1150 1100 1140"
          fill="none"
          stroke="#121B16"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Denyut energi tombol merah */}
        <circle
          cx="540"
          cy="910"
          r={135 * pulse}
          fill="none"
          stroke={palette.accent}
          strokeWidth="6"
          opacity={spotOn * 0.45}
        />

        {/* Tombol Setrum Tunggal di Tengah Sorotan */}
        <g>
          <ellipse cx="540" cy="1118" rx="195" ry="26" fill="#0D1410" opacity="0.65" />
          <g clipPath="url(#b1s8-dome-clip)">
            <path d="M 435 942 A 105 86 0 0 1 645 942 Z" fill={palette.accent} />
            <rect x="540" y="840" width="120" height="115" fill="#B0482E" />
          </g>
          <path
            d="M 468 902 A 72 58 0 0 1 516 870"
            fill="none"
            stroke="#FAF7F0"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.78"
          />

          {/* Kotak mesin half-split */}
          <rect x="372" y="942" width="168" height="164" rx="20" fill="#526B5B" />
          <rect x="540" y="942" width="168" height="164" rx="20" fill="#364A3D" />
          <rect x="358" y="932" width="364" height="28" rx="14" fill="#6F8A78" />
          <rect x="540" y="932" width="182" height="28" rx="14" fill="#526B5B" />
          {/* Ikon petir kecil di kotak */}
          <polygon points="546,988 522,1028 542,1028 534,1062 566,1018 544,1018" fill="#F4CA64" />
        </g>

        {/* Tanda Tanya Ketegangan Muncul di Akhir Adegan */}
        <g opacity={questionOp} transform="translate(540, 625)">
          <text x="-175" y="0" fill="#F4CA64" fontSize="92" fontWeight="900" opacity="0.45">?</text>
          <text x="125" y="-30" fill="#F4CA64" fontSize="112" fontWeight="900" opacity="0.6">?</text>
        </g>
      </svg>
    </SceneStage>
  );
};