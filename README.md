# Tugas Praktikum P6 — Portofolio Pribadi (Tailwind CSS)

Halaman portofolio pribadi **Muhammad Nabil Izazi** (*Front-End Developer | UI Designer*) yang dibangun menggunakan HTML semantik, Tailwind CSS via CDN, dan JavaScript modular untuk tugas praktikum Pemrograman Web.

## Fitur Utama

- **Tailwind CSS via CDN & Konfigurasi Kustom:** Menggunakan `tailwind.config` dengan palet warna kustom (`obsidian`, `charcoal`, `amber-accent`, `sand`), tipografi (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`), serta ekstraksi kelas komponen melalui `@apply` di `<style type="text/tailwindcss">`.
- **State Variants & Aksesibilitas:** Mendukung state `hover:`, `focus-visible:`, dan `active:` pada seluruh elemen interaktif, lengkap dengan atribut ARIA (`aria-expanded`, `aria-controls`, `role="dialog"`, `aria-modal`).
- **Responsif Mobile, Tablet & Desktop:** Tata letak adaptif (`sm:`, `md:`, `lg:`) dengan menu hamburger fungsional untuk layar mobile.
- **Data-Driven Rendering & Modal Proyek:** Daftar keahlian dan 3 proyek GitHub (`ForceTech SQDigital`, `UPTD Instalasi Farmasi Banjarmasin`, `Warung Makan Bejo Joss (Hackathon)`) di-render dinamis dari `app.js` lengkap dengan modal preview detail dan tautan repository.

## Struktur File

```text
.
├── index.html   # Struktur HTML semantik, tailwind.config, dan @apply CSS
├── app.js       # Data skill & proyek, render kartu/wireframe, menu mobile, dan modal
└── README.md    # Dokumentasi proyek
```

## Cara Menjalankan Secara Lokal

1. Buka langsung `index.html` di browser, atau
2. Jalankan server lokal dari direktori proyek:

```bash
python -m http.server 8801
```

Lalu akses `http://127.0.0.1:8801/index.html`.

## Tautan GitHub Pages

Setelah di-push ke branch `main` dan mengaktifkan GitHub Pages (`Settings -> Pages -> Deploy from a branch: main / (root)`), halaman dapat diakses di:

`https://nabil-izazi.github.io/tugas-praktikum-p6/`
