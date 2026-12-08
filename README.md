# SeminarKu — Vendor Seminar Kit, Merchandise & Corporate Gift Custom (Astro SSR)

Website profil, katalog produk custom, portofolio pengadaan B2B, dan sistem permintaan penawaran resmi (RFQ) yang dibangun menggunakan **Astro 5 SSR** (`output: 'server'`) dan database **SQLite** bawaan Node.js (`node:sqlite`), dengan palet tombol Emerald-Teal & Sky-Cyan serta struktur konten vendor B2B.

## Fitur Utama
- **Beranda Lengkap:** Hero showcase + metrik B2B, Profil Vendor (`01`–`03`), 6 Kategori Layanan Utama, Portofolio 12 proyek dengan filter kategori interaktif, Keunggulan Vendor, Testimoni Klien interaktif, Kontak & Pemesanan (SPK/PPN 11%), dan FAQ 3-tab interaktif.
- **8 Halaman Pendukung:** `/tentang-kami`, `/layanan`, `/katalog`, `/portofolio`, `/produk` (+ `/produk/[slug]`), `/blog`, `/galeri`, dan `/minta-penawaran` (formulir RFQ tersimpan ke SQLite dengan kode referensi `RFQ-YYYY-XXXXXX`).
- **Panel Admin B2B (`/admin`):** Kelola permintaan penawaran masuk (RFQ), tambah/hapus produk custom & portofolio, serta ekspor laporan RFQ ke CSV.

## Menjalankan Secara Lokal
```powershell
npm run dev
```
Buka: `http://127.0.0.1:4321`

- **Akun Demo Admin:** `admin@seminarku.id` / `admin123` (melalui `/admin/login` atau tautan di footer).
