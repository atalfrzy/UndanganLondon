import { useId } from 'react'
import { cn } from '../../lib/utils'

/* ── Monogram A & M ──────────────────────────────────────────────────────── */
export function MonogramMark({
  className,
  ampClassName,
}: {
  className?: string
  ampClassName?: string
}) {
  return (
    <span className={cn('font-display inline-flex items-baseline leading-none', className)}>
      A
      <span className={cn('font-script font-normal', ampClassName)}>&amp;</span>
      M
    </span>
  )
}

/* ── Ornamental divider ──────────────────────────────────────────────────── */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn('divider-ornament', className)} aria-hidden="true">
      <span className="divider-diamond divider-diamond--sm" />
      <span className="divider-diamond" />
      <span className="divider-diamond divider-diamond--sm" />
    </div>
  )
}

/* ── Corner flourish for the royal cover frame ───────────────────────────── */
export function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      aria-hidden="true"
      className={cn('h-10 w-10 text-gold', className)}
    >
      <path d="M51 1.5H15C7.5 1.5 1.5 7.5 1.5 15V51" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M42.5 7.5H18C12 7.5 7.5 12 7.5 18V42.5"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.55"
      />
      <path
        d="M14.5 25.5c4.2 0 7.5-3.2 7.5-7.4 0-2.8-2.1-4.8-4.7-4.8-2.2 0-3.9 1.6-3.9 3.6 0 1.7 1.2 2.9 2.8 2.9 1.2 0 2.1-.8 2.1-1.9"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.9"
      />
      <circle cx="25.2" cy="14.2" r="1.25" fill="currentColor" opacity="0.85" />
      <path d="M44.5 1.5l2.8 2.8-2.8 2.8-2.8-2.8z" fill="currentColor" opacity="0.8" />
    </svg>
  )
}

/* ── Vintage postage stamp ───────────────────────────────────────────────── */
export function PostageStamp({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const maskId = `stamp-mask-${id}`

  const holes: Array<{ cx: number; cy: number }> = []
  for (let x = 5; x <= 55; x += 6.25) {
    holes.push({ cx: x, cy: 2.2 }, { cx: x, cy: 69.8 })
  }
  for (let y = 8.2; y <= 63; y += 6.25) {
    holes.push({ cx: 2.2, cy: y }, { cx: 57.8, cy: y })
  }

  return (
    <svg viewBox="0 0 60 72" className={className} aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect width="60" height="72" fill="white" />
          {holes.map((h, i) => (
            <circle key={i} cx={h.cx} cy={h.cy} r="2.3" fill="black" />
          ))}
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <rect width="60" height="72" fill="#f4ead6" />
        <rect x="6" y="6" width="48" height="60" fill="none" stroke="#b89b65" strokeWidth="0.7" />
        <rect x="9.5" y="9.5" width="41" height="42" fill="#192c40" />
        {/* crown */}
        <path
          d="M19 37.5l3.2-9.4 4.4 5.2 3.4-7.6 3.4 7.6 4.4-5.2 3.2 9.4z"
          fill="#d9c08a"
          transform="translate(0 1.6)"
        />
        <rect x="20" y="39.5" width="20" height="2.6" fill="#d9c08a" />
        <circle cx="30" cy="27.5" r="1.4" fill="#d9c08a" />
        <text
          x="30"
          y="48.5"
          textAnchor="middle"
          fill="#d9c08a"
          fontSize="4.6"
          letterSpacing="1.3"
          fontFamily="Georgia, serif"
        >
          LONDON
        </text>
        <text
          x="30"
          y="62.5"
          textAnchor="middle"
          fill="#722f37"
          fontSize="7.2"
          fontStyle="italic"
          fontFamily="Georgia, serif"
        >
          1½d
        </text>
      </g>
    </svg>
  )
}

/* ── London postmark ─────────────────────────────────────────────────────── */
export function Postmark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const arcId = `postmark-arc-${id}`

  return (
    <svg viewBox="0 0 136 66" className={className} aria-hidden="true" fill="none">
      <defs>
        <path id={arcId} d="M 79 33 A 17 17 0 1 1 113 33" />
      </defs>
      {/* wavy cancellation lines */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M 2 ${21 + i * 6} c 6 -4 12 4 18 0 s 12 4 18 0 s 12 4 18 0`}
          stroke="#192c40"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.62"
        />
      ))}
      <circle cx="96" cy="33" r="27" stroke="#192c40" strokeWidth="1.6" opacity="0.7" />
      <circle cx="96" cy="33" r="22" stroke="#192c40" strokeWidth="0.9" opacity="0.6" />
      <text fill="#192c40" fontSize="7.2" letterSpacing="1.8" fontFamily="Georgia, serif" opacity="0.8">
        <textPath href={`#${arcId}`} startOffset="50%" textAnchor="middle">
          LONDON · ENGLAND
        </textPath>
      </text>
      <text
        x="96"
        y="32"
        textAnchor="middle"
        fill="#722f37"
        fontSize="10"
        fontFamily="Georgia, serif"
        fontStyle="italic"
      >
        12 Jun
      </text>
      <text
        x="96"
        y="43"
        textAnchor="middle"
        fill="#192c40"
        fontSize="7.4"
        letterSpacing="1.4"
        fontFamily="Georgia, serif"
      >
        2027
      </text>
    </svg>
  )
}

/* ── London Underground inspired roundel for the love story ──────────────── */
export function LoveLineRoundel({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 196 64" className={className} aria-hidden="true">
      <circle cx="34" cy="32" r="21" fill="#f5f0e6" stroke="#722f37" strokeWidth="6.5" />
      <rect x="6" y="22.5" width="184" height="19" fill="#192c40" />
      <text
        x="98"
        y="35.6"
        textAnchor="middle"
        fill="#f5f0e6"
        fontSize="9.2"
        fontWeight="600"
        letterSpacing="3.6"
        fontFamily="Georgia, serif"
      >
        LOVE LINE
      </text>
      <text
        x="34"
        y="35.8"
        textAnchor="middle"
        fill="#722f37"
        fontSize="12"
        fontFamily="Georgia, serif"
        fontStyle="italic"
      >
        A&amp;M
      </text>
    </svg>
  )
}

/* ── Small pointing-hand / fleuron for footer notes ──────────────────────── */
export function Flourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 14" className={className} fill="none" aria-hidden="true">
      <path d="M2 7h38" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path d="M80 7h38" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path d="M60 1.5l5 5.5-5 5.5-5-5.5z" fill="currentColor" opacity="0.85" />
      <circle cx="47" cy="7" r="1.4" fill="currentColor" opacity="0.7" />
      <circle cx="73" cy="7" r="1.4" fill="currentColor" opacity="0.7" />
    </svg>
  )
}
