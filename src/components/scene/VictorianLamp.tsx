import { useId } from 'react'

/**
 * Tiang lampu jalan bergaya Victorian dengan efek warm glow.
 * Origin (0,0) berada di dasar tiang; tinggi total ± 412 unit.
 * Warna diatur lewat CSS var: --lamp-pole, --lamp-glass, --lamp-glow-o, --lamp-glass-o.
 */
export function VictorianLamp({
  x,
  y,
  scale = 1,
  glowRadius = 150,
  delay = 0,
}: {
  x: number
  y: number
  scale?: number
  glowRadius?: number
  delay?: number
}) {
  const id = useId().replace(/:/g, '')
  const glowId = `lamp-glow-${id}`

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0%" style={{ stopColor: 'var(--lamp-glass, #ffe6b3)', stopOpacity: 0.95 }} />
          <stop offset="30%" style={{ stopColor: 'var(--lamp-glass, #ffe6b3)', stopOpacity: 0.42 }} />
          <stop offset="65%" style={{ stopColor: 'var(--lamp-glass, #ffe6b3)', stopOpacity: 0.14 }} />
          <stop offset="100%" style={{ stopColor: 'var(--lamp-glass, #ffe6b3)', stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      {/* glow hangat */}
      <circle
        className="lamp-glow"
        cx="0"
        cy="-343"
        r={glowRadius}
        fill={`url(#${glowId})`}
        style={{ animationDelay: `${delay}s` }}
      />

      {/* bayangan dasar */}
      <ellipse cx="0" cy="2" rx="26" ry="5" fill="#000" opacity="0.25" />

      {/* kaki tiang */}
      <g className="lamp-pole">
        <rect x="-17" y="-26" width="34" height="26" rx="2" />
        <rect x="-12" y="-45" width="24" height="20" rx="1.5" />
        <rect x="-9" y="-60" width="18" height="16" rx="1.5" />
        <path d="M -4 -60 L -2.6 -300 L 2.6 -300 L 4 -60 Z" />
        <rect x="-7.5" y="-158" width="15" height="11" rx="2.5" />
        <rect x="-14" y="-266" width="28" height="4.5" rx="2.2" />
        <circle cx="-14" cy="-264" r="3" />
        <circle cx="14" cy="-264" r="3" />
        <path d="M -3 -300 L -9 -318 H 9 L 3 -300 Z" />
      </g>

      {/* kaca lampu */}
      <path className="lamp-glass" d="M -11 -318 L -16 -364 H 16 L 11 -318 Z" />

      {/* rangka lentera */}
      <g className="lamp-frame" fill="none">
        <path d="M -11 -318 L -16 -364 H 16 L 11 -318 Z" strokeWidth="2.4" />
        <path d="M -6.5 -318 V -364 M 6.5 -318 V -364 M 0 -318 V -364" strokeWidth="1.3" opacity="0.8" />
        <path d="M -14 -341 H 14" strokeWidth="1.2" opacity="0.7" />
      </g>

      {/* atap lentera */}
      <g className="lamp-pole">
        <rect x="-20" y="-369" width="40" height="5" rx="2.5" />
        <path d="M -16 -369 L 0 -398 L 16 -369 Z" />
        <path d="M 0 -398 V -410" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="0" cy="-405" r="3.6" />
        <circle cx="-16" cy="-366" r="2.6" />
        <circle cx="16" cy="-366" r="2.6" />
      </g>
    </g>
  )
}
