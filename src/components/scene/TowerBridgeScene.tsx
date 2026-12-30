import type { CSSProperties } from 'react'
import { AnimatedLondonBus } from './AnimatedLondonBus'
import { CloudLayer, FlyingBirds } from './LondonAtmosphere'
import { LondonFarSkyline } from './LondonSkyline'
import { VictorianLamp } from './VictorianLamp'

const TOWER_CENTERS = [390, 610]

const chainPoint = (t: number) => ({
  x: (1 - t) * (1 - t) * 356 + 2 * (1 - t) * t * 190 + t * t * 62,
  y: (1 - t) * (1 - t) * 430 + 2 * (1 - t) * t * 470 + t * t * 726,
})

const SUSPENDERS = Array.from({ length: 8 }, (_, i) => chainPoint(0.1 + i * 0.108))

const SUN_DASHES = [62, 90, 56, 108, 78, 130, 88, 62, 44, 66, 96, 52]

const CLOUDS_BACK = [
  { x: -30, y: 140, scale: 1.5, variant: 'a' as const, opacity: 0.5 },
  { x: 648, y: 74, scale: 1.12, variant: 'b' as const, opacity: 0.42 },
  { x: 284, y: 330, scale: 0.82, variant: 'c' as const, opacity: 0.5 },
  { x: -58, y: 470, scale: 0.9, variant: 'b' as const, opacity: 0.55 },
  { x: 760, y: 430, scale: 0.88, variant: 'a' as const, opacity: 0.55 },
]
const CLOUDS_LIT = [
  { x: 90, y: 604, scale: 0.95, variant: 'a' as const, opacity: 0.9 },
  { x: 700, y: 560, scale: 1.05, variant: 'c' as const, opacity: 0.9 },
  { x: 380, y: 210, scale: 0.6, variant: 'b' as const, opacity: 0.8 },
]

