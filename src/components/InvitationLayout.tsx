import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion'
import { CalendarDays, House, Images, Mail, Pause, Play, Users } from 'lucide-react'
import { weddingConfig as config, type SectionId } from '../wedding.config'
import { getGuestName, navIdForSection, stageForSection } from '../lib/utils'
import { safeSessionGet, safeSessionSet } from '../lib/storage'
import { useIsDesktop } from '../hooks/useMediaQuery'
import { LondonScene } from './scene/LondonScene'
import { InvitationCover } from './Stationery'
import { Chapters } from './Chapters'

const guest = getGuestName()
const musicKey = 'am-music'
const icons = { home: House, couple: Users, event: CalendarDays, gallery: Images, rsvp: Mail }

function FloatingNavigation({ section }: { section: SectionId }) {
  const { scrollYProgress } = useScroll()
  return (
    <>
      <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} />
      <nav className="waypoints" aria-label="Navigasi undangan">
        {config.navigation
          .filter(
            ({ id }) =>
              (id !== 'gallery' || config.features.gallery) &&
              (id !== 'rsvp' || config.features.rsvp),
          )
          .map(({ id, target, label }) => {
            const Icon = icons[id]
            return (
              <a
                key={id}
                aria-current={navIdForSection(section) === id ? 'location' : undefined}
                href={'#' + target}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </a>
            )
          })}
      </nav>
    </>
  )
}

function MusicPlayer({ audio }: { audio: HTMLAudioElement }) {
  const [playing, setPlaying] = useState(!audio.paused)
  const [missing, setMissing] = useState(!!audio.error)
  useEffect(() => {
    function sync() {
      setPlaying(!audio.paused)
      setMissing(!!audio.error)
    }
    const events = ['play', 'pause', 'error']
    events.forEach((event) => audio.addEventListener(event, sync))
    sync()
    return () => events.forEach((event) => audio.removeEventListener(event, sync))
  }, [audio])
  function toggle() {
    if (audio.paused) {
      audio
        .play()
        .then(() => safeSessionSet(musicKey, 'on'))
        .catch(() => setPlaying(false))
    } else {
      audio.pause()
      safeSessionSet(musicKey, 'off')
    }
  }
  if (missing) return null
  return (
    <button
      aria-label={playing ? 'Jeda musik' : 'Putar musik'}
      className="sound"
      title={config.music.title}
      onClick={toggle}
    >
      {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
    </button>
  )
}

export function InvitationLayout() {
  const desktop = useIsDesktop()
  const reduced = useReducedMotion()
  const [opened, setOpened] = useState(false)
  const [section, setSection] = useState<SectionId>('hero')
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)
  const connectMusic = useCallback((element: HTMLAudioElement | null) => {
    if (element) element.volume = config.music.volume
    setAudio(element)
  }, [])
  const start = useRef<HTMLDivElement>(null)
  const hasAudio = config.music.enabled && config.features.music && config.music.src
  function open() {
    if (opened) return
    if (audio && safeSessionGet(musicKey) !== 'off') {
      audio.play().catch(() => {})
    }
    setOpened(true)
  }
  useEffect(() => {
    if (!opened) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [opened])

  function enter() {
    start.current?.focus({ preventScroll: true })
    start.current?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
  }

  return (
    <>
      <LondonScene stage={desktop ? stageForSection(section) : 'dawn'} />
      <main className="invitation paper">
        {hasAudio && <audio ref={connectMusic} preload="none" loop src={config.music.src} />}
        <AnimatePresence initial={false} mode="wait">
          {!opened ? (
            <InvitationCover key="cover" guest={guest} open={open} />
          ) : (
            <motion.div
              key="invitation"
              className="chapters"
              tabIndex={-1}
              ref={start}
              onAnimationStart={enter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.55 }}
            >
              <Chapters onSection={setSection} guest={guest} desktop={desktop} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      {opened && <FloatingNavigation section={section} />}
      {opened && audio && <MusicPlayer audio={audio} />}
    </>
  )
}
