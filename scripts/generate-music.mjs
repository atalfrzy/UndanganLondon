/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  A LONDON LOVE STORY — original instrumental generator
 * ─────────────────────────────────────────────────────────────────────────────
 *  Menghasilkan public/audio/london-love-theme.mp3 (piano instrumental orisinal,
 *  74 bpm, D mayor, 28 bar) tanpa perlu aset eksternal / bebas royalti.
 *
 *  Pemakaian:
 *      npm install --no-save lamejs
 *      node scripts/generate-music.mjs
 *
 *  File MP3 hasil generate sudah disertakan di dalam repo, jadi script ini
 *  hanya perlu dijalankan ulang bila ingin mengubah komposisi.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)

/*
 * Paket npm `lamejs@1.2.1` punya bug: entry `src/js/index.js` memanggil kelas
 * global (MPEGMode, Lame, ...) yang tidak pernah di-import, sehingga gagal di
 * Node. Bundle browser `lame.all.js` berisi semuanya, jadi kita evaluasi file
 * itu lalu mengambil objek `lamejs` (yang sudah punya `.Mp3Encoder`).
 */
function loadLamejs() {
  const bundle = fs.readFileSync(require.resolve('lamejs/lame.all.js'), 'utf8')
  // eslint-disable-next-line no-new-func
  return new Function(`${bundle}\nreturn lamejs;`)()
}
const lamejs = loadLamejs()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT_FILE = path.resolve(__dirname, '../public/audio/london-love-theme.mp3')

/* ── Parameter komposisi ─────────────────────────────────────────────────── */
const SR = 44100
const BPM = 74
const BEAT = 60 / BPM
const BAR = BEAT * 4
const BARS = 28
const TAIL = 3.4
const TOTAL = BARS * BAR + TAIL
const N = Math.ceil(TOTAL * SR)

const left = new Float32Array(N)
const right = new Float32Array(N)

/* ── RNG deterministik untuk humanisasi ──────────────────────────────────── */
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rand = mulberry32(20270612)
const jitter = (amount) => (rand() * 2 - 1) * amount

/* ── Akor & progresi ─────────────────────────────────────────────────────── */
const CHORDS = {
  D: [38, 45, 50, 54], // D2 A2 D3 F#3
  Bm: [42, 47, 50, 54], // F#2 B2 D3 F#3
  G: [43, 50, 55, 59], // G2 D3 G3 B3
  A: [45, 52, 57, 61], // A2 E3 A3 C#4
  Fsm: [42, 49, 54, 57], // F#2 C#3 F#3 A3
  Em: [40, 47, 52, 55], // E2 B2 E3 G3
}

const PROGRESSION = [
  // A — pembuka
  'D', 'Bm', 'G', 'A',
  // A' — variasi
  'D', 'Fsm', 'G', 'A',
  // B — naik
  'Bm', 'G', 'D', 'A',
  // B' — puncak lembut
  'G', 'A', 'Fsm', 'Bm',
  // C — resolusi
  'Em', 'A', 'D', 'D',
  // A'' — kembali
  'D', 'Bm', 'G', 'A',
  // Coda
  'G', 'A', 'D', 'D',
]

