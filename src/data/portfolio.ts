// Sumber data tunggal untuk konten portofolio Dery Hafizh Latief.
// Seluruh informasi berasal dari data faktual profil GitHub dan proyek nyata milik Dery.

export type ProjectCategory = "Web App" | "Python & Data";

export type ProjectItem = {
  id: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
  image: string;
  imageAlt: string;
  demoUrl: string;
  repoUrl: string;
  featured?: boolean;
};

export type SkillItem = {
  name: string;
  level: "Learning" | "Exploring" | "Beginner" | "Active";
  note: string;
  relatedProjectIds: readonly string[];
};

export type SkillCategory = {
  id: string;
  title: string;
  items: readonly SkillItem[];
};

export type TimelineEntry = {
  id: string;
  period: string;
  type: "Pendidikan" | "Proyek & Eksplorasi";
  institution: string;
  role: string;
  summary: string;
  points: readonly string[];
};

export const profile = {
  name: "Dery Hafizh Latief",
  shortName: "Dery Hafizh",
  nickname: "Znt",
  role: "Mahasiswa Informatika & Web Developer",
  university: "Universitas Gunadarma",
  major: "S1 Informatika",
  cohort: "Angkatan 2025",
  email: "derycikampek@gmail.com",
  githubUser: "deryhafizh",
  githubUrl: "https://github.com/deryhafizh",
  linkedinUrl: "https://www.linkedin.com/in/deryhafizh/",
  avatarUrl: "https://avatars.githubusercontent.com/u/105975218?v=4",
  heroLead:
    "Mahasiswa Informatika Universitas Gunadarma angkatan 2025 yang fokus membangun aplikasi web responsif dan mengeksplorasi pengolahan data lewat proyek nyata.",
  aboutBio:
    "Saya mahasiswa Informatika di Universitas Gunadarma (angkatan 2025) yang tertarik pada pemrograman, pengembangan perangkat lunak, dan cara kerja teknologi web. Saya belajar paling cepat dengan langsung membangun proyek kecil dari nol, mengujinya, lalu merilisnya agar bisa benar-benar dipakai orang.",
  aboutPhilosophy: "Setiap baris kode adalah kesempatan untuk belajar sesuatu yang baru.",
} as const;

export const navItems = [
  { id: "tentang", number: "03", label: "Tentang", href: "#tentang" },
  { id: "proyek", number: "02", label: "Proyek", href: "#proyek" },
  { id: "keahlian", number: "04", label: "Keahlian", href: "#keahlian" },
  { id: "pengalaman", number: "05", label: "Pengalaman", href: "#pengalaman" },
  { id: "kontak", number: "06", label: "Kontak", href: "#kontak" },
] as const;

export const chapterItems = [
  { id: "beranda", number: "01", label: "Beranda", href: "#beranda" },
  { id: "proyek", number: "02", label: "Proyek", href: "#proyek" },
  { id: "tentang", number: "03", label: "Tentang", href: "#tentang" },
  { id: "keahlian", number: "04", label: "Keahlian", href: "#keahlian" },
  { id: "pengalaman", number: "05", label: "Pengalaman", href: "#pengalaman" },
  { id: "kontak", number: "06", label: "Kontak", href: "#kontak" },
] as const;

export const profileFacts = [
  { label: "Nama", value: "Dery Hafizh Latief (Znt)" },
  { label: "Pendidikan", value: "Universitas Gunadarma, Informatika '25" },
  { label: "Fokus", value: "Pengembangan Web & Dasar Pemrograman" },
  { label: "Status", value: "Terbuka untuk kolaborasi & belajar bersama" },
] as const;

