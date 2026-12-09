import lemariPakaian3PintuImg from '../assets/lemari-pakaian-3-pintu.svg';
import lemariPakaianSlidingImg from '../assets/lemari-pakaian-2-pintu-sliding.svg';
import lemariHiasEmasImg from '../assets/lemari-hias-kaca-list-emas.svg';
import lemariHiasMinimalisImg from '../assets/lemari-hias-minimalis.svg';
import rakPiring3SusunImg from '../assets/rak-piring-alumunium-3-susun.svg';
import rakSepatuSerbagunaImg from '../assets/rak-sepatu-serbaguna.svg';
import mejaDapurKomporImg from '../assets/meja-dapur-kompor.svg';
import mejaDapurPersiapanImg from '../assets/meja-dapur-persiapan.svg';
import lemariSetDapurGantungImg from '../assets/lemari-set-dapur-gantung.svg';
import { resolveProductPhoto } from '../lib/productImages';
import type { Product, ProductCategory } from '../types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Lemari Pakaian',
  'Lemari Hias',
  'Rak Alumunium',
  'Meja Dapur',
  'Lemari Set Dapur',
];

const lemariPakaianSlidingUrl = resolveProductPhoto(
  'lemari-pakaian-3-pintu-sliding-cermin.jpg',
  lemariPakaianSlidingImg,
);
const lemariPakaian2PintuRiasUrl = resolveProductPhoto(
  'lemari-pakaian-2-pintu-meja-rias.jpg',
  lemariPakaian3PintuImg,
);
const lemariPakaian1PintuRiasUrl = resolveProductPhoto(
  'lemari-pakaian-1-pintu-meja-rias.jpg',
  lemariPakaian3PintuImg,
);
const lemariHias6PintuUrl = resolveProductPhoto(
  'lemari-hias-6-pintu-list-emas.jpg',
  lemariHiasEmasImg,
);
const lemariHias3PintuUrl = resolveProductPhoto(
  'lemari-hias-3-pintu-list-emas.jpg',
  lemariHiasMinimalisImg,
);
const rakPiring3PintuUrl = resolveProductPhoto(
  'rak-piring-3-pintu-keramik-marmer.jpg',
  rakPiring3SusunImg,
);
const rakSerbaguna6SusunUrl = resolveProductPhoto(
  'rak-serbaguna-2-pintu-6-susun.jpg',
  rakSepatuSerbagunaImg,
);
const mejaDapurWastafelUrl = resolveProductPhoto(
  'meja-dapur-wastafel-marmer.jpg',
  mejaDapurPersiapanImg,
);
const mejaDapurKomporUrl = resolveProductPhoto(
  'meja-dapur-kompor-marmer-gold.jpg',
  mejaDapurKomporImg,
);
const lemariSetDapurMenaraUrl = resolveProductPhoto(
  'lemari-set-dapur-menara-marmer.jpg',
  lemariSetDapurGantungImg,
);

/**
 * Daftar 10 produk utama katalog TR Alumunium.
 * 6 produk pertama ditampilkan di tab "Semua" (2 baris penuh 3 kolom) agar
 * seluruh 5 kategori dan 3 produk multi-sudut langsung terlihat rapi.
 */
