# Website Company Profile, Katalog & Panel Pengelola | TR Alumunium

Website resmi untuk **TR Alumunium** (*Spesialis Lemari & Furnitur Alumunium, SK 11 Harapan Makmur, Rantau Rasau*). Dibangun dengan pendekatan *mobile-first*, ringan di jaringan seluler, fokus pada katalog produk serta konversi WhatsApp, dan dilengkapi **Panel Admin Tersembunyi** agar pemilik usaha dapat mengelola produk, foto, FAQ, ulasan, dan nomor WhatsApp tanpa menyentuh kode.

---

## Teknologi yang Digunakan

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS
- **Ikon:** `lucide-react` & ikon vektor SVG lokal
- **Database, Autentikasi Admin & Penyimpanan Foto:** Supabase (`@supabase/supabase-js`) dengan Row-Level Security (RLS) dan Storage Bucket

---

## Cara Menjalankan Proyek di Komputer Lokal

Pastikan **Node.js** (versi 18 atau lebih baru) sudah terpasang.

1. Masuk ke folder proyek lalu pasang seluruh dependensi:
   ```bash
   npm install
   ```
2. Salin file `.env.example` menjadi `.env`:
   ```bash
   cp .env.example .env
   ```
   *(Di Windows PowerShell Anda dapat menjalankan `Copy-Item .env.example .env`)*
3. Jalankan server pengembangan (*development*):
   ```bash
   npm run dev
   ```
4. Untuk memeriksa kompilasi TypeScript dan membuat hasil build produksi:
   ```bash
   npm run build
   ```

> **Catatan Mode Fallback:** Jika file `.env` belum diisi kredensial Supabase atau tabel baru belum dijalankan, website publik tetap tampil normal menggunakan data bawaan di `src/data/`.

---

## Cara Setup Supabase (Database, Storage Foto & Akun Admin)

1. Buka proyek Supabase Anda di [Supabase](https://supabase.com/).
2. Buka menu **SQL Editor**, salin seluruh isi file [`supabase/schema.sql`](supabase/schema.sql), lalu klik **Run**. Script ini otomatis membuat/memperbarui:
   - Tabel `public.testimonials` (beserta kebijakan publik & admin)
   - Tabel `public.products` (produk katalog, gambar sudut, status tampil/unggulan)
   - Tabel `public.faqs` (daftar tanya jawab)
   - Tabel `public.site_settings` (nomor WhatsApp, alamat, jam buka, media sosial)
   - Storage bucket `product-images` agar foto bisa langsung diunggah dari HP/komputer
3. **Buat Akun Login Pemilik Usaha:**
   - Buka menu **Authentication -> Users** di dashboard Supabase.
   - Klik **Add user -> Create new user**.
   - Masukkan **Email** dan **Password** yang akan dipakai pemilik usaha untuk masuk ke panel admin, lalu simpan (pastikan *Auto Confirm User* dicentang).
4. Buka **Project Settings -> API**, salin **Project URL** dan **anon public key**, lalu isi ke file `.env` lokal maupun **Environment Variables** di Vercel (`VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`, atau otomatis memakai `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` bila memakai integrasi Supabase Vercel).

---

## Panel Pengelola Usaha (Link Privat)

- Panel admin **tidak ditautkan di navbar, footer, maupun bagian mana pun di website utama**, sehingga tidak mudah ditemukan pengunjung umum.
- Secara bawaan, rute panel admin berada di jalur tersembunyi `/kelola-tr-alumunium` (atau sesuai nilai `VITE_ADMIN_PATH` bila Anda mengubahnya di `.env` / Vercel Environment Variables).
- Saat pertama kali masuk ke panel admin dengan akun Supabase Authentication, gunakan tombol **"Isi Otomatis Data Awal Website"** agar seluruh produk, FAQ, dan kontak saat ini langsung masuk ke database dan siap diubah kapan saja.
- Konfigurasi [`vercel.json`](vercel.json) sudah disertakan agar akses langsung ke tautan admin tidak terkena halaman *404 Not Found* saat dibuka atau di-refresh di browser.

---

## Deploy ke Vercel

1. Push kode ke repositori GitHub.
2. Pastikan Environment Variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` sudah terpasang di **Vercel -> Project Settings -> Environment Variables** (opsional tambahkan `VITE_ADMIN_PATH` jika ingin mengganti jalur tautan admin).
3. Pengaturan build Vite:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
