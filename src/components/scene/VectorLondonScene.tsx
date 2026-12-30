import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { SceneStage } from '../../wedding.config'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { cn } from '../../lib/utils'
import { TowerBridgeScene } from './TowerBridgeScene'
import { VintageStreetScene } from './VintageStreetScene'
import { WestminsterScene, type WestminsterMood } from './WestminsterScene'

type SceneKind = 'westminster' | 'bridge' | 'street'

function sceneForStage(stage: SceneStage): { kind: SceneKind; mood: WestminsterMood } {
  switch (stage) {
    case 'golden':
      return { kind: 'bridge', mood: 'warm' }
    case 'street':
      return { kind: 'street', mood: 'warm' }
    case 'night':
      return { kind: 'westminster', mood: 'night' }
    case 'warm':
      return { kind: 'westminster', mood: 'warm' }
    default:
      return { kind: 'westminster', mood: 'dawn' }
  }
}

/**
 * Panel visual London yang hidup. Pergantian suasana (dawn → warm → street →
 * golden → night) dilakukan lewat crossfade antar scene; pergantian mood di
 * Westminster dianimasikan lewat transisi CSS variable.
 */
export function VectorLondonScene({
  stage,
  compact = false,
  className,
  interactive = true,
}: {
  stage: SceneStage
  /** Viewbox sempit untuk layar kecil (fokus ke Big Ben). */
  compact?: boolean
  className?: string
  /** Aktifkan parallax pointer halus (desktop, fine pointer). */
  interactive?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const { kind, mood } = sceneForStage(stage)

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !interactive) return
    if (typeof window.matchMedia !== 'function') return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    el.classList.add('parallax-on')
    let frame = 0
    const onMove = (event: PointerEvent) => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const rect = el.getBoundingClientRect()
        if (!rect.width || !rect.height) return
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        el.style.setProperty('--px', x.toFixed(3))
        el.style.setProperty('--py', y.toFixed(3))
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) window.cancelAnimationFrame(frame)
      el.classList.remove('parallax-on')
    }
  }, [reduced, interactive])

  return (
    <div ref={ref} className={cn('scene-layer', className)} aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={kind}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 1.15, ease: 'easeInOut' }}
        >
          {kind === 'westminster' && <WestminsterScene mood={mood} compact={compact} />}
          {kind === 'bridge' && <TowerBridgeScene />}
          {kind === 'street' && <VintageStreetScene />}
        </motion.div>
      </AnimatePresence>
      <div className="scene-vignette" />
    </div>
  )
}
