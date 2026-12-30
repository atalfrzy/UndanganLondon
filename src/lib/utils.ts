import type { SceneStage, SectionId } from '../wedding.config'
import { weddingConfig } from '../wedding.config'

/** Gabungkan className secara kondisional. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

/** Ambil nama tamu dari query string `?to=` dan bersihkan agar aman ditampilkan. */
export function getGuestName(search: string = window.location.search): string {
  let raw = ''
  try {
    raw = new URLSearchParams(search).get('to') ?? ''
  } catch {
    raw = ''
  }
  const clean = raw
    // buang karakter kontrol & karakter yang tidak lazim untuk nama
    .replace(/[\p{Cc}\p{Cf}<>"`\\]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 60)

  return clean || weddingConfig.cover.guestFallback
}

export function formatDateLong(iso: string, timeZone = weddingConfig.wedding.timezone): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone,
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export function formatDateParts(iso: string, timeZone = weddingConfig.wedding.timezone) {
  const date = new Date(iso)
  const parts = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone,
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return { day: get('day'), month: get('month'), year: get('year') }
}

export interface CountdownValue {
  days: number
  hours: number
  minutes: number
  seconds: number
  isDone: boolean
}

export function getCountdown(targetISO: string, now: number = Date.now()): CountdownValue {
  const diff = new Date(targetISO).getTime() - now
  if (!Number.isFinite(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isDone: true }
  }
  const totalSeconds = Math.floor(diff / 1000)
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isDone: false,
  }
}

export function pad2(value: number): string {
  return value.toString().padStart(2, '0')
}

/** Section → suasana London di panel kiri. */
export function stageForSection(section: SectionId): SceneStage {
  return weddingConfig.theme.stages[section] ?? 'dawn'
}

/** Section → item navigasi aktif (null bila tidak ada). */
export function navIdForSection(section: SectionId): string | null {
  const groups = weddingConfig.theme.navGroups
  for (const nav of weddingConfig.navigation) {
    if (groups[nav.id]?.includes(section)) return nav.id
  }
  return null
}

/** True bila nilai terlihat seperti placeholder (mis. "[...]" atau "0000"). */
export function looksLikePlaceholder(value: string): boolean {
  return /\[[^\]]+\]/.test(value) || /^0[\s0]*$/.test(value.replace(/\D/g, ''))
}