/* Melodi tangan kanan — [beat relatif terhadap awal bagian, durasi beat, midi, velocity] */
const MELODY = [
  // Bagian 1 (bar 1–4: D Bm G A)
  [
    [0, 1.5, 66, 0.56], [1.5, 0.5, 69, 0.5], [2, 2, 74, 0.6],
    [4, 1.5, 78, 0.6], [5.5, 0.5, 76, 0.5], [6, 2, 74, 0.56],
    [8, 1, 71, 0.54], [9, 1, 74, 0.56], [10, 2, 79, 0.62],
    [12, 1.5, 76, 0.58], [13.5, 0.5, 73, 0.5], [14, 2, 69, 0.54],
  ],
  // Bagian 2 (bar 5–8: D F#m G A)
  [
    [0, 0.5, 69, 0.52], [0.5, 0.5, 71, 0.5], [1, 1, 74, 0.56], [2, 1.5, 78, 0.6], [3.5, 0.5, 76, 0.52],
    [4, 1.5, 73, 0.56], [5.5, 0.5, 71, 0.5], [6, 2, 69, 0.54],
    [8, 1, 71, 0.54], [9, 1, 74, 0.56], [10, 2, 76, 0.58],
    [12, 2, 73, 0.56], [14, 2, 69, 0.52],
  ],
  // Bagian 3 (bar 9–12: Bm G D A)
  [
    [0, 2, 78, 0.6], [2, 1, 74, 0.54], [3, 1, 71, 0.52],
    [4, 1.5, 74, 0.56], [5.5, 0.5, 76, 0.52], [6, 2, 79, 0.62],
    [8, 1, 78, 0.58], [9, 1, 76, 0.54], [10, 2, 74, 0.56],
    [12, 1.5, 76, 0.56], [13.5, 0.5, 73, 0.5], [14, 2, 69, 0.52],
  ],
  // Bagian 4 (bar 13–16: G A F#m Bm)
  [
    [0, 1, 74, 0.55], [1, 1, 76, 0.56], [2, 2, 79, 0.62],
    [4, 1.5, 81, 0.64], [5.5, 0.5, 79, 0.54], [6, 2, 76, 0.58],
    [8, 1, 78, 0.58], [9, 1, 73, 0.52], [10, 2, 69, 0.54],
    [12, 1, 74, 0.56], [13, 1, 71, 0.52], [14, 2, 66, 0.52],
  ],
  // Bagian 5 (bar 17–20: Em A D D)
  [
    [0, 2, 76, 0.58], [2, 1, 74, 0.54], [3, 1, 71, 0.52],
    [4, 1, 73, 0.54], [5, 1, 76, 0.58], [6, 2, 69, 0.54],
    [8, 2, 74, 0.58], [10, 1, 69, 0.52], [11, 1, 66, 0.5],
    [12, 3.5, 74, 0.56],
  ],
  // Bagian 6 (bar 21–24: D Bm G A)
  [
    [0, 1, 69, 0.52], [1, 1, 74, 0.56], [2, 1.5, 78, 0.6], [3.5, 0.5, 76, 0.52],
    [4, 1.5, 74, 0.56], [5.5, 0.5, 71, 0.5], [6, 2, 78, 0.58],
    [8, 1, 74, 0.54], [9, 1, 71, 0.52], [10, 2, 79, 0.62],
    [12, 1, 76, 0.56], [13, 1, 73, 0.52], [14, 2, 69, 0.52],
  ],
  // Bagian 7 / coda (bar 25–28: G A D D)
  [
    [0, 1, 71, 0.52], [1, 1, 74, 0.56], [2, 2, 79, 0.62],
    [4, 1.5, 81, 0.64], [5.5, 0.5, 78, 0.54], [6, 2, 76, 0.58],
    [8, 2, 78, 0.58], [10, 1, 74, 0.54], [11, 1, 69, 0.52],
    [12, 3.8, 74, 0.6],
  ],
]

/* ── Sintesis piano aditif ───────────────────────────────────────────────── */
const PARTIAL_RATIOS = [1, 2.0015, 3.0045, 4.009, 5.015]
const PARTIAL_AMPS = [1, 0.42, 0.2, 0.09, 0.04]

const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12)
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

/**
 * Tambahkan satu nada piano ke buffer stereo.
 * @param {number} midi  nada MIDI
 * @param {number} startSec waktu mulai (detik)
 * @param {number} holdSec durasi nada ditahan sebelum release
 * @param {number} vel   velocity 0..1
 * @param {number} pan   -1 (kiri) .. 1 (kanan)
 */
function addNote(midi, startSec, holdSec, vel, pan) {
  const startSample = Math.max(0, Math.floor(startSec * SR))
  if (startSample >= N) return
  const freq = midiToFreq(midi)
  // Nada rendah beresonansi lebih lama; nada tinggi lebih singkat.
  const tau = clamp(1.85 - (midi - 38) * 0.022, 0.55, 1.85)
  const relTau = 0.12
  const relFactor = Math.exp(-1 / (relTau * SR))
  const releaseSamples = Math.floor(0.9 * SR)
  const holdSamples = Math.max(1, Math.floor(holdSec * SR))
  const totalSamples = Math.min(N - startSample, holdSamples + releaseSamples)
  const attack = Math.max(24, Math.floor(0.004 * SR))

  const panAngle = ((pan + 1) * Math.PI) / 4
  const gainL = Math.cos(panAngle)
  const gainR = Math.sin(panAngle)
  // Nada tinggi sedikit lebih pelan agar tidak menusuk.
  const register = clamp(1 - (midi - 72) * 0.006, 0.72, 1)

  for (let p = 0; p < PARTIAL_RATIOS.length; p++) {
    const f = freq * PARTIAL_RATIOS[p]
    if (f > 9000) continue
    const amp = vel * register * PARTIAL_AMPS[p]
    if (amp < 0.0004) continue
    const w = (2 * Math.PI * f) / SR
    const tauP = tau / (1 + 0.42 * p)
    const dec = Math.exp(-1 / (tauP * SR))
    const phase0 = (p * 1.3 + midi * 0.7) % (Math.PI * 2)

    let decay = 1
    let relMul = 1
    for (let n = 0; n < totalSamples; n++) {
      let g = amp * decay * relMul
      if (n < attack) g *= n / attack
      // Hanya hentikan setelah fase attack selesai — di n = 0 gain masih 0.
      if (n >= attack && g < 1e-6) break
      const s = Math.sin(w * n + phase0) * g
      left[startSample + n] += s * gainL
      right[startSample + n] += s * gainR
      decay *= dec
      if (n >= holdSamples) {
        relMul *= relFactor
        if (relMul < 0.0012) break
      }
    }
  }
}

/* ── Tangan kiri: arpeggio seperdelapan ──────────────────────────────────── */
const ARP_PATTERN = [0, 1, 2, 3, 4, 3, 2, 1]

