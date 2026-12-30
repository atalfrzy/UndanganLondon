import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { weddingConfig as config } from '../wedding.config'
import { Chapter } from './Chapter'

const photos = config.gallery.photos

function Lightbox({ start, close }: { start: number; close: () => void }) {
  const [index, setIndex] = useState(start)
  const dialog = useRef<HTMLDialogElement>(null)
  const origin = useRef(0)
  const photo = photos[index]
  function move(amount: number) {
    setIndex((i) => (i + amount + photos.length) % photos.length)
  }
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog
      className="lightbox"
      aria-label="Galeri foto"
      ref={dialog}
      onCancel={close}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}
    >
      <button className="lightbox__icon-btn dismiss" aria-label="Tutup foto" onClick={close}>
        <X />
      </button>
      <div
        className="lightbox__figure"
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        onTouchStart={(e) => {
          origin.current = e.touches[0].clientX
        }}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - origin.current
          if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1)
        }}
      >
        <motion.img
          className="lightbox__img"
          key={photo.src}
          alt={photo.alt}
          src={photo.src}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: 1 }}
        />
      </div>
      <div className="lightbox__bar">
        <button
          className="lightbox__icon-btn"
          aria-label="Foto sebelumnya"
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <p aria-live="polite" className="text-center">
          {photo.caption}
          <br />
          <span className="text-sm text-gold-soft">
            {index + 1} / {photos.length}
          </span>
        </p>
        <button className="lightbox__icon-btn" aria-label="Foto berikutnya" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
    </dialog>
  )
}

export function WeddingGallery() {
  const [active, setActive] = useState<number | null>(null)
  const reduced = useReducedMotion()
  return (
    <Chapter id="gallery" className="paper-light" heading={config.gallery}>
      <div className="gallery-masonry">
        {photos.map((photo, i) => {
          const Tag = config.features.lightbox ? 'button' : 'div'
          return (
            <motion.div
              className="gallery-item"
              key={photo.src}
              initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
              whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Tag
                className={`gallery-card gallery-card--${photo.shape} ratio-${photo.ratio}`}
                onClick={config.features.lightbox ? () => setActive(i) : undefined}
              >
                <img className="gallery-card__img" alt={photo.alt} src={photo.src} loading="lazy" />
                <span className="gallery-card__overlay">
                  <span className="gallery-card__caption">{photo.caption}</span>
                </span>
              </Tag>
            </motion.div>
          )
        })}
      </div>
      {active !== null && <Lightbox start={active} close={() => setActive(null)} />}
    </Chapter>
  )
}
