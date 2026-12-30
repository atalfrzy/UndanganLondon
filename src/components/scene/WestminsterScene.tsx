import type { CSSProperties } from 'react'
import { AnimatedLondonBus } from './AnimatedLondonBus'
import { CloudLayer, FlyingBirds, StarField } from './LondonAtmosphere'
import { LondonEye, LondonFarSkyline } from './LondonSkyline'
import { VictorianLamp } from './VictorianLamp'

export type WestminsterMood = 'dawn' | 'warm' | 'night'

/* ── data statis (dihitung sekali) ───────────────────────────────────────── */
const PARLIAMENT_WINDOWS: Array<[number, number]> = []
for (const x of [122, 139, 156, 173, 221, 238, 255, 272, 289]) {
  for (const y of [708, 744]) PARLIAMENT_WINDOWS.push([x, y])
}
const RIGHT_WING_WINDOWS: Array<[number, number]> = []
for (const x of [399, 415, 431, 447, 463, 479, 495, 511]) RIGHT_WING_WINDOWS.push([x, 748])
const VICTORIA_WINDOWS: Array<[number, number]> = []
for (const x of [62, 88]) {
  for (const y of [604, 640, 676, 712, 748]) VICTORIA_WINDOWS.push([x, y])
}
const BIG_BEN_WINDOWS: Array<[number, number]> = []
for (const x of [337, 361]) {
  for (const y of [412, 468, 524, 580, 636, 692]) BIG_BEN_WINDOWS.push([x, y])
}
const ROOF_PINNACLES = Array.from({ length: 13 }, (_, i) => 114 + i * 16)
const RIGHT_PINNACLES = Array.from({ length: 9 }, (_, i) => 394 + i * 15.5)

const BRIDGE_PIERS = [50, 220, 390, 560, 730, 900]
const BRIDGE_LAMPS = [118, 300, 482, 664, 846]

const BRIDGE_PATH = [
  'M -20 806 H 1020 V 884 H -20 Z',
  'M -20 884 V 860 Q 6 806 34 860 V 884 Z',
  'M 66 884 V 860 Q 137 800 206 860 V 884 Z',
  'M 234 884 V 860 Q 305 800 374 860 V 884 Z',
  'M 406 884 V 860 Q 477 800 546 860 V 884 Z',
  'M 574 884 V 860 Q 645 800 714 860 V 884 Z',
  'M 744 884 V 860 Q 815 800 884 860 V 884 Z',
  'M 916 884 V 860 Q 958 806 1020 860 V 884 Z',
].join(' ')

const CLOCK_TICKS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2
  return {
    x1: 350 + Math.sin(angle) * 17.5,
    y1: 332 - Math.cos(angle) * 17.5,
    x2: 350 + Math.sin(angle) * 21,
    y2: 332 - Math.cos(angle) * 21,
    major: i % 3 === 0,
  }
})

const SHIMMERS = [
  { x: 60, y: 896, w: 120, d: 0 },
  { x: 250, y: 924, w: 90, d: 1.4 },
  { x: 470, y: 906, w: 140, d: 2.2 },
  { x: 700, y: 940, w: 110, d: 0.8 },
  { x: 820, y: 900, w: 90, d: 2.8 },
  { x: 120, y: 988, w: 150, d: 1.9 },
  { x: 420, y: 1012, w: 100, d: 0.4 },
  { x: 660, y: 1024, w: 150, d: 2.5 },
  { x: 300, y: 1060, w: 180, d: 1.1 },
  { x: 760, y: 1068, w: 120, d: 3.1 },
  { x: 40, y: 1042, w: 100, d: 2.9 },
]
const SUN_DASHES = [64, 92, 58, 112, 76, 134, 88, 60, 40]

const CLOUDS = [
  { x: -24, y: 176, scale: 1.5, variant: 'a' as const },
  { x: 642, y: 112, scale: 1.12, variant: 'b' as const },
  { x: 426, y: 322, scale: 0.78, variant: 'c' as const },
  { x: -52, y: 468, scale: 0.86, variant: 'b' as const },
  { x: 792, y: 408, scale: 0.9, variant: 'a' as const },
]

