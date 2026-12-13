# Dery Hafizh Latief | Portofolio Web & Informatika

[![Live on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-1E293B?style=for-the-badge&logo=vercel)](https://deryhafizh-porto-self-tau.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19.2.0-4F4698?style=for-the-badge&logo=react)](https://react.dev/)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start-7F98E6?style=for-the-badge&logo=tanstack)](https://tanstack.com/start)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-9E98DC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger%20%2B%20SplitText-C592C9?style=for-the-badge)](https://gsap.com/)

Website portofolio pribadi **Dery Hafizh Latief (Znt)**, mahasiswa S1 Informatika Universitas Gunadarma angkatan 2025. Dirancang dengan tema light mode bersih (`#FFFFFF`), aksen gradasi pastel lilac-lavender-periwinkle (`#C592C9`, `#9E98DC`, `#7F98E6`), gelombang SVG berlapis, serta sistem gerak interaktif GSAP, Motion, dan Lenis.

**Live Website:** [https://deryhafizh-porto-self-tau.vercel.app/](https://deryhafizh-porto-self-tau.vercel.app/)

---

## Struktur Halaman & Fitur Utama

1. **Logo DH Crystal Cat, Sticky Navbar & Chapter Rail:** Emblem vektor monogram **DH** bertema kristal ungu dan kucing di Navbar, Footer, serta favicon (`public/favicon.svg` & `public/logo-dh.svg`), navigasi sticky dengan indikator progres gulir GPU (`scaleX` + Motion spring), laci menu mobile yang aksesibel (keyboard + `Escape`), serta rel bab di sisi kiri desktop lebar.
2. **Hero Section, Perjalanan Kristal Ungu & Kristal Latar Tiap Fase:** Komposisi editorial terpusat dengan GSAP `SplitText`, watermark kedalaman `DERY` bergelombang dengan gelembung titik kecil, serta kristal ungu berfaset utama yang melayang tenang di awal lalu menyelam perlahan masuk ke gelombang air (disertai riak SVG elips & percikan) dan terus terlihat mengambang melintasi setiap fase (`Proyek`, `Tentang & Keahlian`, `Pengalaman`, hingga `Kontak & Footer`) ditemani kristal-kristal latar mengambang di tiap fase.
3. **Proyek Pilihan Interaktif:** Tangkapan layar nyata dari setiap aplikasi, filter kategori dengan transisi halus (`Semua`, `Web App`, `Python & Data`), efek 2.5D hover (`gsap.quickTo`), tombol **Live Demo** & **Source Code**, serta modal detail proyek yang aksesibel.
4. **Tentang Saya & Keahlian Terbukti:** Profil singkat berdampingan dengan daftar keahlian terkategori yang bisa diklik untuk langsung melihat proyek nyata tempat teknologi tersebut digunakan.
5. **Pengalaman & Pendidikan:** Timeline vertikal ringkas dengan garis progres gradasi pastel yang tergambar mengikuti progres scroll (`GSAP ScrollTrigger scrub`).
6. **Karakter Kucing Interaktif:** Pendamping kucing pastel SVG yang ikut bergerak dan meloncat dengan fisika *squash-and-stretch* saat halaman di-scroll ke bawah maupun ke atas, serta menyapa sesuai bab aktif saat diklik.
7. **Kontak & Footer:** Tombol salin email dengan umpan balik langsung, tautan GitHub & LinkedIn, formulir kontak bervalidasi yang menyiapkan draf `mailto:` siap kirim, serta gelombang SVG penutup.

---

## Tech Stack

| Lapisan | Teknologi |
|---|---|
| **Framework** | React 19 + TanStack Start + Vite |
| **Styling** | Tailwind CSS v4 |
| **Tipografi** | Bodoni Moda (sculptural display), Jost (body & UI), IBM Plex Mono (indeks) |
| **Animasi & Scroll** | GSAP (`SplitText`, `ScrollTrigger`, `quickTo`), `@gsap/react`, Motion, Lenis |
| **Ikon & Karakter** | Lucide React + Custom SVG Waves & Interactive Scroll Cat |
| **Pengujian** | Vitest + Testing Library |
| **Deploy** | Nitro (preset `vercel`) |

---

## Instalasi & Pengembangan Lokal

```bash
git clone https://github.com/deryhafizh/Porto.git
cd Porto
npm install
npm run dev
```

Perintah lain:
```bash
npm test      # menjalankan unit test Vitest
npm run build # build produksi (client + SSR + Nitro)
```

Untuk build target Vercel secara lokal:
```powershell
$env:NITRO_PRESET="vercel"
npm run build
```

---

## Kontak

- **Website:** [https://deryhafizh-porto-self-tau.vercel.app/](https://deryhafizh-porto-self-tau.vercel.app/)
- **Email:** [derycikampek@gmail.com](mailto:derycikampek@gmail.com)
- **GitHub:** [@deryhafizh](https://github.com/deryhafizh)
- **LinkedIn:** [linkedin.com/in/deryhafizh](https://www.linkedin.com/in/deryhafizh/)