for (let bar = 0; bar < BARS; bar++) {
  const chordName = PROGRESSION[bar]
  const chord = CHORDS[chordName]
  const tones = [...chord, chord[0] + 24]
  const barStart = bar * BAR

  // Bar terakhir: akor ditahan, ritardando alami.
  if (bar === BARS - 1) {
    const hold = BEAT * 5.2
    addNote(38, barStart + 0.02, hold, 0.46, -0.12)
    addNote(45, barStart + 0.09, hold * 0.9, 0.34, -0.24)
    addNote(50, barStart + 0.16, hold * 0.85, 0.3, -0.2)
    addNote(54, barStart + 0.24, hold * 0.8, 0.28, -0.16)
    addNote(62, barStart + 0.3, hold * 0.8, 0.24, -0.1)
    continue
  }

  // Bar 20 adalah akhir bagian C (D) — beri sedikit ruang napas.
  const isBreathBar = bar === 19
  const steps = isBreathBar ? 4 : 8

  for (let i = 0; i < steps; i++) {
    const pos = isBreathBar ? i * 2 : i
    const beat = pos * 0.5
    const t = barStart + beat * BEAT + (pos === 0 ? 0 : jitter(0.011))
    const midi = tones[ARP_PATTERN[pos]]
    const vel =
      (pos === 0 ? 0.46 : pos === 4 ? 0.4 : pos % 2 === 0 ? 0.32 : 0.27) +
      jitter(0.02) +
      (bar >= 16 && bar < 20 ? 0.02 : 0)
    const hold = isBreathBar ? BEAT * 2.1 : BEAT * 1.12
    addNote(midi, Math.max(0, t), hold, vel, -0.22 - (pos % 2) * 0.05)
  }
}

/* ── Tangan kanan: melodi ────────────────────────────────────────────────── */
MELODY.forEach((section, sectionIndex) => {
  const sectionStart = sectionIndex * 4 * BAR
  section.forEach(([beat, durationBeats, midi, vel]) => {
    const t = sectionStart + beat * BEAT + jitter(0.012)
    const hold = durationBeats * BEAT * 1.04
    // Sedikit crescendo di bagian tengah lagu.
    const arc = sectionIndex >= 3 && sectionIndex <= 4 ? 0.03 : 0
    addNote(midi, Math.max(0, t), hold, vel + arc + jitter(0.015), 0.18)
  })
})

/* ── Ruang stereo sederhana: tiga tap delay silang ──────────────────────── */
const dryL = left.slice()
const dryR = right.slice()
function addTap(delaySec, gain) {
  const d = Math.floor(delaySec * SR)
  for (let i = d; i < N; i++) {
    left[i] += dryR[i - d] * gain
    right[i] += dryL[i - d] * gain
  }
}
addTap(0.097, 0.15)
addTap(0.213, 0.085)
addTap(0.341, 0.045)

/* ── Fade awal/akhir & normalisasi ───────────────────────────────────────── */
const fadeIn = Math.floor(0.03 * SR)
for (let i = 0; i < fadeIn; i++) {
  const g = i / fadeIn
  left[i] *= g
  right[i] *= g
}
const fadeOut = Math.floor(2.2 * SR)
for (let i = 0; i < fadeOut; i++) {
  const idx = N - 1 - i
  const g = i / fadeOut
  left[idx] *= g
  right[idx] *= g
}

let peak = 0
for (let i = 0; i < N; i++) {
  const a = Math.abs(left[i])
  const b = Math.abs(right[i])
  if (a > peak) peak = a
  if (b > peak) peak = b
}
const norm = peak > 0 ? 0.86 / peak : 1
for (let i = 0; i < N; i++) {
  left[i] *= norm
  right[i] *= norm
}

/* ── Encode ke MP3 (lamejs) ──────────────────────────────────────────────── */
const l16 = new Int16Array(N)
const r16 = new Int16Array(N)
for (let i = 0; i < N; i++) {
  l16[i] = Math.round(clamp(left[i], -1, 1) * 32767)
  r16[i] = Math.round(clamp(right[i], -1, 1) * 32767)
}

const encoder = new lamejs.Mp3Encoder(2, SR, 128)
const BLOCK = 1152
const chunks = []
for (let i = 0; i < N; i += BLOCK) {
  const l = l16.subarray(i, Math.min(N, i + BLOCK))
  const r = r16.subarray(i, Math.min(N, i + BLOCK))
  const buf = encoder.encodeBuffer(l, r)
  if (buf.length > 0) chunks.push(Buffer.from(buf))
}
const flushed = encoder.flush()
if (flushed.length > 0) chunks.push(Buffer.from(flushed))

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
fs.writeFileSync(OUT_FILE, Buffer.concat(chunks))

const sizeKb = (fs.statSync(OUT_FILE).size / 1024).toFixed(0)
console.log(
  `✓ ${path.relative(process.cwd(), OUT_FILE)} — ${TOTAL.toFixed(1)} detik, ${sizeKb} KB, peak ${(peak * norm).toFixed(2)}`,
)