export function TowerBridgeScene() {
  return (
    <svg
      className="scene-svg towerbridge"
      viewBox="0 0 1000 1100"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Tower Bridge saat golden hour dengan bus merah melintasi jembatan"
    >
      <defs>
        <linearGradient id="tb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#484a78" />
          <stop offset="28%" stopColor="#8a5f86" />
          <stop offset="54%" stopColor="#cf7c68" />
          <stop offset="76%" stopColor="#efa25c" />
          <stop offset="100%" stopColor="#f9d088" />
        </linearGradient>
        <radialGradient id="tb-sun-glow">
          <stop offset="0%" stopColor="#fff0c4" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#ffd28a" stopOpacity="0.55" />
          <stop offset="62%" stopColor="#f6a868" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#f6a868" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tb-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3b26d" />
          <stop offset="24%" stopColor="#cd7e6e" />
          <stop offset="55%" stopColor="#7c4864" />
          <stop offset="100%" stopColor="#2b2244" />
        </linearGradient>
        <linearGradient id="tb-horizon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffd995" stopOpacity="0" />
          <stop offset="30%" stopColor="#ffd995" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#ffe7b0" stopOpacity="0.95" />
          <stop offset="80%" stopColor="#ffd995" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffd995" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tb-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffcf8a" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffcf8a" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id="tb-reflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1433" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1c1433" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tb-lamp-glow">
          <stop offset="0%" stopColor="#ffe1a2" stopOpacity="0.95" />
          <stop offset="36%" stopColor="#ffd087" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffd087" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tb-sun-core">
          <stop offset="0%" stopColor="#fff6da" />
          <stop offset="70%" stopColor="#ffe2a6" />
          <stop offset="100%" stopColor="#ffd28c" />
        </radialGradient>
      </defs>

      {/* langit */}
      <rect x="-30" y="-30" width="1060" height="900" fill="url(#tb-sky)" />
      <rect x="-20" y="540" width="1040" height="320" fill="url(#tb-haze)" />

      {/* matahari terbenam */}
      <circle cx="500" cy="688" r="310" fill="url(#tb-sun-glow)" className="sun-pulse" />
      <circle cx="500" cy="688" r="58" fill="url(#tb-sun-core)" />

      {/* awan */}
      <g className="parallax" style={{ '--depth': '5px' } as CSSProperties}>
        <g className="scene-rise">
          <CloudLayer clouds={CLOUDS_BACK} />
          <g className="cloud-layer cloud-layer--lit">
            <CloudLayer clouds={CLOUDS_LIT} />
          </g>
        </g>
      </g>

      {/* burung */}
      <g className="parallax" style={{ '--depth': '4px' } as CSSProperties}>
        <FlyingBirds />
      </g>

      {/* skyline jauh */}
      <g className="parallax" style={{ '--depth': '7px' } as CSSProperties}>
        <g className="scene-rise">
          <g transform="translate(-34 38)" className="tb-far">
            <LondonFarSkyline />
          </g>
        </g>
      </g>

      {/* air sungai */}
      <g className="parallax" style={{ '--depth': '6px' } as CSSProperties}>
        <g className="scene-rise">
          <rect x="-20" y="838" width="1040" height="280" fill="url(#tb-water)" />
          <rect x="-20" y="836" width="1040" height="4" fill="url(#tb-horizon)" />

          {/* pantulan menara */}
          <rect x="350" y="846" width="80" height="150" fill="url(#tb-reflect)" />
          <rect x="570" y="846" width="80" height="150" fill="url(#tb-reflect)" />

          {/* kilau air */}
          {[
            [70, 902, 120],
            [250, 934, 90],
            [720, 912, 120],
            [830, 950, 80],
            [150, 986, 140],
            [660, 1008, 140],
            [340, 1044, 150],
          ].map(([x, y, w], i) => (
            <line
              key={i}
              className="river-shimmer"
              x1={x}
              y1={y}
              x2={x + w}
              y2={y}
              style={{ animationDelay: `${i * 0.7}s` }}
            />
          ))}

          {/* pantulan matahari */}
          {SUN_DASHES.map((width, i) => (
            <rect
              key={i}
              className="river-dash"
              x={500 - width / 2}
              y={850 + i * 17.5}
              width={width}
              height="3.6"
              rx="1.8"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </g>
      </g>

      {/* kabut keemasan tipis */}
      <g className="tb-fog">
        <rect className="fog-band fog-band--a" x="-60" y="730" width="1160" height="130" fill="url(#tb-horizon)" opacity="0.35" />
      </g>

      {/* ── TOWER BRIDGE ───────────────────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '16px' } as CSSProperties}>
        <g className="scene-rise tb-bridge">
          {/* bayangan jembatan di air */}
          <rect x="-20" y="852" width="1040" height="30" fill="#1c1433" opacity="0.28" />

          {/* rantai suspensi + kabel vertikal */}
          <g fill="none" strokeLinecap="round">
            <path d="M 356 430 Q 190 470 62 726" className="tb-stroke" strokeWidth="8" />
            <path d="M 644 430 Q 810 470 938 726" className="tb-stroke" strokeWidth="8" />
            <path d="M 356 448 Q 202 488 80 730" className="tb-stroke" strokeWidth="3" opacity="0.85" />
            <path d="M 644 448 Q 798 488 920 730" className="tb-stroke" strokeWidth="3" opacity="0.85" />
            {SUSPENDERS.map((p, i) => (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={p.x} y2="752" className="tb-stroke" strokeWidth="2.4" />
                <line x1={1000 - p.x} y1={p.y} x2={1000 - p.x} y2="752" className="tb-stroke" strokeWidth="2.4" />
              </g>
            ))}
          </g>

          {/* walkway atas */}
          <rect x="420" y="352" width="160" height="3.4" className="tb-main" />
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={`post-${i}`} x={424 + i * 19} y="350" width="2.2" height="16" className="tb-main" />
          ))}
          <rect x="420" y="366" width="160" height="11" className="tb-main" />
          <rect x="420" y="393" width="160" height="10" className="tb-main" />
          <g className="tb-line-stroke" strokeWidth="1.4" opacity="0.75">
            {Array.from({ length: 10 }, (_, i) => (
              <line key={`lat-${i}`} x1={424 + i * 16} y1="377" x2={424 + i * 16} y2="393" />
            ))}
            {Array.from({ length: 10 }, (_, i) => (
              <path key={`x-${i}`} d={`M ${424 + i * 16} 377 L ${440 + i * 16} 393 M ${440 + i * 16} 377 L ${424 + i * 16} 393`} />
            ))}
          </g>

          {/* abutment kiri & kanan */}
          <rect x="-20" y="722" width="86" height="126" className="tb-main" />
          <rect x="-20" y="716" width="86" height="8" className="tb-rail" />
          <rect x="934" y="722" width="86" height="126" className="tb-main" />
          <rect x="934" y="716" width="86" height="8" className="tb-rail" />

          {/* menara */}
          {TOWER_CENTERS.map((cx) => (
            <g key={cx}>
              {/* pier di air */}
              <rect x={cx - 44} y="772" width="88" height="128" className="tb-main" />
              <path d={`M ${cx - 52} 900 L ${cx - 44} 838 H ${cx + 44} L ${cx + 52} 900 Z`} className="tb-main" />
              <rect x={cx - 46} y="884" width="92" height="4" className="tb-rail" opacity="0.55" />
              {/* badan utama */}
              <rect x={cx - 42} y="402" width="84" height="352" className="tb-main" />
              {/* stage atas */}
              <rect x={cx - 34} y="322" width="68" height="82" className="tb-main" />
              {/* turret sudut */}
              <rect x={cx - 39} y="310" width="12" height="32" className="tb-main" />
              <rect x={cx + 27} y="310" width="12" height="32" className="tb-main" />
              <path d={`M ${cx - 39} 310 L ${cx - 33} 291 L ${cx - 27} 310 Z`} className="tb-main" />
              <path d={`M ${cx + 27} 310 L ${cx + 33} 291 L ${cx + 39} 310 Z`} className="tb-main" />
              {/* atap utama */}
              <path
                d={`M ${cx} 262 C ${cx + 6} 284, ${cx + 20} 304, ${cx + 35} 322 L ${cx - 35} 322 C ${cx - 20} 304, ${cx - 6} 284, ${cx} 262 Z`}
                className="tb-main"
              />
              <rect x={cx - 1.6} y="240" width="3.2" height="24" className="tb-main" />
              <circle cx={cx} cy="238" r="3.4" className="tb-main" />

              {/* garis batu & bayangan */}
              <rect x={cx - 42} y="470" width="84" height="2.6" className="tb-rail" opacity="0.55" />
              <rect x={cx - 42} y="604" width="84" height="2.6" className="tb-rail" opacity="0.5" />
              <rect x={cx - 42} y="700" width="84" height="2.6" className="tb-rail" opacity="0.45" />
              <rect x={cx - 21} y="412" width="2.4" height="336" className="tb-deep" opacity="0.6" />
              <rect x={cx + 18} y="412" width="2.4" height="336" className="tb-deep" opacity="0.6" />

              {/* jendela menyala */}
              <g className="tb-window">
                <rect x={cx - 19} y="436" width="13" height="62" rx="6.5" />
                <rect x={cx + 6} y="436" width="13" height="62" rx="6.5" />
                <rect x={cx - 19} y="532" width="13" height="44" rx="6.5" />
                <rect x={cx + 6} y="532" width="13" height="44" rx="6.5" />
                <rect x={cx - 22} y="636" width="10" height="34" rx="5" />
                <rect x={cx + 12} y="636" width="10" height="34" rx="5" />
                <rect x={cx - 16} y="340" width="8" height="24" rx="4" />
                <rect x={cx + 8} y="340" width="8" height="24" rx="4" />
              </g>

              {/* rim light dari arah matahari */}
              <rect x={cx === 390 ? cx + 40 : cx - 43} y="402" width="3" height="350" className="tb-rim" opacity="0.6" />
              <path
                d={cx === 390 ? `M ${cx} 262 C ${cx + 6} 284, ${cx + 20} 304, ${cx + 35} 322 L ${cx + 27} 322 C ${cx + 14} 304, ${cx + 3} 284, ${cx} 268 Z` : `M ${cx} 262 C ${cx - 6} 284, ${cx - 20} 304, ${cx - 35} 322 L ${cx - 27} 322 C ${cx - 14} 304, ${cx - 3} 284, ${cx} 268 Z`}
                className="tb-rim"
                opacity="0.55"
              />
            </g>
          ))}

          {/* dek jalan */}
          <rect x="-20" y="752" width="1040" height="20" className="tb-main" />
          <rect x="-20" y="752" width="1040" height="2.6" className="tb-rail" opacity="0.65" />
          <rect x="-20" y="770" width="1040" height="3" className="tb-deep" opacity="0.7" />

          {/* lampu dek */}
          {[130, 262, 738, 870].map((x) => (
            <g key={x}>
              <circle cx={x} cy="726" r="24" fill="url(#tb-lamp-glow)" className="tb-lamp-glow" />
              <rect x={x - 1.4} y="728" width="2.8" height="25" className="tb-main" />
              <path d={`M ${x - 4.4} 731 L ${x} 721 L ${x + 4.4} 731 Z`} className="tb-window" />
            </g>
          ))}

          <AnimatedLondonBus x={0} y={704} scale={0.92} duration={72} delay={-18} />
        </g>
      </g>

      {/* ── FOREGROUND ─────────────────────────────────────────────────────── */}
      <g className="parallax tb-foreground" style={{ '--depth': '24px' } as CSSProperties}>
        <g className="scene-rise">
          <path d="M -20 1100 V 1036 H 70 V 1022 H 138 V 1100 Z" className="tb-fg" />
          <path d="M 1020 1100 V 1042 H 950 V 1100 Z" className="tb-fg" />
          <VictorianLamp x={908} y={1092} scale={1.0} glowRadius={160} delay={1.2} />
        </g>
      </g>
    </svg>
  )
}