export const projects: readonly ProjectItem[] = [
  {
    id: "trust-trap-guardian",
    name: "The Trust Trap Guardian",
    tagline: "Detektor heuristik penipuan digital untuk pesan berbahasa Indonesia",
    category: "Web App",
    year: "2026",
    description:
      "Aplikasi web untuk membedah tanda manipulasi psikologis pada pesan chat, tawaran lowongan, atau tautan mencurigakan secara lokal lewat alur tiga langkah: Recognize, Act, dan Learn.",
    highlights: [
      "Menganalisis pola rekayasa sosial dan tautan mencurigakan langsung di sisi klien tanpa mengirim data pesan keluar.",
      "Menyediakan 6 skenario uji cepat satu klik (loker palsu, task scam, file .APK/OTP, hingga phishing domain bank).",
      "Menjelaskan alasan tiap tanda bahaya secara transparan beserta langkah penyelamatan praktis.",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Heuristik"],
    image: "/projects/trust-trap-guardian.png",
    imageAlt:
      "Tangkapan layar antarmuka aplikasi web The Trust Trap Guardian dengan skenario deteksi penipuan",
    demoUrl: "https://trusttrapguardian.vercel.app/",
    repoUrl: "https://github.com/Micho-Anta/TrustTrapGuardian",
    featured: true,
  },
  {
    id: "imdb-statistik",
    name: "Project-IMDB-Statistik",
    tagline: "Portal eksplorasi & analisis statistik dataset film IMDb",
    category: "Python & Data",
    year: "2025",
    description:
      "Aplikasi Streamlit berbasis Python untuk mengolah 9.957 data film IMDb (1932 sampai 2025), lengkap dengan pencarian detail film, grafik statistik publik, dan fitur unduh dataset.",
    highlights: [
      "Merangkum metrik utama dataset secara instan (jumlah film, rata-rata rating global, dan rentang tahun rilis).",
      "Menyusun struktur file sederhana (app.py, dataset CSV, dan requirements.txt) agar mudah dijalankan ulang.",
      "Menampilkan daftar film unggulan, filter pencarian, serta halaman statistik grafik interaktif.",
    ],
    tags: ["Python", "Streamlit", "Analisis Data", "CSV"],
    image: "/projects/imdb-statistik.png",
    imageAlt:
      "Tangkapan layar portal Streamlit IMDb Public Hub dengan statistik 9.957 film dan daftar film unggulan",
    demoUrl: "https://project-imdb-statistik-o67m6svvssvp973uvaqwc6.streamlit.app/",
    repoUrl: "https://github.com/deryhafizh/Project-IMDB-Statistik",
  },
  {
    id: "zeta-web-byznt",
    name: "Zeta-web-byZnt",
    tagline: "Website karakter & mini game roll dibangun dari nol",
    category: "Web App",
    year: "2025",
    description:
      "Website bertema Vestia Zeta (Hololive ID) yang ditulis langsung dengan HTML dan CSS murni, dilengkapi halaman profil, tautan media sosial, serta eksperimen mini game roll.",
    highlights: [
      "Membangun struktur multi-halaman (Home, Social Media, Game) tanpa framework sebagai latihan fondasi web.",
      "Menggabungkan antarmuka HTML/CSS dengan logika mini game roll (Game.html dan game.py) berisi tingkatan hasil epic, langka, dan gagal.",
      "Dipublikasikan langsung melalui GitHub Pages agar mudah diakses siapa saja.",
    ],
    tags: ["HTML", "CSS", "Python", "GitHub Pages"],
    image: "/projects/zeta-web.png",
    imageAlt:
      "Tangkapan layar website Zeta-web-byZnt dengan navigasi Home, Social Media, Game dan profil Vestia Zeta",
    demoUrl: "https://deryhafizh.github.io/Zeta-web-byZnt/",
    repoUrl: "https://github.com/deryhafizh/Zeta-web-byZnt",
  },
];

export const skillCategories: readonly SkillCategory[] = [
  {
    id: "web",
    title: "Pengembangan Web",
    items: [
      {
        name: "HTML",
        level: "Learning",
        note: "Menyusun struktur dokumen semantik, formulir aksesibel, dan hierarki halaman yang rapi.",
        relatedProjectIds: ["zeta-web-byznt", "trust-trap-guardian"],
      },
      {
        name: "CSS",
        level: "Learning",
        note: "Mengatur layout responsif untuk ponsel hingga desktop, tipografi, serta transisi halus.",
        relatedProjectIds: ["zeta-web-byznt", "trust-trap-guardian"],
      },
      {
        name: "JavaScript",
        level: "Exploring",
        note: "Mempelajari logika antarmuka interaktif, manipulasi state, dan ekosistem React.",
        relatedProjectIds: ["trust-trap-guardian"],
      },
    ],
  },
  {
    id: "data",
    title: "Pemrograman & Data",
    items: [
      {
        name: "Python",
        level: "Beginner",
        note: "Fondasi pemrograman, pemecahan masalah logika, mini game CLI, dan analisis dataset CSV dengan Streamlit.",
        relatedProjectIds: ["imdb-statistik", "zeta-web-byznt"],
      },
    ],
  },
  {
    id: "tools",
    title: "Tools & Alur Kerja",
    items: [
      {
        name: "Git",
        level: "Active",
        note: "Mencatat riwayat perubahan kode dan menjaga alur pengembangan tetap terstruktur.",
        relatedProjectIds: ["imdb-statistik", "zeta-web-byznt", "trust-trap-guardian"],
      },
      {
        name: "GitHub",
        level: "Active",
        note: "Berbagi repositori publik, dokumentasi proyek, publikasi GitHub Pages, dan kolaborasi kode.",
        relatedProjectIds: ["imdb-statistik", "zeta-web-byznt", "trust-trap-guardian"],
      },
    ],
  },
  {
    id: "focus",
    title: "Minat & Fokus Belajar",
    items: [
      {
        name: "Competitive Programming",
        level: "Exploring",
        note: "Melatih ketajaman logika, struktur data dasar, dan pola penyelesaian masalah algoritmik.",
        relatedProjectIds: ["imdb-statistik"],
      },
      {
        name: "Software Development",
        level: "Learning",
        note: "Mengubah ide sederhana menjadi produk web yang benar-benar bisa diakses dan berguna.",
        relatedProjectIds: ["trust-trap-guardian", "zeta-web-byznt"],
      },
    ],
  },
];

export const timelineEntries: readonly TimelineEntry[] = [
  {
    id: "gunadarma-2025",
    period: "2025 - Sekarang",
    type: "Pendidikan",
    institution: "Universitas Gunadarma",
    role: "Mahasiswa S1 Informatika",
    summary:
      "Menempuh pendidikan sarjana Informatika dengan fokus membangun fondasi kuat di bidang pemrograman dan rekayasa perangkat lunak.",
    points: [
      "Mempelajari dasar algoritma, struktur logika pemrograman, dan konsep ilmu komputer.",
      "Melatih analisis data sederhana menggunakan Python dan eksplorasi dataset publik.",
      "Aktif memperdalam pengembangan web modern di luar jam perkuliahan.",
    ],
  },
  {
    id: "independent-builds",
    period: "2025 - Sekarang",
    type: "Proyek & Eksplorasi",
    institution: "Pembelajaran & Proyek Mandiri",
    role: "Web & Data Explorer",
    summary:
      "Menerapkan teori yang dipelajari ke dalam proyek nyata yang dipublikasikan secara terbuka di GitHub, GitHub Pages, Streamlit, dan Vercel.",
    points: [
      "Merilis The Trust Trap Guardian sebagai solusi edukasi deteksi pola penipuan digital berbahasa Indonesia.",
      "Membangun Project-IMDB-Statistik untuk latihan pengolahan dan visualisasi hampir sepuluh ribu data film.",
      "Menulis Zeta-web-byZnt dari nol dengan HTML, CSS, dan Python untuk memahami dasar kerja web.",
    ],
  },
];
