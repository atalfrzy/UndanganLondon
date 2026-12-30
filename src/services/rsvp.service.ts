import type { Attendance } from '../wedding.config'
import { safeGetItem, safeSetItem } from '../lib/storage'

export interface RsvpPayload {
  name: string
  attendance: Attendance
  guests: number
  message: string
}

export interface RsvpSubmission extends RsvpPayload {
  id: string
  createdAt: string
}

export type RsvpPersisted = 'local' | 'remote'

export interface RsvpResult {
  id: string
  persisted: RsvpPersisted
  submittedAt: string
}

export interface RsvpServiceOptions {
  mode: 'demo' | 'api'
  endpoint: string
}

export const RSVP_STORAGE_KEY = 'am-rsvp-submissions-v1'
export const RSVP_UPDATED_EVENT = 'am:rsvp-updated'

function makeId(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  }
}

export function loadRsvpSubmissions(): RsvpSubmission[] {
  const data = safeGetItem<RsvpSubmission[]>(RSVP_STORAGE_KEY, [])
  return Array.isArray(data)
    ? data.filter(
        (item) =>
          item &&
          typeof item.name === 'string' &&
          typeof item.message === 'string' &&
          typeof item.id === 'string',
      )
    : []
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

/**
 * Kirim konfirmasi kehadiran.
 *
 * - mode 'demo' : data hanya disimpan di localStorage perangkat tamu (TIDAK terkirim ke pasangan).
 * - mode 'api'  : data dikirim via POST JSON ke `endpoint` (mis. Supabase Edge Function / REST API).
 *                 Body: { name, attendance, guests, message, submittedAt }
 */
export async function submitRsvp(
  payload: RsvpPayload,
  options: RsvpServiceOptions,
): Promise<RsvpResult> {
  const submittedAt = new Date().toISOString()
  const id = makeId()

  if (options.mode === 'api') {
    if (!options.endpoint.trim()) throw new Error('Alamat layanan RSVP belum diatur.')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15_000)

    let response: Response
    try {
      response = await fetch(options.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, submittedAt }),
        signal: controller.signal,
      })
    } catch (error) {
      window.clearTimeout(timeout)
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new Error('Waktu permintaan habis. Silakan coba lagi.')
      }
      throw new Error('Tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi.')
    }
    window.clearTimeout(timeout)

    if (!response.ok) {
      throw new Error(`Server menolak konfirmasi (kode ${response.status}). Silakan coba lagi.`)
    }

    let remoteId = id
    try {
      const data = (await response.json()) as { id?: string | number }
      if (data?.id) remoteId = String(data.id)
    } catch {
      /* respons tanpa body JSON tetap dianggap sukses */
    }
    return { id: remoteId, persisted: 'remote', submittedAt }
  }

  // ── Mode demo: simpan lokal ──────────────────────────────────────────────
  await wait(750)

  const submission: RsvpSubmission = { ...payload, id, createdAt: submittedAt }
  const existing = loadRsvpSubmissions()
  const persisted = safeSetItem(RSVP_STORAGE_KEY, [...existing, submission])

  if (!persisted)
    throw new Error(
      'Penyimpanan lokal tidak tersedia. Izinkan penyimpanan di browser dan coba lagi.',
    )
  try {
    window.dispatchEvent(new CustomEvent(RSVP_UPDATED_EVENT))
  } catch {
    /* abaikan */
  }

  return { id, persisted: 'local', submittedAt }
}
