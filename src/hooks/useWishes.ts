import { useCallback, useEffect, useState } from 'react'
import { weddingConfig, type WishConfig } from '../wedding.config'
import { loadRsvpSubmissions, RSVP_UPDATED_EVENT } from '../services/rsvp.service'

function formatWishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

function buildWishes(initial: WishConfig[]): WishConfig[] {
  if (weddingConfig.rsvp.mode !== 'demo') return initial
  const local = loadRsvpSubmissions()
    .filter((item) => item.message.trim().length > 0)
    .map<WishConfig>((item) => ({
      id: item.id,
      name: item.name,
      message: item.message,
      attendance: item.attendance,
      dateLabel: formatWishDate(item.createdAt),
      city: 'Via Undangan Digital',
    }))

  const seen = new Set(initial.map((w) => w.id))
  return [...local.filter((w) => !seen.has(w.id)).reverse(), ...initial]
}

/** Gabungkan ucapan awal dari config dengan ucapan yang dikirim tamu (localStorage). */
export function useWishes(initial: WishConfig[]): WishConfig[] {
  const [wishes, setWishes] = useState<WishConfig[]>(() => buildWishes(initial))

  const refresh = useCallback(() => setWishes(buildWishes(initial)), [initial])

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key.startsWith('am-rsvp')) refresh()
    }
    window.addEventListener(RSVP_UPDATED_EVENT, refresh)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(RSVP_UPDATED_EVENT, refresh)
      window.removeEventListener('storage', onStorage)
    }
  }, [refresh])

  return wishes
}