export const products: Product[] = [
  {
    id: 'lemari-pakaian-3-pintu-sliding-cermin',
    name: 'Lemari Pakaian 3 Pintu Sliding Cermin',
    category: 'Lemari Pakaian',
    dimensions: 'P 160 x L 55 x T 195 cm',
    shortDescription:
      'Lemari pakaian 3 pintu geser (sliding) rangka alumunium hitam modern dengan panel putih bersih dan cermin vertikal di pintu tengah.',
    features: [
      'Sistem 3 pintu geser (sliding) hemat ruang buka pintu',
      'Rangka alumunium hitam kokoh anti rayap & anti karat',
      'Panel putih bersih dengan cermin vertikal di pintu tengah',
      'Dilengkapi roda bawah sehingga mudah digeser saat bersih-bersih',
    ],
    imageUrl: lemariPakaianSlidingUrl,
    isFeatured: true,
  },
  {
    id: 'lemari-hias-6-pintu-list-emas',
    name: 'Lemari Hias 6 Pintu Kaca List Emas',
    category: 'Lemari Hias',
    dimensions: 'P 240 x L 45 x T 205 cm',
    shortDescription:
      'Lemari hias besar 6 pintu kaca bening untuk ruang tamu luas, cocok memajang pecah belah, piala, maupun koleksi keluarga dengan aksen list emas.',
    features: [
      '6 pintu kaca bening dengan rak kaca 3 tingkat & lis emas mewah',
      '4 pintu kabinet bawah dan 2 laci tengah berbingkai emas',
      'Seluruh pintu dan laci dilengkapi kunci pengaman masing-masing',
      'Rangka alumunium putih bersih, kokoh, dan mudah dilap',
    ],
    imageUrl: lemariHias6PintuUrl,
    galleryImages: [
      { label: 'Tampak Depan', url: lemariHias6PintuUrl },
      { label: 'Tampak Samping', url: '/images/products/lemari-hias-6-pintu-samping.jpg' },
      { label: 'Tampak Belakang', url: '/images/products/lemari-hias-6-pintu-belakang.jpg' },
    ],
    isFeatured: true,
  },
  {
    id: 'rak-piring-3-pintu-keramik-marmer',
    name: 'Rak Piring Alumunium 3 Pintu Keramik Marmer',
    category: 'Rak Alumunium',
    dimensions: 'P 130 x L 48 x T 180 cm',
    shortDescription:
      'Rak piring dapur 3 pintu rangka putih dengan meja & dinding keramik motif marmer, rak piring kaca di atas serta rak kawat tarik di bagian bawah.',
    features: [
      'Bagian atas 3 pintu kaca berisi rak susun piring & gelas rapi',
      'Meja tengah & backsplash keramik motif marmer mudah dibersihkan',
      'Bagian bawah 3 pintu kaca lengkap dengan rak kawat serbaguna',
      'Tertutup rapat, higienis, bebas tikus, dan tahan air',
    ],
    imageUrl: rakPiring3PintuUrl,
    isFeatured: true,
  },
  {
    id: 'meja-dapur-wastafel-marmer',
    name: 'Meja Dapur Wastafel & Rak Piring Marmer',
    category: 'Meja Dapur',
    dimensions: 'P 280 x L 60 x T 115 cm',
    shortDescription:
      'Meja dapur panjang full keramik motif marmer putih lengkap dengan bak cuci piring stainless, rak tirisan atas, dan 7 pintu kabinet bawah.',
    features: [
      'Sudah termasuk bak cuci piring (wastafel) stainless steel + tirisan',
      'Dilengkapi rak tirisan piring alumunium tepat di atas wastafel',
      'Permukaan meja & dinding belakang keramik marmer tahan air & minyak',
      '7 pintu kabinet bawah luas untuk menyimpan panci dan stok dapur',
    ],
    imageUrl: mejaDapurWastafelUrl,
    isFeatured: true,
  },
  {
    id: 'lemari-set-dapur-menara-marmer',
    name: 'Lemari Set Dapur Menara & Kabinet Marmer',
    category: 'Lemari Set Dapur',
    dimensions: 'P 180 x L 50 x T 205 cm',
    shortDescription:
      'Paket lemari set dapur menyatu: menara rak piring 2 pintu kaca tinggi di kiri dengan kabinet gantung atas, backsplash marmer emas, dan kabinet bawah.',
    features: [
      'Menara lemari tinggi 2 pintu kaca berisi 4 tingkat rak piring',
      'Kabinet gantung 2 pintu atas & meja keramik motif marmer emas',
      'Kabinet bawah 2 pintu kaca dengan rak kawat tarik berkunci',
      'Ukuran & tata letak bisa dipesan custom sesuai luas dapur Anda',
    ],
    imageUrl: lemariSetDapurMenaraUrl,
    galleryImages: [
      { label: 'Tampak Depan', url: lemariSetDapurMenaraUrl },
      { label: 'Tampak Samping', url: '/images/products/lemari-set-dapur-samping.jpg' },
      { label: 'Tampak Belakang', url: '/images/products/lemari-set-dapur-belakang.jpg' },
    ],
    isFeatured: true,
  },
  {
    id: 'lemari-pakaian-1-pintu-meja-rias',
    name: 'Lemari Pakaian 1 Pintu & Meja Rias List Emas',
    category: 'Lemari Pakaian',
    dimensions: 'P 110 x L 50 x T 190 cm',
    shortDescription:
      'Model ringkas untuk kamar minimalis: 1 pintu pakaian tinggi menyatu dengan meja rias cermin, laci berkunci, dan kabinet bawah list emas.',
    features: [
      '1 pintu lemari pakaian tinggi dilengkapi kunci pengaman',
      'Meja rias cermin jernih dengan rak terbuka serbaguna',
      '1 laci tarik dan 1 pintu kabinet bawah berlist emas mewah',
      'Rangka putih bersih anti rayap dengan roda bawah kokoh',
    ],
    imageUrl: lemariPakaian1PintuRiasUrl,
    galleryImages: [
      { label: 'Tampak Depan', url: lemariPakaian1PintuRiasUrl },
      { label: 'Tampak Samping', url: '/images/products/lemari-pakaian-1-pintu-samping.jpg' },
      { label: 'Tampak Belakang', url: '/images/products/lemari-pakaian-1-pintu-belakang.jpg' },
    ],
  },
  {
    id: 'lemari-pakaian-2-pintu-meja-rias',
    name: 'Lemari Pakaian 2 Pintu & Meja Rias List Emas',
    category: 'Lemari Pakaian',
    dimensions: 'P 160 x L 50 x T 190 cm',
    shortDescription:
      'Lemari pakaian 2 pintu panel putih list emas lengkap dengan cermin rias samping, cermin badan ramping di kiri, laci berkunci, dan kabinet bawah.',
    features: [
      '2 pintu pakaian utama berkunci dengan aksen list emas elegan',
      'Menyatu dengan meja rias cermin besar & cermin ramping di sisi kiri',
      'Dilengkapi 1 laci rias berkunci dan pintu kabinet penyimpanan bawah',
      'Roda putar kokoh di bagian bawah untuk kemudahan pindah posisi',
    ],
    imageUrl: lemariPakaian2PintuRiasUrl,
    isFeatured: true,
  },
  {
    id: 'lemari-hias-3-pintu-list-emas',
    name: 'Lemari Hias 3 Pintu Kaca List Emas',
    category: 'Lemari Hias',
    dimensions: 'P 130 x L 42 x T 195 cm',
    shortDescription:
      'Lemari pajangan 3 pintu kaca bening dengan aksen garis emas elegan serta 3 pintu kabinet tertutup di bagian bawah.',
    features: [
      '3 pintu etalase kaca dengan rak kaca bertingkat yang rapi',
      'Aksen list emas simetris di kaca display & 3 pintu kabinet bawah',
      'Setiap pintu dilengkapi handle dan kunci pengaman',
      'Cocok untuk ruang tamu maupun ruang makan keluarga',
    ],
    imageUrl: lemariHias3PintuUrl,
  },
  {
    id: 'rak-serbaguna-2-pintu-6-susun',
    name: 'Rak Serbaguna 2 Pintu Kaca 6 Susun',
    category: 'Rak Alumunium',
    dimensions: 'P 95 x L 40 x T 180 cm',
    shortDescription:
      'Lemari rak kaca tinggi 2 pintu dengan 6 tingkat palang alumunium, praktis untuk menyimpan perlengkapan dapur, bahan makanan, buku, atau tas.',
    features: [
      '2 pintu kaca bening tinggi dengan handle hitam & kunci',
      '6 tingkat susunan rak palang alumunium kuat dan rapi',
      'Bagian kaki bawah dilengkapi lubang ventilasi anti pengap',
      'Anti karat, anti rayap, dan aman dicuci langsung dengan air',
    ],
    imageUrl: rakSerbaguna6SusunUrl,
  },
  {
    id: 'meja-dapur-kompor-marmer-gold',
    name: 'Meja Dapur Kompor Marmer Gold 4 Pintu',
    category: 'Meja Dapur',
    dimensions: 'P 180 x L 52 x T 95 cm',
    shortDescription:
      'Meja dapur bertingkat motif marmer urat emas dengan area khusus kompor gas di kanan, meja racik di kiri, dan 4 pintu kaca rak kawat di bawah.',
    features: [
      'Desain bertingkat khusus dudukan kompor & meja persiapan masak',
      'Top meja & backsplash motif marmer urat emas tahan panas',
      '4 pintu kaca bawah berisi rak kawat ganda & dilengkapi kunci',
      'Rangka alumunium putih anti lapuk terkena cipratan air dapur',
    ],
    imageUrl: mejaDapurKomporUrl,
  },
];
