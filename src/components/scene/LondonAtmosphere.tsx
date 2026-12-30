import { useId, type CSSProperties } from 'react'

/** Bentuk awan lembut dengan dasar rata. */
export const CLOUD_PATH =
  'M 10 62 C -6 58 -10 40 6 32 C 8 16 28 6 46 12 C 56 -4 84 -10 102 4 C 118 -8 148 -2 156 16 C 178 10 200 22 200 40 C 216 44 214 60 200 62 Z'

export interface CloudSpec {
  x: number
  y: number
  scale: number
  variant: 'a' | 'b' | 'c'
  opacity?: number
}

/** Sekumpulan awan yang bergerak perlahan. Warna diatur lewat CSS var `--cloud-fill`. */
export function CloudLayer({ clouds }: { clouds: CloudSpec[] }) {
  return (
    <g className="cloud-layer">
      {clouds.map((cloud, i) => (
        <g key={i} transform={`translate(${cloud.x} ${cloud.y}) scale(${cloud.scale})`}>
          <g className={`cloud-drift cloud-drift--${cloud.variant}`}>
            <path
              d={CLOUD_PATH}
              className="cloud-shape"
              opacity={cloud.opacity ?? 1}
              style={{ animationDelay: `${-i * 7}s` } as CSSProperties}
            />
          </g>
        </g>
      ))}
    </g>
  )
}

/** Burung-burung kecil yang melintasi langit. */
export function FlyingBirds({ className }: { className?: string }) {
  return (
    <g className={className} aria-hidden="true">
      {[
        { cls: 'bird-flight--1', y: 236, s: 0.72 },
        { cls: 'bird-flight--2', y: 292, s: 0.55 },
        { cls: 'bird-flight--3', y: 264, s: 0.62 },
      ].map((bird) => (
        <g key={bird.cls} className={`bird-flight ${bird.cls}`}>
          <g transform={`translate(0 ${bird.y}) scale(${bird.s})`}>
            <g className="bird-bob">
              <path
                className="bird-wings"
                d="M 0 0 Q 9 -9 18 0 Q 27 -9 36 0"
                fill="none"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>
      ))}
    </g>
  )
}

function seededRandom(seed: number) {
  let value = seed
  return () => {
    value |= 0
    value = (value + 0x6d2b79f5) | 0
    let t = Math.imul(value ^ (value >>> 15), 1 | value)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Bintang-bintang untuk langit malam. */
export function StarField({ count = 34, seed = 7 }: { count?: number; seed?: number }) {
  const random = seededRandom(seed)
  const stars = Array.from({ length: count }, (_, i) => ({
    id: i,
    cx: 24 + random() * 952,
    cy: 20 + random() * 470,
    r: 0.6 + random() * 1.15,
    delay: -random() * 6,
    duration: 2.8 + random() * 3.4,
  }))

  return (
    <g className="star-field">
      {stars.map((star) => (
        <circle
          key={star.id}
          className="star"
          cx={star.cx}
          cy={star.cy}
          r={star.r}
          style={{ animationDelay: `${star.delay}s`, animationDuration: `${star.duration}s` }}
        />
      ))}
    </g>
  )
}

/** Bokeh cahaya hangat untuk suasana malam. */
export function BokehField({
  count = 14,
  seed = 21,
  className,
}: {
  count?: number
  seed?: number
  className?: string
}) {
  const id = useId().replace(/:/g, '')
  const random = seededRandom(seed)
  const dots = Array.from({ length: count }, (_, i) => ({
    id: i,
    cx: random() * 100,
    cy: 30 + random() * 65,
    r: 0.9 + random() * 2.4,
    o: 0.18 + random() * 0.4,
    delay: -random() * 8,
    duration: 6 + random() * 7,
  }))

  return (
    <g className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`bokeh-${id}`}>
          <stop offset="0%" stopColor="#ffe1a6" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#f6c883" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f6c883" stopOpacity="0" />
        </radialGradient>
      </defs>
      {dots.map((dot) => (
        <circle
          key={dot.id}
          className="bokeh-dot"
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={`url(#bokeh-${id})`}
          opacity={dot.o}
          style={{ animationDelay: `${dot.delay}s`, animationDuration: `${dot.duration}s` }}
        />
      ))}
    </g>
  )
}
