# Atta & Manda — A London Love Story

Undangan berbahasa Indonesia dengan ilustrasi Westminster, Notting Hill, Tower Bridge, dan London malam. React, TypeScript, Vite, Tailwind CSS, Framer Motion, dan Lucide React. Cormorant Garamond, Great Vibes, dan Lora dari Google Fonts disajikan lokal melalui Fontsource.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru dan npm. Buka terminal di direktori yang memuat `package.json`.

```sh
npm install
npm run dev
```

Buka alamat yang dicetak Vite, biasanya [localhost:5173](http://localhost:5173/). Di PowerShell dengan pembatasan skrip, gunakan `npm.cmd` sebagai pengganti `npm`.

```sh
npm run lint
npm run build
npm run preview
```

Build memeriksa TypeScript dan menghasilkan direktori `dist/`. Sajikan isinya di root domain melalui HTTPS agar Clipboard API berfungsi. Jangan membuka HTML langsung melalui `file://`.

## Personalisasi

Semua data utama ada di [src/wedding.config.ts](src/wedding.config.ts). Cari tanda ✎ dan periksa semua nilai contoh sebelum membagikan situs. Setelah mengubah data atau foto, buat ulang build.

| Bagian konfigurasi | Isi yang perlu diperiksa |
| --- | --- |
| `meta`, `brand`, `cover` | Judul, deskripsi tautan, monogram, segel, kutipan, dan sapaan bawaan. Ganti gambar segel jika inisial berubah. Kosongkan `cover.seal` untuk menampilkan teks monogram. |
| `couple.groom`, `couple.bride` | Nama pendek dan lengkap, nama orang tua, foto, teks alternatif, serta Instagram opsional. |
| `wedding` | Waktu awal untuk hero dan hitung mundur. Tanggal **12 Juni 2027** dan zona waktu Jakarta merupakan contoh. Gunakan ISO 8601 dengan offset yang sesuai. |
| `events` | Isi setiap `dateISO`, `timeLabel`, `durationMinutes`, tempat, alamat dan `mapsUrl`. Tautan contoh mengarah ke area Jakarta Pusat. Gunakan pin lokasi yang sudah diperiksa. |
| `hero`, `opening`, `countdown`, `closing` | Foto utama, salam, kutipan, teks pembuka dan penutup. Kosongkan `opening.quote.text` untuk meniadakan kutipan. |
| `loveStory.milestones`, `gallery.photos` | Ganti cerita, tanggal, gambar, dan keterangan. Setiap foto galeri mendukung bentuk `arch` atau `rect` serta rasio `square`, `portrait`, `tall`, atau `landscape`. |
| `rsvp`, `wishes.initial` | Tentukan batas tamu, tanggal konfirmasi, dan mode penyimpanan. Hapus ucapan contoh dengan mengisi `initial: []`. |
| `features`, `navigation`, `theme` | Aktifkan fitur, atur label navigasi, urutan suasana dan berkas ilustrasi. Token warna dan font terdapat di `src/index.css`. |

**Nama tamu.** Buka [contoh undangan untuk Andi dan Nadia](http://localhost:5173/?to=Andi%20%26%20Nadia). Bentuk tautan dengan `'?to=' + encodeURIComponent(namaTamu)`. Nama ditampilkan sebagai teks biasa, dibatasi 60 karakter, dan digunakan untuk mengisi nama awal di RSVP. Tanpa parameter, sampul menyapa Tamu Undangan.

**Kalender.** Tombol Simpan ke Kalender mengunduh satu file ICS berisi kedua acara. Waktu selesai dihitung dari `dateISO` dan `durationMinutes` setiap acara. Samakan informasi ini dengan `timeLabel` dan tanggal di `wedding`.

## RSVP dan ucapan

Mode awal `demo` menyimpan jawaban di `localStorage` dengan kunci `am-rsvp-submissions-v1`. Data hanya tersedia di profil browser dan origin yang sama. Pasangan tidak menerimanya. Ucapan lokal ditampilkan bersama isi `wishes.initial`. Menghapus data situs juga menghapus jawaban demo.

Untuk pengiriman sebenarnya, sediakan endpoint HTTPS seperti Supabase Edge Function, isi `rsvp.endpoint`, lalu ubah `rsvp.mode` menjadi `api`. [Layanan RSVP](src/services/rsvp.service.ts) mengirim POST JSON dengan bentuk berikut.

```json
{
  "name": "[Nama tamu]",
  "attendance": "attending",
  "guests": 2,
  "message": "[Ucapan]",
  "submittedAt": "2027-05-20T09:00:00.000Z"
}
```

Nilai kehadiran adalah `attending`, `declined` (jumlah tamu nol), atau `maybe`. Berikan respons 2xx setelah penyimpanan berhasil. Respons dapat memuat `id`. Waktu tunggu 15 detik. Periksa validasi, izin CORS, pembatasan spam, dan privasi di server. Jangan menyertakan kunci rahasia di aplikasi frontend. Pembacaan ucapan dari server belum disediakan. Untuk daftar bersama, sambungkan [useWishes](src/hooks/useWishes.ts) ke endpoint baca yang hanya mengembalikan ucapan yang diizinkan tampil.

## Hadiah

Bagian ini tersembunyi selama `gift.accounts` kosong atau masih berisi placeholder. Aktifkan `features.gift` dan `gift.enabled`, lalu isi data yang boleh dipublikasikan.

```ts
accounts: [
  { bank: '[Nama bank]', accountNumber: '[Nomor rekening]', accountHolder: '[Pemilik]' },
]
```

Gunakan string untuk mempertahankan nol di awal nomor rekening. Tombol salin memberi konfirmasi setelah browser berhasil menyalin.

## Foto, ilustrasi, dan musik

- Letakkan gambar WebP di `public/images/` lalu gunakan jalur `/images/nama-file.webp`. Perbarui teks alternatif. Foto mempelai dan galeri saat ini adalah **contoh sintetis**. [ARTWORK.md](ARTWORK.md) mendokumentasikan berkas dan prompt ImageGen.
- [LondonScene](src/components/scene/LondonScene.tsx) menempatkan jarum jam, bus, kabut, burung, pantulan dan cahaya lampu sesuai koordinat lukisan Westminster. Jika mengganti komposisi lukisan, sesuaikan koordinat dan [CSS sampul](src/styles/cover.css).
- Musik aktif adalah **About You — The 1975** dari berkas lokal `public/audio/about-you.mp3`. Musik mulai diputar saat undangan dibuka dan pilihan jeda disimpan selama sesi browser. Pastikan izin penggunaan lagu mencakup publikasi di situs. Instrumental sebelumnya tetap tersedia di `public/audio/london-love-theme.mp3`.
- Untuk mengganti musik, gunakan berkas yang memiliki izin penggunaan dan perbarui `music.src`, judul, kredit serta volume 0–1. Kosongkan sumber atau matikan `features.music` bila tanpa musik.

## Pemeriksaan sebelum dibagikan

1. Cek nama tamu panjang dan nama yang mengandung karakter khusus.
2. Uji tombol buka, navigasi, musik, hitung mundur, file kalender, dan kedua pin Maps pada ponsel.
3. Buka galeri dan uji tombol panah, geser, serta Escape. Periksa mode pengurangan gerak.
4. Pastikan kedua skenario RSVP berhasil dan gagal ditangani dengan benar. Untuk undangan sungguhan, verifikasi data benar-benar masuk ke server.
5. Periksa tampilan pada perangkat tujuan, jalankan lint dan build, lalu publikasikan isi `dist/`.
