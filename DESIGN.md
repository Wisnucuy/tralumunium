# Design Direction: TR Alumunium Rantau Rasau

## Identitas & Konteks
- **Brand:** TR Alumunium, usaha produksi rumahan lemari dan furnitur alumunium di SK 11 Harapan Makmur, Rantau Rasau.
- **Audiens:** Keluarga dan pembeli rumah tangga lokal (dominan pengguna smartphone) yang mencari produk rapi, tahan rayap, dan mudah dihubungi lewat WhatsApp.
- **Dial:** `ENERGY 1 / RHYTHM 3 / MOTION 1`
  - **ENERGY 1:** Tenang, lugas, langsung pada foto produk dan ukuran tanpa sensasi pemasaran berlebihan.
  - **RHYTHM 3:** Komposisi antar seksi bervariasi (split hero + strip spesifikasi bergaris + grid katalog 6 kartu + banner custom Navy solid + profil asimetris + linimasa 4 langkah + akordeon FAQ + panel ulasan dua kolom).
  - **MOTION 1:** Gerakan fungsional seperlunya (transisi hover/fokus, geser carousel manual/otomatis yang dapat dijeda, serta menghormati `prefers-reduced-motion: reduce`).

## Palet Warna (WCAG AA Terverifikasi)
- **Netral Utama:** `#FFFFFF` (latar halaman & kartu) dan `#F8FAFC` (latar seksi sekunder).
- **Teks:** `#0F172A` (`ink`), `#475569` (`muted`, kontras 7.58:1 di atas putih).
- **Primary Navy (`#0A3D82`) & Royal Blue (`#0077D9` / teks `#005BA8`):** Identitas utama rangka alumunium, header aktif, banner custom, dan footer (putih di atas `#0A3D82` = 10.49:1; putih di atas `#0077D9` = 4.52:1; `#005BA8` di atas `#FFFFFF` = 6.83:1).
- **Accent Orange (`#C2410C` untuk teks/CTA, `#9A3412` hover, `#F97316` untuk garis aksen non-teks di atas Navy):** Putih di atas `#C2410C` = 5.19:1; `#C2410C` di atas putih = 5.19:1.
- **WhatsApp Green (`#15803D`, hover `#166534`):** Putih di atas `#15803D` = 5.01:1.

## Tipografi, Radius & Elevasi
- **Tipografi:** `Plus Jakarta Sans` dengan fallback sistem. Judul menggunakan `sentence case` yang natural, tanpa uppercase berjarak lebar pada label dekoratif.
- **Motif Identitas:** Bingkai profil alumunium tipis (`1px` border `slate-200`, pembatas garis horizontal/vertikal `divide-slate-200`, dan sudut terukur).
- **Skala Radius:** `rounded-md` (6px) untuk label, `rounded-lg` (8px) untuk tombol dan input, `rounded-xl` (12px) untuk kartu dan dialog, `rounded-full` khusus untuk tombol WhatsApp mengambang dan indikator slide.
- **Elevasi:** Kartu konten duduk datar dengan border `1px` tanpa bayangan mengambang; bayangan (`shadow-xl`) hanya dipakai pada modal dialog dan tombol WhatsApp mengambang.


## Panel Admin Tersembunyi (Pengelola Non-IT)
- **Akses Privat:** Rute rahasia (`/kelola-tr-alumunium` atau `VITE_ADMIN_PATH`) tidak ditautkan di navbar, footer, atau bagian mana pun pada website publik, serta diberi meta `noindex, nofollow`.
- **Dial & Bahasa:** Tetap `ENERGY 1 / RHYTHM 3 / MOTION 1` dengan bahasa Indonesia sehari-hari bebas istilah teknis, tombol `min-h-[44px]` ramah sentuhan HP, tab navigasi berdasarkan tugas pemilik (Produk, Ulasan, Tanya Jawab, Kontak & Alamat), dan dialog konfirmasi di dalam halaman sebelum menghapus data.
