import { cn } from '../../lib/utils'

/* ─────────────────────────────────────────────────────────────────────────────
   LONDON EYE — struktur statis + roda berputar sangat lambat.
   Warna diatur lewat CSS var: --eye-color, --eye-capsule, --eye-hub
   ───────────────────────────────────────────────────────────────────────────── */
export function LondonEye({
  cx,
  cy,
  r,
  spokes = 16,
  capsuleCount = 16,
}: {
  cx: number
  cy: number
  r: number
  spokes?: number
  capsuleCount?: number
}) {
  const spokeLines = Array.from({ length: spokes }, (_, i) => {
    const angle = (i / spokes) * Math.PI * 2
    return {
      x1: cx + Math.cos(angle) * r * 0.09,
      y1: cy + Math.sin(angle) * r * 0.09,
      x2: cx + Math.cos(angle) * r * 0.94,
      y2: cy + Math.sin(angle) * r * 0.94,
    }
  })

  const rimDots = Array.from({ length: spokes }, (_, i) => {
    const angle = ((i + 0.5) / spokes) * Math.PI * 2
    return {
      cx: cx + Math.cos(angle) * r * 0.975,
      cy: cy + Math.sin(angle) * r * 0.975,
    }
  })

  const capsules = Array.from({ length: capsuleCount }, (_, i) => {
    const angle = (i / capsuleCount) * Math.PI * 2 - Math.PI / 2
    return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r }
  })

  const baseY = cy + r * 1.62

  return (
    <g className="london-eye">
      {/* kaki penyangga */}
      <g className="eye-leg" fill="none" strokeLinecap="round">
        <path d={`M ${cx - r * 0.05} ${cy} L ${cx - r * 0.46} ${baseY}`} strokeWidth="6" />
        <path d={`M ${cx + r * 0.05} ${cy} L ${cx + r * 0.46} ${baseY}`} strokeWidth="6" />
        <path
          d={`M ${cx - r * 0.3} ${cy + r * 0.98} L ${cx + r * 0.3} ${cy + r * 0.98}`}
          strokeWidth="3.2"
        />
      </g>

      {/* roda berputar */}
      <g className="eye-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle className="eye-rim" cx={cx} cy={cy} r={r} fill="none" strokeWidth="3.4" />
        <circle
          className="eye-rim"
          cx={cx}
          cy={cy}
          r={r * 0.9}
          fill="none"
          strokeWidth="1"
          opacity="0.4"
        />
        {spokeLines.map((line, i) => (
          <line
            key={i}
            className="eye-spoke"
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            strokeWidth="1.15"
            opacity="0.8"
          />
        ))}
        {rimDots.map((dot, i) => (
          <circle key={i} className="eye-rim-dot" cx={dot.cx} cy={dot.cy} r={r * 0.018} />
        ))}
      </g>

      {/* kapsul tetap tegak seperti aslinya */}
      {capsules.map((capsule, i) => (
        <ellipse
          key={i}
          className="eye-capsule"
          cx={capsule.x}
          cy={capsule.y}
          rx={r * 0.056}
          ry={r * 0.04}
        />
      ))}

      <circle className="eye-hub" cx={cx} cy={cy} r={r * 0.075} />
      <circle className="eye-hub-inner" cx={cx} cy={cy} r={r * 0.032} />
    </g>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   FAR SKYLINE — siluet kota modern di kejauhan (untuk scene Westminster)
   Warna lewat CSS var: --far-color
   ───────────────────────────────────────────────────────────────────────────── */
export function LondonFarSkyline() {
  return (
    <g className="far-skyline">
      {/* St Paul's Cathedral */}
      <g>
        <rect x="520" y="742" width="52" height="58" />
        <path d="M 524 742 C 524 716 536 700 546 696 C 556 700 568 716 568 742 Z" />
        <rect x="542" y="684" width="8" height="14" />
        <path d="M 546 676 L 549 686 L 543 686 Z" />
        <rect x="516" y="752" width="10" height="48" />
        <rect x="566" y="752" width="10" height="48" />
      </g>
      {/* The Shard */}
      <path d="M 588 800 L 596 546 L 604 800 Z" />
      <path d="M 596 546 L 599 700 L 593 700 Z" opacity="0.45" />
      {/* Walkie-Talkie */}
      <path d="M 616 800 L 610 660 Q 624 644 638 660 L 632 800 Z" />
      {/* Cheesegrater */}
      <path d="M 646 800 L 648 612 L 670 800 Z" />
      {/* Tower 42 */}
      <rect x="676" y="676" width="18" height="124" />
      <rect x="682" y="662" width="6" height="14" />
      {/* blok kecil lain */}
      <rect x="500" y="770" width="18" height="30" />
      <rect x="700" y="730" width="22" height="70" />
      <rect x="724" y="752" width="26" height="48" />
      <rect x="40" y="742" width="26" height="58" />
      <rect x="18" y="766" width="20" height="34" />
    </g>
  )
}

/* ─────────────────────────────────────────────────────────────────────────────
   SKYLINE DIVIDER — strip dekoratif untuk section kertas / mobile
   ───────────────────────────────────────────────────────────────────────────── */
export function SkylineDivider({ className }: { className?: string }) {
  const cut = 'var(--skyline-cut, #f5f0e6)'
  return (
    <svg
      viewBox="0 0 720 104"
      className={cn('h-auto w-full', className)}
      fill="currentColor"
      aria-hidden="true"
    >
      {/* baseline */}
      <rect x="0" y="98" width="720" height="1.4" />

      {/* rumah kecil kiri */}
      <path d="M 2 98 V 80 l 12 -9 l 12 9 V 98 Z" />
      <path d="M 28 98 V 74 h 16 v 24 Z" />
      <path d="M 30 74 l 6 -7 l 6 7 Z" />
      <rect x="47" y="82" width="16" height="16" />

      {/* Parliament + Big Ben */}
      <rect x="66" y="80" width="86" height="18" />
      <path d="M 66 80 l 5 -7 l 5 7 l 5 -7 l 5 7 l 5 -7 l 5 7 l 5 -7 l 5 7 l 5 -7 l 5 7 l 5 -7 l 5 7 l 5 -7 l 5 7 l 5 -7 l 5 7 l 5 -6 l 5 6 Z" />
      <rect x="86" y="34" width="20" height="64" />
      <rect x="82" y="50" width="28" height="22" />
      {/* atap menara */}
      <path d="M 96 10 L 104 50 H 88 Z" />
      <path d="M 96 2 L 98 12 H 94 Z" />
      <rect x="80" y="34" width="5" height="12" />
      <rect x="107" y="34" width="5" height="12" />
      <circle cx="96" cy="61" r="5.4" fill={cut} />
      <circle cx="96" cy="61" r="4.2" />
      <path d="M 96 58.4 V 61 h 2.2" stroke={cut} strokeWidth="1" fill="none" strokeLinecap="round" />
      <rect x="92" y="76" width="3" height="22" fill={cut} opacity="0.35" />
      <rect x="99" y="76" width="3" height="22" fill={cut} opacity="0.35" />

      {/* jembatan kecil / townhouse */}
      <rect x="156" y="74" width="24" height="24" />
      <path d="M 160 74 l 8 -9 l 8 9 Z" />
      <rect x="184" y="62" width="5" height="12" />
      <rect x="186" y="66" width="20" height="32" />

      {/* London Eye */}
      <g fill="none" stroke="currentColor" strokeWidth="2.4">
        <circle cx="232" cy="56" r="27" />
        <circle cx="232" cy="56" r="22" strokeWidth="1" opacity="0.6" />
        <path d="M 222 56 L 210 98 M 242 56 L 254 98" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 232 29 V 83 M 205 56 H 259 M 213 37 L 251 75 M 251 37 L 213 75" strokeWidth="0.9" opacity="0.7" />
      </g>
      <g fill="currentColor">
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2
          return <circle key={i} cx={232 + Math.cos(a) * 27} cy={56 + Math.sin(a) * 27} r="2.5" />
        })}
        <circle cx="232" cy="56" r="3" />
      </g>

      {/* St Paul's */}
      <rect x="282" y="80" width="46" height="18" />
      <path d="M 285 80 C 285 64 296 52 305 48 C 314 52 325 64 325 80 Z" />
      <rect x="302" y="38" width="6" height="11" />
      <path d="M 305 30 L 307.5 39 H 302.5 Z" />
      <rect x="276" y="74" width="7" height="24" />
      <rect x="327" y="74" width="7" height="24" />

      {/* The Shard + modern cluster */}
      <path d="M 344 98 L 352 12 L 360 98 Z" />
      <path d="M 368 98 L 365 52 Q 374 44 383 52 L 380 98 Z" />
      <path d="M 390 98 L 392 42 L 406 98 Z" />
      <rect x="412" y="64" width="14" height="34" />
      <rect x="430" y="78" width="18" height="20" />

      {/* Tower Bridge */}
      <g>
        <rect x="468" y="88" width="132" height="4" />
        <rect x="494" y="44" width="16" height="52" />
        <rect x="558" y="44" width="16" height="52" />
        <path d="M 502 44 L 507 28 L 512 44 Z" />
        <path d="M 566 44 L 571 28 L 576 44 Z" />
        <rect x="490" y="42" width="24" height="3" />
        <rect x="554" y="42" width="24" height="3" />
        <rect x="510" y="52" width="48" height="4" />
        <rect x="510" y="60" width="48" height="3" />
        <path d="M 510 54 l 6 6 M 516 54 l -6 6 M 528 54 l 6 6 M 534 54 l -6 6 M 546 54 l 6 6 M 552 54 l -6 6" stroke={cut} strokeWidth="0.9" opacity="0.5" />
        <path d="M 494 52 C 482 58 474 70 466 90 M 574 52 C 586 58 594 70 602 90" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <rect x="490" y="88" width="24" height="10" />
        <rect x="554" y="88" width="24" height="10" />
        <circle cx="502" cy="59" r="2.4" fill={cut} />
        <circle cx="566" cy="59" r="2.4" fill={cut} />
      </g>

      {/* townhouses kanan */}
      <path d="M 616 98 V 70 h 26 v 28 Z" />
      <path d="M 616 70 l 13 -11 l 13 11 Z" />
      <rect x="646" y="62" width="26" height="36" />
      <path d="M 646 62 h 26 v -4 h -26 Z" />
      <rect x="654" y="50" width="4" height="9" />
      <path d="M 678 98 V 76 h 22 v 22 Z" />
      <path d="M 678 76 l 11 -9 l 11 9 Z" />
      {/* pepohonan */}
      <path d="M 705 98 V 86 M 705 88 C 698 84 698 76 705 72 C 712 76 712 84 705 88 Z M 706 92 C 714 90 716 82 712 78 C 706 80 704 86 706 92 Z" stroke="currentColor" strokeWidth="2" />

      {/* jendela-jendela kecil (cut-out) */}
      <g fill={cut} opacity="0.72">
        <rect x="72" y="86" width="3" height="6" />
        <rect x="80" y="86" width="3" height="6" />
        <rect x="104" y="86" width="3" height="6" />
        <rect x="112" y="86" width="3" height="6" />
        <rect x="120" y="86" width="3" height="6" />
        <rect x="128" y="86" width="3" height="6" />
        <rect x="136" y="86" width="3" height="6" />
        <rect x="144" y="86" width="3" height="6" />
        <rect x="162" y="80" width="4" height="6" />
        <rect x="170" y="80" width="4" height="6" />
        <rect x="162" y="90" width="4" height="6" />
        <rect x="170" y="90" width="4" height="6" />
        <rect x="652" y="68" width="4" height="7" />
        <rect x="662" y="68" width="4" height="7" />
        <rect x="652" y="80" width="4" height="7" />
        <rect x="662" y="80" width="4" height="7" />
        <rect x="684" y="82" width="4" height="6" />
        <rect x="692" y="82" width="4" height="6" />
        <rect x="394" y="56" width="2" height="30" opacity="0.4" />
        <rect x="636" y="74" width="42" height="2" opacity="0.4" />
      </g>
    </svg>
  )
}
