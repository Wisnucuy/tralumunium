# Website Company Profile & Katalog Produk — TR Alumunium

Website resmi untuk **TR Alumunium** (*Spesialis Lemari & Furnitur Alumunium — SK 11 Harapan Makmur, Rantau Rasau*). Dibangun dengan pendekatan *mobile-first*, ringan di jaringan seluler, fokus pada katalog produk tanpa keranjang/nominal harga, serta terintegrasi langsung ke WhatsApp dan database testimoni Supabase.

---

## Teknologi yang Digunakan

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS
- **Ikon:** `lucide-react` & ikon vektor SVG lokal
- **Database Testimoni:** Supabase (`@supabase/supabase-js`) dengan Row-Level Security (RLS)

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

> **Catatan Mode Fallback:** Jika file `.env` belum diisi kredensial Supabase, website tetap berjalan normal tanpa error menggunakan data testimoni contoh di `src/data/fallbackTestimonials.ts`.

---

## Cara Setup Database Testimoni di Supabase

1. Buat proyek gratis baru di [Supabase](https://supabase.com/).
2. Buka menu **SQL Editor** di dashboard Supabase Anda.
3. Salin seluruh isi file [`supabase/schema.sql`](supabase/schema.sql) lalu jalankan (*Run*). Script ini otomatis membuat:
   - Tabel `public.testimonials` beserta validasi panjang teks & rating `1–5`
   - Indeks urutan ulasan terbaru (`idx_testimonials_approved_created`)
   - Kebijakan Row-Level Security (RLS) agar publik (`anon`) bisa membaca ulasan yang disetujui (`is_approved = TRUE`) dan mengirim ulasan baru tanpa login
4. Buka **Project Settings → API**, salin **Project URL** dan **anon public key**, lalu masukkan ke file `.env`:
   ```env
   VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```
5. **Moderasi Ulasan:** Untuk menyembunyikan atau menghapus ulasan spam kapan saja tanpa halaman admin terpisah, buka **Table Editor → `testimonials`** di dashboard Supabase, lalu ubah kolom `is_approved` menjadi `FALSE` atau hapus baris terkait.

---

## Cara Mengganti Foto Produk, Logo & Galeri Pelanggan

Website otomatis membaca foto produk asli dari `src/assets/products/` (dengan fallback ke ilustrasi SVG di `src/assets/` jika file foto belum ditempatkan).

1. Siapkan foto terkompresi (format `.jpg`, `.webp`, atau `.png`, disarankan di bawah 250 KB per foto agar cepat dimuat di 4G).
2. Letakkan ke folder berikut sesuai nama filenya:
   - **10 Foto Produk Utama (`src/assets/products/`):**
     - `lemari-pakaian-3-pintu-sliding-cermin.jpg` (juga otomatis tampil di Hero Section)
     - `lemari-pakaian-2-pintu-meja-rias.jpg`
     - `lemari-pakaian-1-pintu-meja-rias.jpg`
     - `lemari-hias-6-pintu-list-emas.jpg`
     - `lemari-hias-3-pintu-list-emas.jpg`
     - `rak-piring-3-pintu-keramik-marmer.jpg`
     - `rak-serbaguna-2-pintu-6-susun.jpg`
     - `meja-dapur-wastafel-marmer.jpg`
     - `meja-dapur-kompor-marmer-gold.jpg`
     - `lemari-set-dapur-menara-marmer.jpg`
   - **Foto Galeri Pemasangan Khusus (`src/assets/gallery/`, opsional):** simpan `galeri-1.jpg` sampai `galeri-6.jpg` jika ingin menampilkan foto terpisah dari katalog produk.
   - **Aset Publik Tambahan (`public/images/`):**
     - `public/images/logo-tr.png` — logo utama Navbar & Footer
     - `public/images/og-banner.jpg` — banner pratinjau tautan Open Graph (WhatsApp & Facebook)
     - `public/images/products/*.jpg` — foto sudut samping & belakang pada modal detail produk
3. Untuk mengubah nama, ukuran standar, fitur, atau urutan produk, edit `src/data/products.ts` (dan `src/data/gallery.ts` untuk judul galeri).

---

## Cara Mengubah Kontak, Alamat, atau Jam Operasional

Seluruh informasi utama usaha tersimpan terpusat di **`src/data/siteConfig.ts`** dan **`src/data/faq.ts`**:
- Nomor WhatsApp (`0822 8071 1352` / `6282280711352`)
- Akun Facebook (`Tr_Alumunium`) & Instagram (`@tr_alumunium`)
- Alamat bengkel (`SK 11 Harapan Makmur, Rantau Rasau`)
- Jam operasional bengkel

---

## Deploy ke Vercel / Netlify

1. Unggah proyek ini ke repositori GitHub.
2. Hubungkan repositori ke **Vercel** atau **Netlify**.
3. Gunakan pengaturan build standar Vite:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Tambahkan Environment Variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` pada pengaturan dashboard Vercel/Netlify sebelum *deploy*.
