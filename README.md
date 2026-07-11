# Portofolio / CV Website Minimalist

Website portofolio statis satu halaman (single-page) dengan desain modern minimalist. Cocok untuk digunakan sebagai CV digital dan dipamerkan melalui GitHub Pages.

## Fitur Utama

- **Desain Modern:** Menggunakan palet warna gelap (soft dark theme) yang nyaman dipandang.
- **Glassmorphism:** Elemen UI tembus pandang bergaya kaca (glass).
- **Responsif:** Tampil rapi di layar ponsel, tablet, maupun desktop.
- **Animasi:** Animasi saat elemen muncul di layar dan hover interaktif.
- **Tanpa Framework:** Sepenuhnya dibangun dengan HTML5, CSS3, dan Vanilla JavaScript. Ringan dan cepat.

## Struktur Direktori

```text
📁 Portofolio
├── index.html       # Struktur utama (Bahasa Indonesia)
├── style.css        # Tema dan desain responsif
├── script.js        # Logika interaksi dan animasi
├── assets/          # Tempat menaruh gambar
│   └── profile.png  # Gambar placeholder profil
└── README.md        # Panduan ini
```

## Cara Menyesuaikan (Kustomisasi)

1. **Ubah Informasi Dasar:**
   Buka file `index.html` menggunakan text editor (seperti VS Code atau Notepad). Cari kata "[Nama Anda]", "[Nama Proyek]", atau placeholder lainnya, dan ganti dengan data asli Anda.
2. **Ganti Foto Profil:**
   Ganti file `assets/profile.png` dengan foto asli Anda. Pastikan nama filenya tetap `profile.png` (atau ubah link di baris `<img src="assets/profile.png">` di dalam `index.html`).
3. **Ubah Warna Utama:**
   Buka `style.css` dan perhatikan bagian `:root` di paling atas. Anda bisa mengubah warna di `--accent-start` dan `--accent-end` untuk mengubah warna utama pada tombol dan gradien teks.

## Cara Hosting Gratis di GitHub Pages

1. Buat akun di [GitHub](https://github.com/).
2. Buat repositori baru (New Repository). Beri nama sesuai keinginan, misalnya `portofolio`.
3. Unggah (upload) seluruh file (`index.html`, `style.css`, `script.js`, dan folder `assets/`) ke repositori tersebut.
4. Pergi ke tab **Settings** di halaman repositori tersebut.
5. Pada menu di sisi kiri, klik **Pages**.
6. Pada bagian **Source**, ubah dropdown dari "None" menjadi "main" (atau "master"), lalu klik **Save**.
7. Tunggu beberapa menit, dan website portofolio Anda akan tersedia secara publik! (Link akan muncul di bagian atas halaman pengaturan GitHub Pages).
