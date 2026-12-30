import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { SectionId } from '../wedding.config'

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -2%' }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Chapter({
  id,
  heading,
  children,
  className = '',
}: {
  id: SectionId
  heading?: { eyebrow: string; title: string; subtitle?: string }
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} tabIndex={-1} className={'invite-section ' + className}>
      <div className="section-inner">
        {heading && (
          <Reveal className="section-head">
            <p className="eyebrow">{heading.eyebrow}</p>
            <h2 className="section-title">{heading.title}</h2>
            {heading.subtitle && <p className="section-sub">{heading.subtitle}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
