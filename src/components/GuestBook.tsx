import { useState, type FormEvent } from 'react'
import { Check, CircleHelp, Copy, Info, Mail, Minus, Plus, X } from 'lucide-react'
import { weddingConfig as config, type Attendance, type GiftAccountConfig } from '../wedding.config'
import { submitRsvp } from '../services/rsvp.service'
import { useWishes } from '../hooks/useWishes'
import { looksLikePlaceholder } from '../lib/utils'
import { PostageStamp } from './decor/Ornaments'
import { Chapter, Reveal } from './Chapter'

const { rsvp, gift } = config
const choices = [
  ['attending', 'Hadir', Check],
  ['declined', 'Tidak hadir', X],
  ['maybe', 'Belum pasti', CircleHelp],
] as const

export function RSVPForm({ guest }: { guest: string }) {
  const [name, setName] = useState(guest === config.cover.guestFallback ? '' : guest)
  const [attendance, setAttendance] = useState<Attendance | ''>('')
  const [count, setCount] = useState(1)
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const local = rsvp.mode === 'demo'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    if (!name.trim()) return setError('Masukkan nama Anda.')
    if (!attendance) return setError('Silakan pilih konfirmasi kehadiran.')
    setError('')
    setSending(true)
    try {
      await submitRsvp(
        {
          name: name.trim(),
          attendance,
          guests: attendance === 'declined' ? 0 : count,
          message: message.trim(),
        },
        rsvp,
      )
      setSaved(true)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Konfirmasi gagal. Silakan coba lagi.')
    } finally {
      setSending(false)
    }
  }

  function reset() {
    setName('')
    setAttendance('')
    setCount(1)
    setMessage('')
    setSaved(false)
  }

  return (
    <Chapter id="rsvp" heading={rsvp}>
      {saved ? (
        <div className="rsvp-success text-center" role="status">
          <div className="rsvp-success__icon">
            <Check />
          </div>
          <h3 className="text-3xl mb-3">
            {local ? 'Tersimpan di perangkat ini' : 'Konfirmasi diterima'}
          </h3>
          <p>
            {local
              ? 'Mode demo. Konfirmasi dan ucapan hanya disimpan di browser ini dan belum dikirim kepada pasangan.'
              : 'Terima kasih atas konfirmasi Anda.'}
          </p>
          <button className="btn btn-outline mt-6" onClick={reset}>
            Isi untuk tamu lain
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate aria-busy={sending}>
          <fieldset disabled={sending} className="grid gap-6">
            <div>
              <label htmlFor="name" className="field-label">
                Nama tamu
              </label>
              <input
                id="name"
                className="field-input"
                value={name}
                autoComplete="name"
                maxLength={80}
                required
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap Anda"
              />
            </div>
            <fieldset>
              <legend className="field-label">Konfirmasi kehadiran</legend>
              <div className="attendance-options">
                {choices.map(([value, label, Icon]) => (
                  <label className="attendance-option" key={value}>
                    <input
                      type="radio"
                      name="kehadiran"
                      value={value}
                      checked={attendance === value}
                      required
                      onChange={() => setAttendance(value)}
                    />
                    <Icon aria-hidden="true" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            {attendance !== 'declined' && (
              <div>
                <p className="field-label">Jumlah tamu</p>
                <div className="guest-stepper">
                  <button
                    aria-label="Kurangi tamu"
                    type="button"
                    disabled={count <= 1}
                    onClick={() => setCount(count - 1)}
                  >
                    <Minus size={17} />
                  </button>
                  <output aria-label="Jumlah tamu">{count}</output>
                  <button
                    aria-label="Tambah tamu"
                    type="button"
                    disabled={count >= rsvp.maxGuests}
                    onClick={() => setCount(count + 1)}
                  >
                    <Plus size={17} />
                  </button>
                </div>
              </div>
            )}
            <div>
              <label className="field-label" htmlFor="wish">
                Pesan atau ucapan (opsional)
              </label>
              <textarea
                maxLength={1000}
                className="field-input"
                id="wish"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan doa untuk kedua mempelai…"
              />
            </div>
            <p className="italic text-center">{rsvp.deadlineLabel}</p>
            {local && (
              <p className="form-note">
                <Info />
                Mode demo. Konfirmasi dan ucapan hanya tersimpan di browser ini dan tidak terkirim
                kepada pasangan.
              </p>
            )}
            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}
            <button className="btn btn-primary" type="submit">
              <Mail />
              {sending ? (local ? 'Menyimpan…' : 'Mengirim…') : 'Kirim Konfirmasi'}
            </button>
          </fieldset>
        </form>
      )}
    </Chapter>
  )
}

export function WeddingWishes() {
  const wishes = useWishes(config.wishes.initial)
  return (
    <Chapter id="wishes" className="paper-cream" heading={config.wishes}>
      <div className="grid gap-6">
        {wishes.map((wish) => (
          <Reveal className="postcard" key={wish.id}>
            <PostageStamp className="postcard__stamp" />
            <div className="postcard__body">
              <h3 className="postcard__name">{wish.name}</h3>
              <p className="postcard__meta">
                {[wish.city, wish.id.startsWith('seed-') ? 'Contoh ucapan' : wish.dateLabel]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
            <p className="postcard__message">{wish.message}</p>
          </Reveal>
        ))}
        {!wishes.length && <p className="text-center">Belum ada ucapan.</p>}
      </div>
    </Chapter>
  )
}

function Account({ account }: { account: GiftAccountConfig }) {
  const [status, setStatus] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(account.accountNumber.replace(/\s/g, ''))
      setStatus('Nomor rekening disalin.')
    } catch {
      setStatus('Salin manual dengan memilih nomor di atas.')
    }
  }
  return (
    <div className="gift-card">
      <p className="gift-card__bank">{account.bank}</p>
      <p className="gift-card__number select-all">{account.accountNumber}</p>
      <p className="gift-card__holder">{account.accountHolder}</p>
      <div className="gift-card__actions">
        <button onClick={copy} className="btn btn-outline">
          <Copy /> Salin nomor
        </button>
        <span role="status">{status}</span>
      </div>
    </div>
  )
}

export function WeddingGift() {
  const accounts = gift.accounts.filter(
    (a) =>
      Object.values(a).every((value) => value.trim() && !looksLikePlaceholder(value)) &&
      /^\d[\d\s-]+$/.test(a.accountNumber),
  )
  if (!gift.enabled || !accounts.length) return null
  return (
    <Chapter id="gift" heading={gift}>
      <div className="grid gap-5">
        {accounts.map((a) => (
          <Account key={a.bank + a.accountNumber} account={a} />
        ))}
        {gift.note && <p>{gift.note}</p>}
      </div>
    </Chapter>
  )
}
