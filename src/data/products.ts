import lemariPakaian3PintuImg from '../assets/lemari-pakaian-3-pintu.svg';
import lemariPakaianSlidingImg from '../assets/lemari-pakaian-2-pintu-sliding.svg';
import lemariHiasEmasImg from '../assets/lemari-hias-kaca-list-emas.svg';
import lemariHiasMinimalisImg from '../assets/lemari-hias-minimalis.svg';
import rakPiring3SusunImg from '../assets/rak-piring-alumunium-3-susun.svg';
import rakSepatuSerbagunaImg from '../assets/rak-sepatu-serbaguna.svg';
import mejaDapurKomporImg from '../assets/meja-dapur-kompor.svg';
import mejaDapurPersiapanImg from '../assets/meja-dapur-persiapan.svg';
import lemariSetDapurGantungImg from '../assets/lemari-set-dapur-gantung.svg';
import lemariSetDapurLImg from '../assets/lemari-set-dapur-l.svg';
import type { Product, ProductCategory } from '../types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Lemari Pakaian',
  'Lemari Hias',
  'Rak Alumunium',
  'Meja Dapur',
  'Lemari Set Dapur',
];

/**
 * Daftar produk katalog TR Alumunium.
 * Untuk mengganti foto dengan foto asli produk bengkel:
 * 1. Letakkan file gambar (.jpg/.webp/.png) di folder src/assets/
 * 2. Ubah baris `import ... from '../assets/...'` di bagian atas file ini.
 */
