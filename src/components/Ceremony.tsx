import { Fragment, useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import { CalendarDays, CalendarPlus, Clock3, MapPin, TrainFront } from 'lucide-react'
import { weddingConfig as config } from '../wedding.config'
import { downloadCalendarFile } from '../lib/calendar'
import { formatDateLong, pad2 } from '../lib/utils'
import { useCountdown } from '../hooks/useCountdown'
import { Chapter, Reveal } from './Chapter'
import { Names, Scrollwork } from './Stationery'

const { couple, wedding, hero, opening, closing } = config
const date = wedding.dateLabelOverride || formatDateLong(wedding.dateISO)
const names = couple.groom.nickname + ' & ' + couple.bride.nickname

export function Hero() {
  const reduced = useReducedMotion()
  const transition = { duration: reduced ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] as const }
  return (
    <Chapter id="hero" className="hero-page text-center">
      <motion.div
        initial="hidden"
        animate="shown"
        variants={{ shown: { transition: { staggerChildren: reduced ? 0 : 0.13 } } }}
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: 15 }, shown: { opacity: 1, y: 0 } }}
          transition={transition}
        >
          <p className="eyebrow">{hero.kicker}</p>
          <h1 className="hero-title">
            <Names />
          </h1>
        </motion.div>
        <motion.div
          className="hero-arch"
          variants={{
            hidden: { clipPath: 'inset(0 -20px 100% -20px)' },
            shown: { clipPath: 'inset(-20px)' },
          }}
          transition={transition}
        >
          <div className="hero-arch__media">
            <img src={hero.photo} alt={hero.photoAlt} fetchPriority="high" />
          </div>
        </motion.div>
        <motion.div
          variants={{ hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0 } }}
          transition={transition}
        >
          <p className="font-display text-3xl text-navy font-semibold mt-8">{date}</p>
          <p className="mt-3 italic">{hero.quote}</p>
          <a className="scroll-cue mt-7 px-6" href="#message">
            Gulir
            <span className="scroll-cue__line" />
          </a>
        </motion.div>
      </motion.div>
    </Chapter>
  )
}

