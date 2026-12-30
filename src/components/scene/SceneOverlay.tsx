import { motion } from 'framer-motion'
import { weddingConfig } from '../../wedding.config'
import { formatDateParts } from '../../lib/utils'

/**
 * Lapisan teks di atas scene London pada panel kiri (desktop).
 * Nama hanya muncul setelah undangan dibuka agar tidak dobel dengan cover.
 */
export function SceneOverlay({ opened }: { opened: boolean }) {
  const { brand, couple, wedding } = weddingConfig
  const { day, month, year } = formatDateParts(wedding.dateISO)

  return (
    <div className="scene-overlay" aria-hidden="true">
      <div className="scene-overlay__top">
        <p className="scene-overlay__brand">
          {brand.name} · {brand.city}
        </p>
      </div>

      <span className="scene-overlay__aside">{brand.monogram} · {brand.country}</span>

      <motion.div
        className="scene-overlay__bottom"
        initial={false}
        animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 1.1, delay: opened ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="scene-overlay__meta">
          {day} · {month} · {year}
        </p>
        <p className="scene-overlay__names">
          <span>{couple.groom.nickname}</span>
          <span className="amp">&amp;</span>
          <span>{couple.bride.nickname}</span>
        </p>
        <p
          className="font-body text-[0.62rem] font-medium uppercase tracking-[0.36em] text-[rgba(245,240,230,0.78)]"
          style={{ textShadow: '0 1px 10px rgba(4,9,16,0.7)' }}
        >
          {brand.city}, {brand.country}
        </p>
      </motion.div>
    </div>
  )
}
