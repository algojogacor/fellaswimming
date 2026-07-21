/**
 * ============================================================================
 *  FELLA SWIMMING — CENTRAL CONTENT DATA
 * ============================================================================
 *  Edit all website copy from this single file.
 *  Replace image URLs in ./images.json
 *  Replace WHATSAPP_URL below with the official link after client confirmation.
 * ============================================================================
 */

import images from "./images.json";

/** Replace with the official WhatsApp link after client confirmation. */
export const WHATSAPP_URL = "https://wa.me/6285608426946";
/** Replace with the official Instagram link after client confirmation. */
export const INSTAGRAM_URL = "https://www.instagram.com/fellaswimming/";
/** Replace with the general service-area placeholder after client confirmation. */
export const SERVICE_AREA =
  "Sidoarjo, Jawa Timur. Sesi tersedia di ClubHouse, apartemen, dan hotel.";

export const siteConfig = {
  brand: "Fella Swimming",
  tagline:
    "Program belajar renang untuk membantu peserta berkembang dengan lebih nyaman, terarah, dan percaya diri.",
  whatsapp: WHATSAPP_URL,
  instagram: INSTAGRAM_URL,
  serviceArea: SERVICE_AREA,
  copyright: `© ${new Date().getFullYear()} Fella Swimming. Semua hak dilindungi.`,
};