export const products: Product[] = [
  {
    id: 'lemari-pakaian-3-pintu-cermin',
    name: 'Lemari Pakaian 3 Pintu Cermin',
    category: 'Lemari Pakaian',
    dimensions: 'P 150 x L 50 x T 190 cm',
    shortDescription:
      'Lemari pakaian 3 pintu dengan cermin penuh di tengah, ruang gantung baju panjang, dan rak lipat rapi.',
    features: [
      'Rangka alumunium tebal anti rayap & anti lembab',
      'Panel ACP berkualitas & kaca cermin jernih',
      'Dilengkapi kunci pengaman tiap pintu',
      'Roda bawah kokoh sehingga mudah digeser saat bersih-bersih',
    ],
    imageUrl: lemariPakaian3PintuImg,
    isFeatured: true,
  },
  {
    id: 'lemari-pakaian-2-pintu-sliding',
    name: 'Lemari Pakaian 2 Pintu Sliding',
    category: 'Lemari Pakaian',
    dimensions: 'P 120 x L 52 x T 190 cm',
    shortDescription:
      'Hemat ruang dengan pintu geser halus, cocok untuk kamar minimalis agar akses tetap lega.',
    features: [
      'Rel pintu sliding ringan dan tidak mudah macet',
      'Kombinasi kaca es modern dan panel ACP',
      'Sekat gantung dan ambalan susun kuat',
      'Tersedia pilihan warna rangka silver, putih, atau hitam',
    ],
    imageUrl: lemariPakaianSlidingImg,
  },
  {
    id: 'lemari-hias-kaca-list-emas',
    name: 'Lemari Hias Kaca List Emas',
    category: 'Lemari Hias',
    dimensions: 'P 120 x L 42 x T 185 cm',
    shortDescription:
      'Etalase pajangan ruang tamu dengan aksen list emas elegan untuk koleksi piring hias, piala, maupun tas.',
    features: [
      'Profil alumunium list emas mewah & tahan pudar',
      'Kaca bening tebal dengan ambalan kaca rapi',
      'Kabinet bawah tertutup untuk penyimpanan ekstra',
      'Kunci pintu presisi agar koleksi tetap aman dari debu',
    ],
    imageUrl: lemariHiasEmasImg,
    isFeatured: true,
  },
  {
    id: 'lemari-hias-2-pintu-minimalis',
    name: 'Lemari Hias 2 Pintu Minimalis',
    category: 'Lemari Hias',
    dimensions: 'P 90 x L 40 x T 180 cm',
    shortDescription:
      'Desain bersih dan ringkas untuk sudut ruang tamu atau ruang makan tanpa memakan banyak tempat.',
    features: [
      'Kaca display bening dengan jarak rak seimbang',
      'Rangka alumunium kokoh anti karat & anti keropos',
      'Laci/kabinet bawah serbaguna',
      'Bisa request tambahan cermin bagian belakang',
    ],
    imageUrl: lemariHiasMinimalisImg,
  },
  {
    id: 'rak-piring-alumunium-3-pintu',
    name: 'Rak Piring Alumunium 3 Pintu',
    category: 'Rak Alumunium',
    dimensions: 'P 120 x L 45 x T 175 cm',
    shortDescription:
      'Rak piring & lauk dapur 3 pintu yang higienis, anti tikus, serta mudah dilap dan dibersihkan.',
    features: [
      'Bagian atas kaca tertutup rapat bebas debu',
      'Tatakan tengah keramik tahan panas & anti air',
      'Sirkulasi udara rapi di bagian bawah',
      'Kaki/roda kokoh untuk beban peralatan makan keluarga',
    ],
    imageUrl: rakPiring3SusunImg,
    isFeatured: true,
  },
  {
    id: 'rak-sepatu-kaca-5-susun',
    name: 'Rak Sepatu & Serbaguna 5 Susun',
    category: 'Rak Alumunium',
    dimensions: 'P 90 x L 36 x T 145 cm',
    shortDescription:
      'Rak penyimpanan sepatu atau barang rumah tangga berpenutup kaca agar teras rumah selalu tampak rapi.',
    features: [
      '5 susun rak alumunium mudah dicuci',
      'Pintu kaca bersih dengan lubang ventilasi anti pengap',
      'Tahan hujan ringan dan kelembaban teras',
      'Jumlah susunan dapat disesuaikan pesanan',
    ],
    imageUrl: rakSepatuSerbagunaImg,
  },
  {
    id: 'meja-dapur-kompor-3-pintu',
    name: 'Meja Dapur Kompor 3 Pintu',
    category: 'Meja Dapur',
    dimensions: 'P 150 x L 52 x T 82 cm',
    shortDescription:
      'Meja kompor keramik lengkap dengan tempat penyimpanan tabung gas dan ruang wajan/panci di bagian bawah.',
    features: [
      'Permukaan keramik kuat menahan panas kompor 2 tungku',
      'Kompartemen khusus tabung gas dengan kisi ventilasi',
      'Rangka alumunium anti lapuk meski terkena cipratan air',
      'Lubang selang gas rapi & aman',
    ],
    imageUrl: mejaDapurKomporImg,
    isFeatured: true,
  },
  {
    id: 'meja-dapur-persiapan-2-laci',
    name: 'Meja Dapur Persiapan 2 Laci',
    category: 'Meja Dapur',
    dimensions: 'P 120 x L 55 x T 82 cm',
    shortDescription:
      'Meja racik dapur serbaguna dengan dua laci sendok/bumbu dan dua pintu kabinet penyimpanan.',
    features: [
      'Top meja keramik tebal mudah dibersihkan',
      '2 laci tarik halus untuk alat makan & bumbu',
      'Kabinet bawah luas dan anti rayap',
      'Tinggi nyaman untuk aktivitas memasak harian',
    ],
    imageUrl: mejaDapurPersiapanImg,
  },
  {
    id: 'lemari-set-dapur-atas-bawah',
    name: 'Lemari Set Dapur Atas & Bawah',
    category: 'Lemari Set Dapur',
    dimensions: 'P 200 x L 50 x T 210 cm (Custom)',
    shortDescription:
      'Paket kitchen set alumunium kabinet gantung dan meja bawah agar dapur terlihat modern, rapi, dan awet.',
    features: [
      'Material full alumunium & panel ACP tahan air dan uap masak',
      'Kombinasi warna biru navy, putih, atau motif kayu sesuai selera',
      'Pengukuran langsung ke lokasi area Rantau Rasau',
      'Engsel kokoh & kaca buram/bening pilihan',
    ],
    imageUrl: lemariSetDapurGantungImg,
    isFeatured: true,
  },
  {
    id: 'lemari-set-dapur-model-l',
    name: 'Lemari Set Dapur Sudut Model L',
    category: 'Lemari Set Dapur',
    dimensions: 'Custom Menyesuaikan Luas Dapur',
    shortDescription:
      'Solusi kitchen set sudut lengkap dengan lemari tinggi penyimpanan barang kering agar dapur makin lega.',
    features: [
      'Desain mengikuti bentuk sudut & posisi wastafel dapur',
      'Tahan rayap, tahan jamur, dan tidak melengkung',
      'Finishing presisi rapi dari tim bengkel TR Alumunium',
      'Gratis konsultasi denah & sketsa ukuran awal',
    ],
    imageUrl: lemariSetDapurLImg,
  },
];