export function OpeningMessage() {
  return (
    <Chapter id="message" heading={opening}>
      <Reveal className="message-body">
        <p className="italic">{opening.greeting}</p>
        {opening.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {opening.quote.text && (
          <blockquote className="quote-block">
            <p>{opening.quote.text}</p>
            <cite>{opening.quote.source}</cite>
          </blockquote>
        )}
      </Reveal>
    </Chapter>
  )
}

export function CoupleSection() {
  return (
    <Chapter
      id="couple"
      className="paper-light text-center"
      heading={{ eyebrow: config.brand.name, title: 'The Bride & Groom' }}
    >
      {[couple.groom, couple.bride].map((person) => (
        <Fragment key={person.roleLabel}>
          {person === couple.bride && <div className="couple-amp my-10">&amp;</div>}
          <Reveal>
            <div className="couple-arch">
              <div className="couple-arch__media">
                <img loading="lazy" src={person.photo} alt={person.photoAlt} />
              </div>
            </div>
            <p className="couple-role mt-7">{person.roleLabel}</p>
            <h3 className="couple-name my-2">{person.nickname}</h3>
            <p className="font-display text-2xl font-semibold text-navy">{person.fullName}</p>
            <p className="mt-3">
              {person.childOf}
              <br />
              {person.parents}
            </p>
            {person.instagram && (
              <a
                href={'https://www.instagram.com/' + person.instagram + '/'}
                target="_blank"
                rel="noreferrer"
                className="text-burgundy inline-block py-3"
              >
                @{person.instagram}
              </a>
            )}
          </Reveal>
        </Fragment>
      ))}
    </Chapter>
  )
}

export function CountdownTimer() {
  const { days, hours, minutes, seconds, isDone } = useCountdown(wedding.dateISO)
  return (
    <Chapter id="savedate" className="text-center" heading={config.countdown}>
      <Reveal>
        <p className="font-display text-3xl font-semibold mb-6 text-burgundy">{date}</p>
        {isDone ? (
          <Scrollwork />
        ) : (
          <div className="countdown" role="timer">
            {[days, hours, minutes, seconds].map((n, i) => (
              <div key={i} className="countdown__cell">
                <div className="countdown__number">
                  <motion.span
                    className="countdown__number-inner"
                    key={n}
                    initial={{ y: '50%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {pad2(n)}
                  </motion.span>
                </div>
                <span className="countdown__label">{['Hari', 'Jam', 'Menit', 'Detik'][i]}</span>
              </div>
            ))}
          </div>
        )}
        {config.features.calendar && (
          <button
            className="btn btn-primary mt-8"
            onClick={() => downloadCalendarFile(config.events, names)}
          >
            <CalendarPlus /> Simpan ke Kalender
          </button>
        )}
      </Reveal>
    </Chapter>
  )
}

export function LoveStoryTimeline() {
  const route = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: route, offset: ['start 78%', 'end 78%'] })
  const reduced = useReducedMotion()
  return (
    <Chapter id="story" heading={config.loveStory} className="paper-light">
      <div className="tube-route" ref={route}>
        <div className="tube-track">
          <motion.div className="tube-progress" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
        </div>
        {config.loveStory.milestones.map((milestone, i) => (
          <article className="milestone" key={milestone.id}>
            <div
              className={
                'tube-stop ' +
                (i === 0 || i === config.loveStory.milestones.length - 1
                  ? 'tube-stop--terminal'
                  : '')
              }
            />
            <Reveal>
              <p className="milestone__date">{milestone.date}</p>
              <p className="milestone__station">{milestone.station}</p>
              <h3 className="milestone__title">{milestone.title}</h3>
              <p className="milestone__desc">{milestone.description}</p>
              {milestone.photo && (
                <div className="milestone__photo">
                  <img src={milestone.photo} alt={milestone.photoAlt || ''} loading="lazy" />
                </div>
              )}
            </Reveal>
          </article>
        ))}
      </div>
    </Chapter>
  )
}

export function WeddingEvent() {
  return (
    <Chapter id="events" heading={{ eyebrow: 'Wedding Event', title: 'Rangkaian Acara' }}>
      <div className="grid gap-9">
        {config.events.map((event) => (
          <Reveal className="ticket" key={event.id}>
            <div className={'ticket__head ticket__head--' + event.accent}>
              <span className="ticket__head-label">{event.englishLabel}</span>
              <span className="ticket__head-no">{event.ticketNo}</span>
            </div>
            <div className="ticket__body">
              <div className="ticket__route">
                {config.brand.city}
                <span className="ticket__route-line" />
                <TrainFront size={16} />
                <span className="ticket__route-line" />
                {config.brand.monogram}
              </div>
              <h3 className="ticket__title">{event.title}</h3>
              <ul className="ticket__meta">
                <li>
                  <CalendarDays />
                  {formatDateLong(event.dateISO)}
                </li>
                <li>
                  <Clock3 />
                  {event.timeLabel}
                </li>
                <li>
                  <MapPin />
                  <div>
                    <strong>{event.venue}</strong>
                    {event.address}
                  </div>
                </li>
              </ul>
            </div>
            <div className="ticket__perf" />
            <div className="flex justify-center pb-6 px-4">
              <a className="btn btn-outline" href={event.mapsUrl} target="_blank" rel="noreferrer">
                <MapPin /> Lihat Lokasi
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </Chapter>
  )
}

export function ClosingSection() {
  return (
    <Chapter id="closing" className="closing paper-navy text-center">
      <Reveal>
        <h2 className="closing__title text-4xl">
          {closing.line1}
          <span className="script">{closing.line2}</span>
        </h2>
        <div className="my-8">
          <Scrollwork />
        </div>
        <p>{closing.thanks}</p>
        <p className="mt-10 mb-4 italic">{closing.regards}</p>
        <p className="font-script text-5xl mb-8">
          <Names />
        </p>
        <div className="closing__monogram">{config.brand.monogram}</div>
        <p className="mt-9 uppercase tracking-widest text-xs text-gold-soft">
          {closing.footerNote}
        </p>
      </Reveal>
    </Chapter>
  )
}