export const nav = {
  links: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang", href: "#tentang" },
    { label: "Program", href: "#program" },
    { label: "Cara Belajar", href: "#cara-belajar" },
    { label: "Galeri", href: "#galeri" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Konsultasi", href: "#konsultasi" },
};

export const hero = {
  label: "Belajar dengan ritme sendiri",
  headline: "Bukan Sekadar Bisa Berenang. Saatnya Lebih Percaya Diri di Air.",
  description:
    "Program belajar renang yang dirancang untuk membantu setiap peserta berkembang secara bertahap, nyaman, dan sesuai dengan kemampuannya.",
  primaryCta: { label: "Temukan Kelasmu", href: "#program" },
  secondaryCta: { label: "Konsultasi Sekarang", href: "#konsultasi" },
  highlights: [
    { title: "Untuk Berbagai Usia", desc: "Dari toddler hingga dewasa" },
    { title: "Pendekatan Bertahap", desc: "Sesuai kemampuan awal" },
    {
      title: "Pilihan Lokasi Fleksibel",
      desc: "ClubHouse, apartemen, atau hotel",
    },
  ],
  image: images.hero,
};

export const brandIntro = {
  label: "Mengenal Fella Swimming",
  heading: "Setiap Orang Memiliki Cara Belajar yang Berbeda",
  body: "Fella Swimming menghadirkan pengalaman belajar renang yang lebih nyaman dan terarah. Materi latihan dapat disesuaikan dengan kemampuan awal, tingkat kepercayaan diri, serta tujuan setiap peserta.",
  quote:
    "Belajar berenang bukan tentang siapa yang paling cepat, tetapi tentang merasa aman dan percaya diri di air.",
  largeImage: images.brandLarge,
  smallImage: images.brandSmall,
  values: [
    {
      number: "01",
      title: "Nyaman Sejak Awal",
      desc: "Proses pengenalan dilakukan secara bertahap agar peserta lebih siap berada di air.",
    },
    {
      number: "02",
      title: "Belajar dengan Tujuan",
      desc: "Setiap sesi dirancang untuk membantu peserta mencapai perkembangan yang jelas.",
    },
    {
      number: "03",
      title: "Pendampingan Personal",
      desc: "Pendekatan latihan dapat disesuaikan dengan kebutuhan setiap peserta.",
    },
  ],
};

export const programs = {
  label: "Pilihan Program",
  heading: "Temukan Kelas yang Sesuai dengan Tahap Belajarmu",
  items: [
    {
      number: "01",
      name: "Kelas Toddler",
      label: "Pengenalan Air",
      description:
        "Aktivitas awal yang menyenangkan untuk membantu toddler merasa lebih nyaman, aktif, dan berani berada di kolam.",
      image: images.programToddler,
    },
    {
      number: "02",
      name: "Kelas Anak",
      label: "Dasar dan Pengembangan Teknik",
      description:
        "Program bertahap untuk mengenalkan teknik dasar serta membantu anak membangun kemampuan dan kepercayaan diri.",
      image: images.programChild,
    },
    {
      number: "03",
      name: "Kelas Remaja & Dewasa",
      label: "Mulai dari Dasar",
      description:
        "Pilihan bagi pemula maupun peserta yang ingin meningkatkan teknik, koordinasi, dan kenyamanan ketika berenang.",
      image: images.programAdult,
    },
    {
      number: "04",
      name: "Kelas Personal",
      label: "Pendampingan Lebih Fokus",
      description:
        "Latihan dengan pendekatan lebih personal untuk peserta yang memiliki kebutuhan, target, atau ritme belajar tertentu.",
      image: images.programPersonal,
    },
  ],
  ctaLabel: "Pelajari Program",
};

export const learningPrinciples = {
  label: "The Fella Approach",
  heading:
    "Bukan Sekadar Mengajarkan Teknik. Kami Membantu Setiap Peserta Berkembang di Dalam Air.",
  body:
    "Fella Swimming menggunakan pendekatan coaching yang terinspirasi dari UK Coaching Method, dengan fokus pada proses belajar yang terarah, nyaman, dan sesuai dengan perkembangan setiap peserta.",
  items: [
    {
      step: "01",
      title: "Memahami Peserta",
      desc: "Setiap peserta memiliki pengalaman, karakter, dan tingkat kenyamanan yang berbeda di dalam air. Kami memulai proses belajar dengan memahami kebutuhan dan tujuan masing-masing peserta.",
    },
    {
      step: "02",
      title: "Mengembangkan Kemampuan",
      desc: "Teknik berenang dibangun secara bertahap melalui latihan yang terstruktur dan sesuai dengan perkembangan kemampuan peserta.",
    },
    {
      step: "03",
      title: "Menumbuhkan Keyakinan",
      desc: "Tujuan belajar bukan hanya menguasai gerakan, tetapi membangun rasa percaya diri agar peserta lebih nyaman dan mandiri di dalam air.",
    },
  ],
};

export const classFormats = {
  label: "Pilihan Pendampingan",
  heading: "Belajar Sendiri atau Bersama, Pilih yang Paling Nyaman",
  items: [
    {
      name: "Kelas Bersama",
      desc: "Belajar dalam suasana kelompok yang aktif dan menyenangkan.",
      features: ["Suasana sosial yang aktif", "Dinamika belajar bersama", "Jadwal reguler"],
      recommended: false,
    },
    {
      name: "Kelas Kelompok Kecil",
      desc: "Jumlah peserta lebih terbatas sehingga interaksi dengan coach terasa lebih intensif.",
      features: ["Perhatian lebih terfokus", "Interaksi lebih intensif", "Ritme kelompok terjaga"],
      recommended: true,
    },
    {
      name: "Kelas Privat",
      desc: "Pendampingan individual dengan materi yang dapat disesuaikan dengan kemampuan peserta.",
      features: ["Materi sepenuhnya personal", "Fokus penuh dari coach", "Jadwal lebih fleksibel"],
      recommended: false,
    },
  ],
  ctaLabel: "Bantu Saya Memilih",
};

export const whyChoose = {
  label: "Mengapa Fella?",
  heading: "Pengalaman Belajar yang Dibangun di Sekitar Peserta",
  image: images.whyChoose,
  benefits: [
    "Pendekatan disesuaikan dengan kemampuan awal",
    "Program tersedia untuk berbagai kelompok usia",
    "Pilihan pendampingan yang fleksibel",
    "Latihan diberikan secara bertahap",
    "Komunikasi yang ramah dan mudah dipahami",
    "Fokus pada kenyamanan serta perkembangan peserta",
    "UK Coaching Approach — pendekatan pembelajaran yang berfokus pada proses, perkembangan, dan kepercayaan diri setiap peserta.",
  ],
  highlight:
    "Setiap kemajuan, sekecil apa pun, adalah bagian penting dari proses belajar.",
};

export const userJourney = {
  label: "Mulai Belajar",
  heading: "Langkah Sederhana Menuju Sesi Pertamamu",
  steps: [
    {
      number: "01",
      title: "Ceritakan Kebutuhanmu",
      desc: "Informasikan usia, kemampuan awal, dan tujuan peserta.",
    },
    {
      number: "02",
      title: "Temukan Program",
      desc: "Pilih kelas yang paling sesuai dengan kebutuhan belajar.",
    },
    {
      number: "03",
      title: "Atur Jadwal",
      desc: "Diskusikan pilihan jadwal dan lokasi bersama admin.",
    },
    {
      number: "04",
      title: "Mulai Berlatih",
      desc: "Mulai perjalanan belajar bersama coach.",
    },
  ],
  ctaLabel: "Mulai Konsultasi",
};

export const coaching = {
  label: "Pendamping di Kolam",
  heading: "Coach yang Mendampingi, Bukan Sekadar Memberi Instruksi",
  body:
    "Coach berlisensi Fella mendampingi setiap sesi dengan perhatian pada teknik, kenyamanan, dan perkembangan peserta.",
  image: images.coaching,
  pillars: [
    {
      title: "Coach Berlisensi",
      desc: "Setiap sesi didampingi coach berlisensi dari Fella Swimming.",
    },
    {
      title: "Fokus Latihan",
      desc: "Perhatian diberikan pada teknik, kenyamanan, serta konsistensi perkembangan.",
    },
    {
      title: "Komunikasi dengan Peserta",
      desc: "Interaksi yang ramah dan terbuka membantu peserta merasa lebih siap dan percaya diri.",
    },
    {
      title: "Evaluasi Perkembangan",
      desc: "Perkembangan dipantau secara berkala untuk menyesuaikan materi latihan.",
    },
  ],
};

export const gallery = {
  label: "Momen di Kolam",
  heading: "Setiap Sesi Memiliki Ceritanya Sendiri",
  items: [
    { src: images.gallery1, caption: "Pengenalan air untuk toddler", span: "tall" },
    { src: images.gallery2, caption: "Latihan teknik dasar anak", span: "wide" },
    { src: images.gallery3, caption: "Kelas renang untuk dewasa", span: "normal" },
    { src: images.gallery4, caption: "Sesi privat satu lawan satu", span: "normal" },
    { src: images.gallery5, caption: "Aktivitas kelompok yang menyenangkan", span: "wide" },
    { src: images.gallery6, caption: "Interaksi coach dan peserta", span: "tall" },
  ],
};

export const progressStories = {
  label: "Perjalanan Peserta",
  heading: "Kemajuan Tidak Selalu Harus Besar untuk Berarti",
  subLabel: "Tahapan belajar",
  /**
   * INTERNAL PLACEHOLDER:
   * "Replace with authentic participant stories after client approval."
   */
  stories: [
    {
      stage: "Tahap 01",
      title: "Mulai Berani Masuk ke Air",
      desc: "Berkembang dari rasa ragu menjadi lebih nyaman berada di kolam.",
    },
    {
      stage: "Tahap 02",
      title: "Belajar Mengatur Napas",
      desc: "Mulai memahami ritme napas yang lebih tenang saat berada di air.",
    },
    {
      stage: "Tahap 03",
      title: "Mengenal Gerakan Dasar",
      desc: "Membangun koordinasi gerakan kaki, tangan, dan posisi tubuh.",
    },
    {
      stage: "Tahap 04",
      title: "Lebih Percaya Diri Berenang",
      desc: "Berlatih dengan lebih mandiri dan mulai menikmati sesi renang.",
    },
    {
      stage: "Tahap 05",
      title: "Menikmati Proses Latihan",
      desc: "Setiap sesi menjadi bagian dari perkembangan yang terus berlanjut.",
    },
  ],
};

export const faq = {
  heading: "Hal yang Sering Ditanyakan",
  items: [
    {
      q: "Apakah peserta harus sudah bisa berenang?",
      a: "Tidak. Program dirancang untuk berbagai tingkat kemampuan, termasuk peserta yang baru pertama kali ingin belajar berenang. Materi dapat disesuaikan dengan kenyamanan awal setiap peserta.",
    },
    {
      q: "Apakah kelas tersedia untuk anak dan orang dewasa?",
      a: "Ya. Tersedia pilihan program untuk berbagai kelompok usia, mulai dari toddler hingga dewasa. Detail program yang sesuai dapat dipilih bersama admin.",
    },
    {
      q: "Bagaimana cara menentukan program yang sesuai?",
      a: "Admin akan membantu memahami kebutuhan, kemampuan awal, serta tujuan peserta sebelum menentukan program yang paling sesuai. Detail jadwal, lokasi, dan ketersediaan kelas dapat dikonsultasikan langsung dengan admin Fella Swimming.",
    },
    {
      q: "Apakah tersedia kelas privat?",
      a: "Ya. Tersedia kelas privat untuk peserta yang menginginkan pendampingan lebih personal dengan materi yang dapat disesuaikan.",
    },
    {
      q: "Bagaimana cara menentukan jadwal latihan?",
      a: "Jadwal dapat dibahas bersama admin setelah program dipilih. Detail jadwal, lokasi, dan ketersediaan kelas dapat dikonsultasikan langsung dengan admin Fella Swimming.",
    },
    {
      q: "Di mana sesi latihan dilaksanakan?",
      a: "Sesi tersedia di ClubHouse, apartemen, dan hotel di Sidoarjo. Pilihan lokasi dapat dikonsultasikan bersama admin sesuai program dan ketersediaan.",
    },
    {
      q: "Apa yang perlu dipersiapkan sebelum sesi pertama?",
      a: "Informasi persiapan akan diberikan admin sebelum sesi pertama, termasuk perlengkapan dasar yang perlu dibawa. Pertanyaan lain juga dapat disampaikan saat konsultasi.",
    },
    {
      q: "Bagaimana cara menghubungi admin?",
      a: "Anda dapat menghubungi admin melalui tombol konsultasi di situs ini. Tim admin akan membantu menjawab pertanyaan dan memberikan informasi lebih lanjut.",
    },
  ],
};

export const finalCta = {
  heading: "Siap Membuat Langkah Pertamamu di Air?",
  body: "Ceritakan kebutuhanmu dan temukan pilihan kelas yang paling nyaman bersama Fella Swimming.",
  primaryCta: { label: "Konsultasi dengan Admin", href: WHATSAPP_URL },
  secondaryCta: { label: "Lihat Pilihan Program", href: "#program" },
};

export const footer = {
  brand: "Fella Swimming",
  description:
    "Program belajar renang untuk membantu peserta berkembang dengan lebih nyaman, terarah, dan percaya diri.",
  nav: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang", href: "#tentang" },
    { label: "Program", href: "#program" },
    { label: "Cara Belajar", href: "#cara-belajar" },
    { label: "Galeri", href: "#galeri" },
    { label: "FAQ", href: "#faq" },
  ],
  social: {
    instagram: INSTAGRAM_URL,
    whatsapp: WHATSAPP_URL,
  },
  serviceArea: SERVICE_AREA,
};
