/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ATTA & MANDA — A LONDON LOVE STORY
 *  wedding.config.ts
 * ─────────────────────────────────────────────────────────────────────────────
 *  Semua informasi pernikahan diatur dari satu file ini.
 *  Anda tidak perlu menyentuh komponen UI untuk mengganti data.
 *
 *  Tanda  ✎  menandai data yang sebaiknya Anda ganti sebelum dibagikan.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type SceneStage = 'dawn' | 'warm' | 'street' | 'golden' | 'night'

export type SectionId =
  | 'hero'
  | 'message'
  | 'couple'
  | 'savedate'
  | 'story'
  | 'events'
  | 'gallery'
  | 'rsvp'
  | 'wishes'
  | 'gift'
  | 'closing'

export type NavId = 'home' | 'couple' | 'event' | 'gallery' | 'rsvp'

export type Attendance = 'attending' | 'declined' | 'maybe'

export interface PersonConfig {
  nickname: string
  fullName: string
  roleLabel: string
  childOf: string
  parents: string
  instagram?: string
  photo: string
  photoAlt: string
}

export interface EventConfig {
  id: string
  title: string
  englishLabel: string
  ticketNo: string
  dateISO: string
  durationMinutes: number
  timeLabel: string
  venue: string
  address: string
  mapsUrl: string
  accent: 'navy' | 'burgundy'
}

export interface MilestoneConfig {
  id: string
  station: string
  title: string
  date: string
  description: string
  photo?: string
  photoAlt?: string
}

export interface GalleryPhotoConfig {
  src: string
  alt: string
  caption: string
  /** rasio tampilan di grid masonry */
  ratio: 'portrait' | 'tall' | 'square' | 'landscape'
  /** bentuk bingkai */
  shape: 'arch' | 'rect'
}

export interface WishConfig {
  id: string
  name: string
  message: string
  attendance?: Attendance
  dateLabel?: string
  city?: string
}

export interface GiftAccountConfig {
  bank: string
  accountNumber: string
  accountHolder: string
}

export interface WeddingConfig {
  meta: {
    title: string
    description: string
  }
  brand: {
    name: string
    city: string
    country: string
    monogram: string
  }
  couple: {
    groom: PersonConfig
    bride: PersonConfig
  }
  wedding: {
    /** ✎ Tanggal & jam utama (dipakai untuk countdown). Format ISO + zona waktu. */
    dateISO: string
    timezone: string
    dateLabelOverride?: string
  }
  cover: { quote: string; guestFallback: string; seal: string }
  hero: {
    kicker: string
    photo: string
    photoAlt: string
    quote: string
  }
  opening: {
    eyebrow: string
    title: string
    greeting: string
    paragraphs: string[]
    quote: {
      text: string
      source: string
    }
  }
  countdown: {
    eyebrow: string
    title: string
    subtitle: string
  }
  events: EventConfig[]
  loveStory: {
    eyebrow: string
    title: string
    subtitle: string
    milestones: MilestoneConfig[]
  }
  gallery: {
    eyebrow: string
    title: string
    subtitle: string
    photos: GalleryPhotoConfig[]
  }
  rsvp: {
    eyebrow: string
    title: string
    subtitle: string
    deadlineLabel: string
    /** 'demo' = tersimpan di localStorage; 'api' = dikirim ke endpoint di bawah */
    mode: 'demo' | 'api'
    /** ✎ Endpoint POST (mis. Supabase Edge Function / API sendiri) untuk mode 'api' */
    endpoint: string
    maxGuests: number
    /** ✎ Nomor WhatsApp pasangan (format internasional tanpa +, mis. 62812xxxx). Kosongkan untuk menyembunyikan. */
    whatsapp: string
  }
  wishes: {
    eyebrow: string
    title: string
    subtitle: string
    initial: WishConfig[]
  }
  gift: {
    enabled: boolean
    eyebrow: string
    title: string
    subtitle: string
    accounts: GiftAccountConfig[]
    /** Catatan kecil di bawah rekening (isi '' untuk menyembunyikan). */
    placeholderNotice: string
    note?: string
    address?: {
      label: string
      recipient: string
      lines: string[]
    }
  }
  music: {
    enabled: boolean
    src: string
    title: string
    credit: string
    /** Volume awal 0–1 (rendah agar tidak mengganggu) */
    volume: number
  }
  closing: {
    line1: string
    line2: string
    thanks: string
    regards: string
    footerNote: string
  }
  navigation: Array<{
    id: NavId
    label: string
    target: SectionId
  }>
  features: {
    music: boolean
    countdown: boolean
    calendar: boolean
    gallery: boolean
    lightbox: boolean
    rsvp: boolean
    wishes: boolean
    gift: boolean
    loveStory: boolean
  }
  theme: {
    scenes: Record<SceneStage, string>
    /** Suasana panel London di kiri untuk setiap section */
    stages: Record<SectionId, SceneStage>
    /** Section yang dianggap bagian dari sebuah item navigasi */
    navGroups: Record<NavId, SectionId[]>
  }
}

