import { useEffect, useRef } from 'react'
import { weddingConfig as config, type SectionId } from '../wedding.config'
import {
  Hero,
  OpeningMessage,
  CoupleSection,
  CountdownTimer,
  LoveStoryTimeline,
  WeddingEvent,
  ClosingSection,
} from './Ceremony'
import { RSVPForm, WeddingWishes, WeddingGift } from './GuestBook'
import { WeddingGallery } from './WeddingGallery'

const { features, theme } = config

export function Chapters({
  onSection,
  guest,
  desktop,
}: {
  onSection: (section: SectionId) => void
  guest: string
  desktop: boolean
}) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const sections = Array.from(root.current!.querySelectorAll('section'))
    let frame = 0
    function update() {
      frame = 0
      const marker = window.innerHeight * 0.4
      const active = sections.find((section) => section.getBoundingClientRect().bottom > marker)
      if (active) onSection(active.id as SectionId)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    const visibility = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle('paused', !entry.isIntersecting)
    })
    sections.forEach((section) => visibility.observe(section))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      visibility.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [onSection])
  return (
    <div ref={root}>
      <Hero />
      <OpeningMessage />
      <CoupleSection />
      {features.countdown && <CountdownTimer />}
      {features.loveStory && (
        <>
          {!desktop && (
            <img
              className="chapter-art"
              src={theme.scenes.street}
              alt="Jalan di Notting Hill"
              loading="lazy"
            />
          )}
          <LoveStoryTimeline />
        </>
      )}
      {!desktop && (
        <img
          className="chapter-art"
          src={theme.scenes.golden}
          alt="Tower Bridge saat senja"
          loading="lazy"
        />
      )}
      <WeddingEvent />
      {features.gallery && <WeddingGallery />}
      {features.rsvp && <RSVPForm guest={guest} />}
      {features.wishes && <WeddingWishes />}
      {features.gift && <WeddingGift />}
      {!desktop && (
        <img
          className="chapter-art nightfall"
          src={theme.scenes.night}
          alt="Cahaya lampu London di tepi Sungai Thames"
          loading="lazy"
        />
      )}
      <ClosingSection />
    </div>
  )
}
