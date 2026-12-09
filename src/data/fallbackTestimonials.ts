import type { Testimonial } from '../types';

/**
 * Data ulasan contoh (graceful fallback) ketika variabel .env Supabase
 * belum diisi atau saat koneksi database sedang offline.
 */
export const fallbackTestimonials: Testimonial[] = [
  {
    id: 'fallback-1',
    customer_name: 'Ibu Suryani',
    product_purchased: 'Lemari Pakaian 3 Pintu Cermin',
    rating: 5,
    comment:
      'Alhamdulillah lemari pakaiannya rapi banget pengerjaannya, pintu cerminnya kokoh dan ada rodanya jadi gampang digeser pas nyapu. Pelayanan ramah dan diantar tepat waktu.',
    created_at: '2026-11-28T09:30:00.000Z',
  },
  {
    id: 'fallback-2',
    customer_name: 'Bapak Hendra Wijaya',
    product_purchased: 'Lemari Set Dapur Atas & Bawah',
    rating: 5,
    comment:
      'Pesan kitchen set custom menyesuaikan ukuran dapur di Harapan Makmur. Hasilnya presisi, tidak ada celah miring, dan sekarang dapur jauh lebih bersih tanpa khawatir rayap.',
    created_at: '2026-11-21T14:15:00.000Z',
  },
  {
    id: 'fallback-3',
    customer_name: 'Mbak Ratna',
    product_purchased: 'Rak Piring Alumunium 3 Pintu',
    rating: 5,
    comment:
      'Rak piringnya kuat, kacanya tebal, dan tutupnya rapat jadi aman dari semut atau tikus. Sudah beberapa bulan dipakai masih tetap kinclong dan mudah dilap.',
    created_at: '2026-11-15T11:00:00.000Z',
  },
  {
    id: 'fallback-4',
    customer_name: 'Ibu Dewi Kartika',
    product_purchased: 'Lemari Hias Kaca List Emas',
    rating: 5,
    comment:
      'Suka sekali sama list emasnya, ruang tamu jadi kelihatan mewah dan rapi. Konsultasi lewat WhatsApp cepat tanggap dan bisa minta tambahan kunci pengaman.',
    created_at: '2026-11-08T16:40:00.000Z',
  },
  {
    id: 'fallback-5',
    customer_name: 'Pak Agus Salim',
    product_purchased: 'Meja Dapur Kompor 3 Pintu',
    rating: 4,
    comment:
      'Meja kompornya kokoh, keramik atasnya tebal dan tempat tabung gasnya ada ventilasi jadi lebih tenang. Pengiriman ke rumah berjalan lancar.',
    created_at: '2026-10-30T08:20:00.000Z',
  },
  {
    id: 'fallback-6',
    customer_name: 'Nadia Putri',
    product_purchased: 'Lemari Pakaian 2 Pintu Sliding',
    rating: 5,
    comment:
      'Kamar saya ukurannya pas-pasan, untung bisa pesan lemari pintu sliding custom dari TR Alumunium. Pintunya lancar digeser dan muat banyak baju.',
    created_at: '2026-10-22T13:10:00.000Z',
  },
  {
    id: 'fallback-7',
    customer_name: 'Ibu Nurhayati',
    product_purchased: 'Rak Sepatu & Serbaguna 5 Susun',
    rating: 5,
    comment:
      'Rak sepatunya rapi dan ada pintu kacanya supaya sepatu tidak berdebu di teras. Kalau kena tampias air hujan juga aman tidak lapuk seperti kayu.',
    created_at: '2026-10-14T10:05:00.000Z',
  },
  {
    id: 'fallback-8',
    customer_name: 'Mas Ridwan',
    product_purchased: 'Pesanan Custom',
    rating: 5,
    comment:
      'Langganan keluarga kalau butuh lemari atau rak dapur. Pengerjaan rapi, bisa diskusi ukuran dulu sebelum jadi, dan hasilnya memuaskan.',
    created_at: '2026-10-05T15:50:00.000Z',
  },
];