export function WestminsterScene({
  mood,
  compact = false,
}: {
  mood: WestminsterMood
  compact?: boolean
}) {
  return (
    <svg
      className="scene-svg westminster"
      data-mood={mood}
      viewBox={compact ? '240 0 520 1100' : '0 0 1000 1100'}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Pemandangan Westminster, London: Big Ben, gedung parlemen, London Eye, dan bus merah di atas jembatan"
    >
      <defs>
        <linearGradient id="w-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="w-sky-1" />
          <stop offset="38%" className="w-sky-2" />
          <stop offset="72%" className="w-sky-3" />
          <stop offset="100%" className="w-sky-4" />
        </linearGradient>
        <radialGradient id="w-sun-glow">
          <stop offset="0%" className="w-sun-stop" stopOpacity="0.95" />
          <stop offset="36%" className="w-sun-stop" stopOpacity="0.4" />
          <stop offset="100%" className="w-sun-stop" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="w-moon-glow">
          <stop offset="0%" stopColor="#f4e6c2" stopOpacity="0.5" />
          <stop offset="45%" stopColor="#f4e6c2" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#f4e6c2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="w-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="w-river-1" />
          <stop offset="42%" className="w-river-2" />
          <stop offset="100%" className="w-river-3" />
        </linearGradient>
        <linearGradient id="w-reflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081320" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#081320" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="w-clock-glow">
          <stop offset="0%" className="w-clock-glow-stop" stopOpacity="0.75" />
          <stop offset="100%" className="w-clock-glow-stop" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="w-lamp-glow">
          <stop offset="0%" className="w-lamp-stop" stopOpacity="0.95" />
          <stop offset="34%" className="w-lamp-stop" stopOpacity="0.4" />
          <stop offset="100%" className="w-lamp-stop" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="w-fog-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" className="w-fog-stop" stopOpacity="0" />
          <stop offset="22%" className="w-fog-stop" stopOpacity="0.85" />
          <stop offset="62%" className="w-fog-stop" stopOpacity="0.6" />
          <stop offset="100%" className="w-fog-stop" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* ── LANGIT ─────────────────────────────────────────────────────────── */}
      <rect x="-30" y="-30" width="1060" height="1160" fill="url(#w-sky)" />

      <g className="w-stars">
        <StarField count={42} seed={13} />
      </g>

      {/* matahari (dawn/warm) */}
      <g className="w-sun">
        <circle cx="628" cy="610" r="280" fill="url(#w-sun-glow)" className="sun-pulse" />
        <circle cx="628" cy="610" r="42" className="w-sun-core" />
      </g>

      {/* bulan (night) */}
      <g className="w-moon">
        <circle cx="664" cy="238" r="120" fill="url(#w-moon-glow)" />
        <circle cx="664" cy="238" r="34" fill="#f4e8c8" />
        <circle cx="652" cy="228" r="6" fill="#dccfa9" opacity="0.55" />
        <circle cx="675" cy="248" r="4.4" fill="#dccfa9" opacity="0.5" />
        <circle cx="668" cy="222" r="2.8" fill="#dccfa9" opacity="0.45" />
      </g>

      {/* awan */}
      <g className="parallax w-clouds" style={{ '--depth': '6px' } as CSSProperties}>
        <g className="scene-rise">
          <CloudLayer clouds={CLOUDS} />
        </g>
      </g>

      {/* burung */}
      <g className="parallax w-birds" style={{ '--depth': '5px' } as CSSProperties}>
        <FlyingBirds />
      </g>

      {/* ── SKYLINE MODERN DI KEJAUHAN ─────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '8px' } as CSSProperties}>
        <g className="scene-rise w-far">
          <LondonFarSkyline />
        </g>
      </g>

      {/* ── LONDON EYE ─────────────────────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '10px' } as CSSProperties}>
        <g className="scene-rise w-eye">
          <LondonEye cx={805} cy={600} r={112} />
        </g>
      </g>

      {/* ── SILUET UTAMA: BIG BEN & PARLEMEN ───────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '14px' } as CSSProperties}>
        <g className="scene-rise w-main">
          {/* Parliament sayap kiri */}
          <rect x="34" y="694" width="282" height="112" />
          {ROOF_PINNACLES.map((x) => (
            <path key={`pin-${x}`} d={`M ${x} 694 L ${x + 4.5} 680 L ${x + 9} 694 Z`} />
          ))}
          {/* Victoria Tower */}
          <rect x="52" y="580" width="58" height="226" />
          <path d="M 47 580 L 81 538 L 115 580 Z" />
          <rect x="78.4" y="510" width="5.2" height="40" />
          <circle cx="81" cy="508" r="3" />
          <rect x="45" y="564" width="11" height="28" />
          <path d="M 45 564 L 50.5 550 L 56 564 Z" />
          <rect x="106" y="564" width="11" height="28" />
          <path d="M 106 564 L 111.5 550 L 117 564 Z" />
          {/* central lantern */}
          <rect x="186" y="652" width="22" height="52" />
          <path d="M 181 652 L 197 624 L 213 652 Z" />
          {/* Big Ben — Elizabeth Tower */}
          <rect x="316" y="368" width="68" height="440" />
          <rect x="310" y="366" width="80" height="7" />
          <rect x="306" y="290" width="88" height="8" />
          <rect x="307" y="298" width="86" height="70" />
          <rect x="312" y="248" width="76" height="7" />
          <rect x="316" y="214" width="68" height="36" />
          {/* roof */}
          <path d="M 350 150 C 355 170 366 190 388 216 L 312 216 C 334 190 345 170 350 150 Z" />
          {/* corner turrets */}
          <rect x="302" y="270" width="9" height="34" />
          <path d="M 300 270 L 306.5 255 L 313 270 Z" />
          <rect x="389" y="270" width="9" height="34" />
          <path d="M 387 270 L 393.5 255 L 400 270 Z" />
          {/* finial */}
          <rect x="348.6" y="136" width="2.8" height="16" />
          <circle cx="350" cy="134" r="3.2" />

          {/* Parliament sayap kanan */}
          <rect x="390" y="734" width="134" height="72" />
          {RIGHT_PINNACLES.map((x) => (
            <path key={`rpin-${x}`} d={`M ${x} 734 L ${x + 4} 721 L ${x + 8} 734 Z`} />
          ))}

          {/* detail arsitektur (lebih terang sedikit) */}
          <g className="w-detail">
            <rect x="332" y="392" width="2.2" height="392" />
            <rect x="350" y="392" width="2.2" height="392" />
            <rect x="367" y="392" width="2.2" height="392" />
            <rect x="318" y="226" width="64" height="1.6" />
            <rect x="318" y="236" width="64" height="1.6" />
            <rect x="70" y="596" width="1.8" height="200" />
            <rect x="92" y="596" width="1.8" height="200" />
            <rect x="108" y="700" width="1.6" height="100" />
            <rect x="150" y="694" width="1.6" height="112" />
            <rect x="250" y="694" width="1.6" height="112" />
            <rect x="430" y="734" width="1.6" height="72" />
            <rect x="470" y="734" width="1.6" height="72" />
            <rect x="510" y="734" width="1.6" height="72" />
          </g>

          {/* rim light */}
          <rect x="384" y="368" width="2.6" height="428" className="w-rim" />
          <rect x="394" y="298" width="2.2" height="70" className="w-rim" />
          <path d="M 350 150 C 355 170 366 190 388 216 L 381 216 C 363 194 352 172 350 150 Z" className="w-rim" />

          {/* pepohonan di dasar gedung */}
          <g className="w-trees">
            <ellipse cx="14" cy="788" rx="30" ry="38" />
            <ellipse cx="40" cy="798" rx="20" ry="24" />
            <ellipse cx="560" cy="792" rx="24" ry="28" />
            <ellipse cx="586" cy="798" rx="16" ry="18" />
            <ellipse cx="936" cy="788" rx="30" ry="36" />
            <ellipse cx="968" cy="796" rx="26" ry="28" />
            <ellipse cx="996" cy="788" rx="18" ry="34" />
          </g>

          {/* jendela-jendela yang menyala */}
          <g className="w-windows">
            {PARLIAMENT_WINDOWS.map(([x, y]) => (
              <rect key={`pw-${x}-${y}`} x={x} y={y} width="7" height="22" rx="3.5" />
            ))}
            {RIGHT_WING_WINDOWS.map(([x, y]) => (
              <rect key={`rw-${x}-${y}`} x={x} y={y} width="7" height="20" rx="3.5" />
            ))}
            {VICTORIA_WINDOWS.map(([x, y]) => (
              <rect key={`vw-${x}-${y}`} x={x} y={y} width="9" height="18" rx="4.5" />
            ))}
            {BIG_BEN_WINDOWS.map(([x, y]) => (
              <rect key={`bw-${x}-${y}`} x={x} y={y} width="5" height="26" rx="2.5" />
            ))}
          </g>

          {/* jam Big Ben */}
          <circle cx="350" cy="332" r="64" fill="url(#w-clock-glow)" className="w-clock-glow" />
          <circle cx="350" cy="332" r="28" className="w-clock-ring" />
          <circle cx="350" cy="332" r="22.5" className="w-clock-face" />
          <g className="w-clock-ticks">
            {CLOCK_TICKS.map((tick, i) => (
              <line
                key={i}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                strokeWidth={tick.major ? 1.7 : 0.9}
              />
            ))}
          </g>
          <g transform="rotate(-54 350 332)">
            <g className="clock-hand clock-hand--hour" style={{ transformOrigin: '350px 332px' }}>
              <rect x="348.6" y="320" width="2.8" height="15" rx="1.4" />
            </g>
            <g className="clock-hand clock-hand--minute" style={{ transformOrigin: '350px 332px' }}>
              <rect x="349.2" y="312" width="1.6" height="23" rx="0.8" />
            </g>
            <g className="clock-hand clock-hand--second" style={{ transformOrigin: '350px 332px' }}>
              <rect x="349.5" y="309" width="1" height="29" rx="0.5" />
            </g>
          </g>
          <circle cx="350" cy="332" r="2.8" className="w-clock-pin" />
        </g>
      </g>

      {/* ── SUNGAI THAMES ──────────────────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '6px' } as CSSProperties}>
        <g className="scene-rise">
          <rect x="-20" y="852" width="1040" height="270" fill="url(#w-river)" />
          {/* pantulan gelap gedung */}
          <rect x="318" y="866" width="64" height="180" fill="url(#w-reflect)" />
          <rect x="752" y="866" width="104" height="120" fill="url(#w-reflect)" opacity="0.7" />
          <rect x="40" y="866" width="120" height="90" fill="url(#w-reflect)" opacity="0.5" />

          {/* kilau air */}
          <g className="w-shimmers">
            {SHIMMERS.map((s, i) => (
              <line
                key={i}
                className="river-shimmer"
                x1={s.x}
                y1={s.y}
                x2={s.x + s.w}
                y2={s.y}
                style={{ animationDelay: `${s.d}s` }}
              />
            ))}
          </g>

          {/* pantulan cahaya matahari / bulan */}
          <g className="w-sun-dashes">
            {SUN_DASHES.map((width, i) => (
              <rect
                key={i}
                className="river-dash"
                x={628 - width / 2}
                y={872 + i * 21}
                width={width}
                height="3.4"
                rx="1.7"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
            ))}
          </g>

          {/* pantulan jam Big Ben */}
          <ellipse cx="350" cy="894" rx="28" ry="10" className="w-clock-reflect" />
          <ellipse cx="350" cy="926" rx="18" ry="6" className="w-clock-reflect" opacity="0.6" />
        </g>
      </g>

      {/* ── KABUT LONDON ───────────────────────────────────────────────────── */}
      <g className="w-fog">
        <rect className="fog-band fog-band--a" x="-60" y="620" width="1160" height="240" fill="url(#w-fog-grad)" />
        <rect className="fog-band fog-band--b" x="-80" y="700" width="1180" height="170" fill="url(#w-fog-grad)" />
        <rect className="fog-band fog-band--c" x="-40" y="770" width="1100" height="120" fill="url(#w-fog-grad)" />
      </g>

      {/* ── WESTMINSTER BRIDGE + BUS ───────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '17px' } as CSSProperties}>
        <g className="scene-rise w-bridge">
          <path d={BRIDGE_PATH} fillRule="evenodd" className="w-bridge-shape" />
          <rect x="-20" y="805" width="1040" height="2.6" className="w-bridge-rail" />

          {/* pier shadows / water line */}
          {BRIDGE_PIERS.map((cx) => (
            <rect key={cx} x={cx - 16} y="880" width="32" height="3" className="w-bridge-rail" opacity="0.35" />
          ))}

          {/* lampu jembatan */}
          {BRIDGE_LAMPS.map((x) => (
            <g key={x}>
              <circle cx={x} cy="776" r="26" fill="url(#w-lamp-glow)" className="w-lamp-glow" />
              <rect x={x - 1.4} y="778" width="2.8" height="29" className="w-bridge-shape" />
              <rect x={x - 4.5} y="773" width="9" height="3.4" rx="1.4" className="w-bridge-shape" />
              <path d={`M ${x - 4} 779 L ${x} 770 L ${x + 4} 779 Z`} className="w-lamp-head" />
            </g>
          ))}

          <AnimatedLondonBus x={0} y={765} scale={0.92} duration={68} delay={-14} />
        </g>
      </g>

      {/* ── FOREGROUND: EMBANKMENT & TIANG LAMPU ───────────────────────────── */}
      <g className="parallax w-foreground" style={{ '--depth': '25px' } as CSSProperties}>
        <g className="scene-rise">
          <path
            className="w-fg-fill"
            d="M -20 1100 V 1014 H 96 V 1024 H 168 V 1038 H 236 V 1050 H 286 V 1100 Z"
          />
          <path d="M -20 1014 H 96 V 1024 H 168" className="w-rim" />
          {/* railing kecil di atas tembok */}
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={4 + i * 14} y="986" width="2.4" height="30" className="w-fg-fill" />
          ))}
          <rect x="-10" y="983" width="112" height="3" className="w-fg-fill" />
          <FgLamp />
        </g>
      </g>
    </svg>
  )
}

function FgLamp() {
  return <VictorianLamp x={918} y={1092} scale={1.04} glowRadius={168} delay={0.6} />
}