export const weddingConfig: WeddingConfig = {
  meta: {
    title: 'Atta & Manda — A London Love Story',
    description:
      'Undangan pernikahan digital Atta & Manda. Sebuah kisah cinta bertema London — British Vintage Elegance.',
  },

  brand: {
    name: 'A London Love Story',
    city: 'London',
    country: 'England',
    monogram: 'A&M',
  },

  couple: {
    groom: {
      nickname: 'Atta',
      fullName: 'Atta Alfarizi',
      roleLabel: 'The Groom',
      childOf: 'Putra dari',
      parents: 'Bapak - & Ibu -',
      instagram: '', // ✎ opsional, tanpa @
      photo: '/images/atta.webp',
      photoAlt: 'Potret contoh Atta dalam bingkai lengkung klasik',
    },
    bride: {
      nickname: 'Manda',
      fullName: 'Laura Putri Amanda',
      roleLabel: 'The Bride',
      childOf: 'Putri dari',
      parents: 'Bapak - & Ibu -',
      instagram: '', // ✎ opsional, tanpa @
      photo: '/images/manda.webp',
      photoAlt: 'Potret contoh Manda dalam bingkai lengkung klasik',
    },
  },

  wedding: {
    dateISO: '2027-06-12T09:00:00+07:00', // ✎ Sabtu, 12 Juni 2027
    timezone: 'Asia/Jakarta',
  },

  cover: {
    quote: 'Together, our forever begins.',
    guestFallback: 'Tamu Undangan',
    seal: '/images/seal.webp',
  },
  hero: {
    kicker: 'The Wedding of',
    photo: '/images/couple.webp',
    photoAlt: 'Potret pernikahan contoh dengan latar Big Ben di London',
    quote: 'Two hearts, one city — and a lifetime of forevers.',
  },

  opening: {
    eyebrow: 'A Letter From Us',
    title: 'Kata Pengantar',
    greeting: 'Assalamu’alaikum Warahmatullahi Wabarakatuh,',
    paragraphs: [
      'Dengan memohon rahmat dan ridha Allah Subhanahu wa Ta’ala, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Sebuah janji suci yang berawal dari pertemuan sederhana, tumbuh menjadi cerita yang kami rawat dengan sepenuh hati.',
      'London mengajarkan kami bahwa kota yang dingin pun bisa terasa hangat bila dilewati bersama. Begitu pula hidup ini — kami percaya, rumah bukanlah sebuah tempat, melainkan seseorang yang kita pilih untuk pulang setiap hari.',
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu. Terima kasih atas segala perhatian dan kehadirannya.',
    ],
    quote: {
      text: 'Love does not consist of gazing at each other, but in looking outward together in the same direction.',
      source: 'Antoine de Saint-Exupéry',
    },
  },

  countdown: {
    eyebrow: 'Save The Date',
    title: 'Menanti Hari Bahagia',
    subtitle: 'Kami menantikan momen ketika dua keluarga bersatu dalam doa dan sukacita.',
  },

  events: [
    {
      id: 'akad',
      title: 'Akad Nikah',
      englishLabel: 'The Ceremony',
      ticketNo: 'No. 001',
      dateISO: '2027-06-12T09:00:00+07:00', // ✎
      durationMinutes: 90,
      timeLabel: '09.00 – 10.30 WIB', // ✎
      venue: 'The Westminster Hall', // ✎
      address: 'Jl. Merdeka Selatan No. 12, Jakarta Pusat, DKI Jakarta 10110', // ✎
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jakarta%20Pusat', // ✎
      accent: 'navy',
    },
    {
      id: 'resepsi',
      title: 'Resepsi Pernikahan',
      englishLabel: 'The Reception',
      ticketNo: 'No. 002',
      dateISO: '2027-06-12T11:00:00+07:00', // ✎
      durationMinutes: 180,
      timeLabel: '11.00 – 14.00 WIB', // ✎
      venue: 'The Thames Pavilion', // ✎
      address: 'Jl. Merdeka Selatan No. 12, Jakarta Pusat, DKI Jakarta 10110', // ✎
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jakarta%20Pusat', // ✎
      accent: 'burgundy',
    },
  ],

  loveStory: {
    eyebrow: 'A Journey Through London',
    title: 'Our Love Story',
    subtitle: 'Empat perhentian, satu tujuan. Inilah rute perjalanan cinta kami.',
    milestones: [
      {
        id: 'first-meeting',
        station: 'Westminster',
        title: 'The First Meeting',
        date: '14 Februari 2021',
        description:
          'Pertemuan pertama kami di sebuah kedai buku kecil dekat Westminster. Di antara rak tua dan aroma kertas, percakapan sederhana tentang buku dan hujan berubah menjadi awal dari segalanya.',
      },
      {
        id: 'getting-closer',
        station: 'Notting Hill',
        title: 'Getting Closer',
        date: '20 Agustus 2022',
        description:
          'Sabtu pagi di Portobello Road, berburu buku bekas dan berbagi secangkir teh di sudut jalan. Kami belajar bahwa jarak bukanlah soal kilometer, melainkan seberapa sering kita memilih untuk saling mendengarkan.',
        photo: '/images/street.webp',
        photoAlt: 'Ilustrasi jalanan Notting Hill dengan telepon umum merah khas London',
      },
      {
        id: 'proposal',
        station: 'London Eye',
        title: 'The Proposal',
        date: '24 Desember 2025',
        description:
          'Saat roda raksasa itu perlahan membawa kami ke puncak, kota London berkilau di bawah sana. Dengan satu pertanyaan yang sudah lama disimpan, ia meminta saya untuk menemaninya seumur hidup — dan saya berkata ya.',
        photo: '/images/rings.webp',
        photoAlt: 'Cincin di antara mawar',
      },
      {
        id: 'forever',
        station: 'Tower Bridge',
        title: 'Our Forever Begins',
        date: '12 Juni 2027',
        description:
          'Dengan izin Allah dan restu kedua keluarga, kami melangkah ke perhentian terakhir dari rute ini — bukan akhir perjalanan, melainkan awal dari petualangan yang jauh lebih panjang.',
        photo: '/images/golden.webp',
        photoAlt: 'Ilustrasi Tower Bridge saat golden hour',
      },
    ],
  },

  gallery: {
    eyebrow: 'Moments In Frames',
    title: 'Galeri Kenangan',
    subtitle: 'Sepotong cerita yang kami abadikan — sebelum hari besar itu tiba.',
    photos: [
      {
        src: '/images/bridge.webp',
        alt: 'Pasangan berjalan di depan Tower Bridge',
        caption: 'Tower Bridge',
        ratio: 'portrait',
        shape: 'arch',
      },
      {
        src: '/images/rings.webp',
        alt: 'Sepasang cincin di antara mawar putih',
        caption: 'Tanda Janji',
        ratio: 'square',
        shape: 'rect',
      },
      {
        src: '/images/steps.webp',
        alt: 'Pasangan di tangga gedung bersejarah',
        caption: 'Hand in Hand',
        ratio: 'square',
        shape: 'rect',
      },
      {
        src: '/images/bouquet.webp',
        alt: 'Buket mawar putih di atas surat',
        caption: 'A Love Letter',
        ratio: 'square',
        shape: 'rect',
      },
      {
        src: '/images/telephone.webp',
        alt: 'Pasangan tersenyum di depan bilik telepon merah',
        caption: 'London Calling',
        ratio: 'portrait',
        shape: 'arch',
      },
      {
        src: '/images/thames.webp',
        alt: 'Menikmati matahari terbenam di tepi Thames',
        caption: 'By the Thames',
        ratio: 'square',
        shape: 'rect',
      },
    ],
  },

  rsvp: {
    eyebrow: 'Will You Join Us?',
    title: 'Konfirmasi Kehadiran',
    subtitle: 'Kehadiran dan doa Anda adalah hadiah terindah bagi kami.',
    deadlineLabel: 'Mohon konfirmasi sebelum 1 Juni 2027', // ✎
    mode: 'demo', // ✎ ganti ke 'api' bila backend sudah siap
    endpoint: '', // ✎ contoh: 'https://xxxx.supabase.co/functions/v1/rsvp'
    maxGuests: 5,
    whatsapp: '', // ✎ contoh: '6281234567890'
  },

  wishes: {
    eyebrow: 'Words From Loved Ones',
    title: 'Ucapan & Doa',
    subtitle: 'Untaian doa dan harapan yang menghangatkan langkah kami.',
    initial: [
      {
        id: 'seed-1',
        name: 'Raka & Anindya',
        message:
          'Selamat menempuh hidup baru, Atta & Manda! Semoga Allah menyatukan kalian dalam kebaikan, melimpahkan sakinah, mawaddah, dan warahmah hingga jannah.',
        attendance: 'attending',
        dateLabel: '2 Juni 2027',
        city: 'Jakarta',
      },
      {
        id: 'seed-2',
        name: 'Keluarga Besar Wicaksono',
        message:
          'Barakallahu lakuma wa baraka alaikuma wa jama’a bainakuma fi khair. Kami turut berbahagia, semoga langkah kalian selalu dimudahkan.',
        attendance: 'attending',
        dateLabel: '3 Juni 2027',
        city: 'Bandung',
      },
      {
        id: 'seed-3',
        name: 'Dita & Bagas',
        message:
          'Dari Westminster sampai Tower Bridge, semoga kisah kalian tetap sehangat London di musim panas. See you at the wedding!',
        attendance: 'maybe',
        dateLabel: '5 Juni 2027',
        city: 'London',
      },
      {
        id: 'seed-4',
        name: 'Om Hendra & Tante Sari',
        message:
          'Doa terbaik dari kami sekeluarga. Semoga menjadi keluarga yang penuh cinta, sabar, dan syukur. Kami pasti datang!',
        attendance: 'attending',
        dateLabel: '7 Juni 2027',
        city: 'Surabaya',
      },
    ],
  },

  gift: {
    enabled: true,
    eyebrow: 'A Token of Love',
    title: 'Tanda Kasih',
    subtitle:
      'Doa restu Anda adalah karunia terbesar. Namun bila ingin memberi tanda kasih, kami dengan senang hati menerimanya melalui:',
    accounts: [], // ✎ { bank: '[Bank]', accountNumber: '[Nomor]', accountHolder: '[Pemilik]' }
    placeholderNotice: '',
    note: '',
    address: undefined,
  },

  music: {
    enabled: true,
    src: '/audio/about-you.mp3',
    title: 'About You — The 1975',
    credit: 'The 1975',
    volume: 0.32,
  },

  closing: {
    line1: 'And so,',
    line2: 'our forever begins.',
    thanks:
      'Terima kasih atas kehadiran, doa, dan restu yang telah diberikan. Kami tidak sabar untuk merayakan hari paling membahagiakan ini bersama Anda.',
    regards: 'Kami yang berbahagia,',
    footerNote: 'A London Love Story',
  },

  navigation: [
    { id: 'home', label: 'Home', target: 'hero' },
    { id: 'couple', label: 'Couple', target: 'couple' },
    { id: 'event', label: 'Event', target: 'events' },
    { id: 'gallery', label: 'Gallery', target: 'gallery' },
    { id: 'rsvp', label: 'RSVP', target: 'rsvp' },
  ],

  features: {
    music: true,
    countdown: true,
    calendar: true,
    gallery: true,
    lightbox: true,
    rsvp: true,
    wishes: true,
    gift: true,
    loveStory: true,
  },

  theme: {
    scenes: {
      dawn: '/images/westminster.webp',
      warm: '/images/westminster.webp',
      street: '/images/street.webp',
      golden: '/images/golden.webp',
      night: '/images/night.webp',
    },
    stages: {
      hero: 'dawn',
      message: 'dawn',
      couple: 'warm',
      savedate: 'warm',
      story: 'street',
      events: 'golden',
      gallery: 'night',
      rsvp: 'night',
      wishes: 'night',
      gift: 'night',
      closing: 'night',
    },
    navGroups: {
      home: ['hero', 'message'],
      couple: ['couple', 'savedate', 'story'],
      event: ['events'],
      gallery: ['gallery'],
      rsvp: ['rsvp', 'wishes', 'gift'],
    },
  },
}
