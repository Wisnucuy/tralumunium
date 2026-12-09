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

Saat ini proyek menggunakan aset ilustrasi SVG bersih di folder `src/assets/` agar tampilan langsung rapi saat dijalankan. Untuk menggantinya dengan foto asli bengkel TR Alumunium:

1. Siapkan foto terkompresi (disarankan format `.webp` atau `.jpg` ukuran ringan, rasio `4:3`, di bawah 250 KB per foto agar cepat dimuat di 4G).
2. Simpan file foto tersebut ke dalam folder `src/assets/`, misalnya:
   - `src/assets/lemari-3-pintu-asli.webp`
   - `src/assets/galeri-pasang-1.webp`
3. Buka file data terkait dan ubah baris `import` gambarnya:
   - **Foto Hero:** edit import `heroLemariImg` di `src/components/Hero.tsx`.
   - **Logo Brand:** edit `src/assets/logo-tr-alumunium.svg` atau ubah import `logoImg` di `src/components/Navbar.tsx` dan `src/components/Footer.tsx`.
   - **Foto Katalog Produk:** buka `src/data/products.ts`, ganti import gambar di bagian atas lalu pasangkan ke properti `imageUrl` produk yang sesuai.
   - **Foto Galeri Pelanggan:** buka `src/data/gallery.ts`, ganti import gambar dan perbarui `title` serta `location`.

---

## Cara Mengubah Kontak, Alamat, atau Jam Operasional

Seluruh informasi utama usaha tersimpan terpusat di **`src/data/siteConfig.ts`** dan **`src/data/faq.ts`**:
- Nomor WhatsApp (`0822 8071 1352` / `6282280711352`)
- Akun Facebook (`Tr_Alumunium`) & Instagram (`@tralumuniumrantaurasau`)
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
