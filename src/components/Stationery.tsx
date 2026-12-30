import { motion, useReducedMotion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { weddingConfig as config } from '../wedding.config'

export function Names() {
  return (
    <>
      {config.couple.groom.nickname} <span className="amp">&amp;</span>{' '}
      {config.couple.bride.nickname}
    </>
  )
}

export function Scrollwork() {
  return (
    <svg
      aria-hidden="true"
      className="scrollwork"
      viewBox="0 0 204 28"
      fill="none"
      stroke="currentColor"
    >
      {[false, true].map((flip) => (
        <g key={String(flip)} transform={flip ? 'translate(204 0) scale(-1 1)' : undefined}>
          <path d="M1 14H61Q71 14 75 10C86 -2 95 11 85 12C81 13 81 8.5 84 9M54 14Q65 14 72 18C86 26 94 11 102 14C90 10 89 20 80 16C75 13 83 11 81 15" />
          <path
            d="M63 14Q68 10 76 14Q68 18 63 14M92 8Q99 8 101 13Q96 12 92 8M42 14L49 12L53 14L49 16Z"
            fill="currentColor"
            stroke="none"
          />
        </g>
      ))}
      <path
        d="M102 3Q107 9 102 14Q97 9 102 3M102 14Q107 19 102 25Q97 19 102 14"
        fill="currentColor"
      />
    </svg>
  )
}

function Filigree() {
  return (
    <svg
      aria-hidden="true"
      className="filigree"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth=".9"
    >
      {[false, true].map((flip) => (
        <g key={String(flip)} transform={flip ? 'matrix(0 1 1 0 0 0)' : undefined}>
          <path d="M2 2H98M7 7H38C60 7 55 23 44 21C36 19 42 10 46 15C48 18 43 19 44 16M12 12C35 13 33 39 53 29C66 22 56 12 83 12C91 12 92 7 99 7" />
          <path
            d="M19 15C28 15 32 26 40 24C24 23 38 10 19 15M53 25Q75 22 69 16Q65 14 61 21Q63 18 73 16Q61 10 53 25M57 9Q64 13 78 8Z"
            fill="currentColor"
            stroke="none"
          />
          <path d="M22 22C35 19 27 37 46 35Q44 39 36 37M8 8C10 23 28 12 22 22M35 35Q43 33 41 28" />
          <circle cx="12" cy="6.8" r="2.2" fill="currentColor" />
          <circle cx="83" cy="7" r="1.6" />
        </g>
      ))}
      <path d="M9 9Q22 14 24 24Q14 22 9 9M29 29L36 32L38 38L32 36Z" fill="currentColor" />
    </svg>
  )
}

export function InvitationCover({ guest, open }: { guest: string; open: () => void }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className="stationery"
      exit={{ opacity: 0, scale: reduced ? 1 : 1.045 }}
      transition={{ duration: reduced ? 0 : 0.62 }}
    >
      <motion.div
        className="gilt"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Filigree />
        <Filigree />
        <Filigree />
        <Filigree />
      </motion.div>
      <div className="letter">
        <motion.div
          className="seal"
          exit={reduced ? {} : { rotate: -14, y: -32, scale: 1.16, opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          {config.cover.seal ? (
            <img src={config.cover.seal} width="268" height="274" alt={config.brand.monogram} />
          ) : (
            config.brand.monogram
          )}
        </motion.div>
        <p className="salute">{config.hero.kicker}</p>
        <h1 className="letter-heading">
          <Names />
        </h1>
        <p className="promise">“{config.cover.quote}”</p>
        <Scrollwork />
        <p className="address">
          Kepada Yth.
          <br />
          Bapak/Ibu/Saudara/i
        </p>
        <p className="guest">{guest}</p>
        <motion.button className="btn btn-primary unseal" onClick={open} whileTap={{ scale: 0.97 }}>
          <Mail strokeWidth={1.5} />
          Buka Undangan
        </motion.button>
      </div>
      <img className="engraving" src="/images/engraving.webp" alt="" width="1080" height="379" />
    </motion.div>
  )
}
