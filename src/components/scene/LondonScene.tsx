import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { weddingConfig as config, type SceneStage } from '../../wedding.config'
import { AnimatedLondonBus } from './AnimatedLondonBus'
import { BokehField, FlyingBirds } from './LondonAtmosphere'
import { Names, Scrollwork } from '../Stationery'

function LondonSkyline() {
  return (
    <>
      <div className="horizon-clouds" />
      <div className="river-mist" />
      <div className="lamplight" />
      <svg className="city-motion" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <FlyingBirds />
        <g transform="translate(852.5 327.3) skewY(-4) scale(.91 1)">
          <circle r="13" fill="#fff5e4" />
          <path d="M-1 -14H1L1.7 -11L1 3H-1L-1.7 -11Z" fill="#402c1c" className="hour" />
          <path d="M0 -20L1 -15L.7 4H-.7L-1 -15Z" fill="#342318" className="minute" />
          <circle r="2.1" fill="#422f1c" />
        </g>
        <g className="bridge-traffic">
          <AnimatedLondonBus scale={0.86} delay={-23} duration={58} />
        </g>
        <g className="reflections" stroke="#fff8ce" strokeLinecap="round">
          {[350, 490, 680, 804, 920].map((x, i) => (
            <path
              key={x}
              transform={`translate(${x} ${835 + i * 7})`}
              d="M-13 0H7 M4 6H14 M-7 12H8 M-18 17H2 M-2 24H11"
              strokeWidth="2.6"
            />
          ))}
        </g>
      </svg>
      <img className="embankment" alt="" src={config.theme.scenes.dawn} />
    </>
  )
}

export function LondonScene({ stage }: { stage: SceneStage }) {
  const node = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const day = stage === 'dawn' || stage === 'warm'
  useEffect(() => {
    const panel = node.current!
    if (reduced) return
    let frame = 0
    function move(event: PointerEvent) {
      if (frame || event.pointerType !== 'mouse') return
      frame = requestAnimationFrame(() => {
        frame = 0
        panel.style.setProperty('--pan', `${(event.clientX / window.innerWidth - 0.5) * 6}px`)
        panel.style.setProperty('--tilt', `${(event.clientY / window.innerHeight - 0.5) * 5}px`)
      })
    }
    const observer = new IntersectionObserver(([entry]) =>
      panel.classList.toggle('paused', !entry.isIntersecting),
    )
    observer.observe(panel)
    window.addEventListener('pointermove', move)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [reduced])
  return (
    <aside className="london" aria-label={config.brand.name} ref={node}>
      <AnimatePresence initial={false}>
        <motion.div
          key={config.theme.scenes[stage]}
          className={`canvas ${day ? 'day' : ''} ${stage}`}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 1.05 }}
        >
          <div className="paint">
            <img alt="" className="wash" src={config.theme.scenes[stage]} fetchPriority="high" />
            {day && <LondonSkyline />}
            {stage === 'night' && (
              <svg viewBox="0 0 100 100" className="city-motion" preserveAspectRatio="none">
                <BokehField />
              </svg>
            )}
          </div>
          {day && (
            <div className="inscription">
              <p>{config.brand.name}</p>
              <div>
                <Names />
              </div>
              <Scrollwork />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
