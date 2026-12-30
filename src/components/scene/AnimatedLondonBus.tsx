import type { CSSProperties } from 'react'

const WHEEL_RADIUS = 8.2
const TRACK_LENGTH = 1360 // px perjalanan di dalam koordinat viewBox 1000

/**
 * Bus tingkat merah khas London yang berjalan perlahan melintasi scene.
 * Dirender sebagai `<g>` agar bisa ditanam di dalam SVG scene mana pun.
 */
export function AnimatedLondonBus({
  x = 0,
  y = 0,
  scale = 1,
  duration = 68,
  delay = -14,
}: {
  x?: number
  y?: number
  scale?: number
  duration?: number
  delay?: number
}) {
  // durasi putaran roda dihitung agar tidak terlihat selip terhadap laju bus
  const localDistance = TRACK_LENGTH / scale
  const revolutions = localDistance / (2 * Math.PI * WHEEL_RADIUS)
  const wheelDuration = duration / revolutions

  const style = {
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    '--wheel-duration': `${wheelDuration}s`,
  } as CSSProperties

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <g className="bus-drive" style={style}>
        {/* bayangan di jalan */}
        <ellipse cx="56" cy="52.4" rx="51" ry="3.2" fill="#000" opacity="0.22" />

        {/* badan bus */}
        <path
          d="M 13 4 H 99 Q 109 4 109 14 V 40 Q 109 45 103 45 H 11 Q 4 45 4 39 V 14 Q 4 4 13 4 Z"
          fill="#a52a35"
        />
        <path
          d="M 4 33 H 109 V 40 Q 109 45 103 45 H 11 Q 4 45 4 39 Z"
          fill="#7c1c26"
          opacity="0.55"
        />
        <path
          d="M 10 6.4 H 100"
          stroke="#f5d9a8"
          strokeWidth="1"
          opacity="0.4"
          strokeLinecap="round"
        />

        {/* strip emas pemisah dek */}
        <rect x="4" y="24" width="105" height="1.5" fill="#d9c08a" opacity="0.9" />

        {/* jendela dek atas */}
        {[9, 26, 43, 60, 77].map((wx) => (
          <rect
            key={`upper-${wx}`}
            x={wx}
            y="9.5"
            width="13.5"
            height="11.5"
            rx="1.8"
            fill="#f5e4c0"
            className="bus-window"
          />
        ))}
        <rect x="95" y="9.5" width="8" height="11.5" rx="1.5" fill="#f5e4c0" className="bus-window" />

        {/* jendela dek bawah */}
        {[9, 26].map((wx) => (
          <rect
            key={`lower-${wx}`}
            x={wx}
            y="29"
            width="13.5"
            height="9.5"
            rx="1.5"
            fill="#f5e4c0"
            className="bus-window"
          />
        ))}
        {/* pintu */}
        <rect x="44" y="28" width="12" height="15.5" rx="1.2" fill="#8f212c" stroke="#f0d7a4" strokeWidth="0.9" />
        <line x1="50" y1="28.6" x2="50" y2="43" stroke="#f0d7a4" strokeWidth="0.8" />
        {/* jendela pengemudi */}
        <rect x="60" y="29" width="13.5" height="9.5" rx="1.5" fill="#f5e4c0" className="bus-window" />
        <rect x="78" y="28.5" width="17" height="11" rx="1.6" fill="#24384c" opacity="0.85" />
        <rect x="98" y="29" width="8" height="12" rx="1.4" fill="#f5e4c0" className="bus-window" />

        {/* papan rute */}
        <rect x="36" y="1.2" width="34" height="6.6" rx="1.4" fill="#192c40" />
        <text
          x="53"
          y="6.2"
          textAnchor="middle"
          fill="#f5f0e6"
          fontSize="4.2"
          letterSpacing="0.9"
          fontFamily="Georgia, serif"
        >
          LONDON
        </text>
        <rect x="92" y="1" width="11" height="6.6" rx="1.2" fill="#f5f0e6" />
        <text
          x="97.5"
          y="5.8"
          textAnchor="middle"
          fill="#192c40"
          fontSize="4.6"
          fontWeight="700"
          fontFamily="Georgia, serif"
        >
          12
        </text>

        {/* lampu depan */}
        <circle cx="109" cy="39.5" r="2.4" fill="#ffe2a4" />
        <circle cx="109" cy="39.5" r="6.5" fill="#ffd98f" opacity="0.22" />
        <circle cx="6" cy="40" r="1.6" fill="#ffb3a6" opacity="0.85" />

        {/* lengkung roda */}
        <path d="M 16 44 A 12 12 0 0 1 40 44 Z" fill="#5f141d" />
        <path d="M 74 44 A 12 12 0 0 1 98 44 Z" fill="#5f141d" />

        {/* roda */}
        {[28, 86].map((wheelX) => (
          <g key={`wheel-${wheelX}`} transform={`translate(${wheelX} 43.6)`}>
            <g className="bus-wheel">
              <circle r={WHEEL_RADIUS} fill="#191a1f" />
              <circle r="5.4" fill="#2b2c33" />
              <circle r="3.2" fill="#d9c08a" />
              <line x1="-7.2" y1="0" x2="7.2" y2="0" stroke="#d9c08a" strokeWidth="1.1" opacity="0.85" />
              <circle r="1.1" fill="#191a1f" />
            </g>
          </g>
        ))}
      </g>
    </g>
  )
}
