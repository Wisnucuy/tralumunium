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

export const products: Product[] = [
  {
    id: 'lemari-pakaian-3-pintu-sliding-cermin',
    name: 'Lemari Pakaian 3 Pintu Sliding Cermin',
    category: 'Lemari Pakaian',
    dimensions: 'P 160 x L 55 x T 195 cm',
    shortDescription:
      'Lemari 3 pintu geser rangka hitam dengan panel putih dan cermin vertikal di pintu tengah.',
    features: [
      'Pintu geser (sliding) menghemat ruang bukaan di kamar sempit',
      'Rangka alumunium hitam tahan rayap dan bebas karat',
      'Panel ACP putih dengan kaca cermin vertikal di tengah',
      'Roda bawah memudahkan saat menggeser lemari',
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
      'Etalase ruang tamu 6 pintu kaca bening dengan 4 kabinet bawah dan 2 laci tengah berkunci.',
    features: [
      '6 pintu kaca atas berisi 3 tingkat rak kaca beraksen list emas',
      '4 pintu kabinet bawah dan 2 laci tengah berbingkai emas',
      'Kunci pengaman terpasang di setiap pintu dan laci',
      'Rangka alumunium putih tahan lembab untuk pemakaian harian',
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
      'Rak piring dapur 3 pintu dengan meja keramik marmer, rak piring atas, dan rak kawat bawah.',
    features: [
      'Bagian atas 3 pintu kaca berisi susunan rak piring dan gelas',
      'Meja tengah dan dinding belakang keramik motif marmer',
      'Bagian bawah 3 pintu kaca berisi rak kawat tarik',
      'Pintu tertutup rapat menjaga alat makan bebas debu dan tikus',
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
      'Meja dapur panjang motif marmer lengkap dengan bak cuci piring stainless, rak atas, dan 7 pintu.',
    features: [
      'Sudah termasuk bak cuci piring (wastafel) stainless steel beserta tirisan',
      'Rak tirisan piring alumunium tepat di atas area wastafel',
      'Meja dan dinding keramik motif marmer tahan cipratan air dan minyak',
      '7 pintu kabinet bawah untuk menyimpan panci dan perlengkapan masak',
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
      'Set dapur menyatu antara menara rak piring 2 pintu di kiri, kabinet gantung, dan meja bawah.',
    features: [
      'Menara lemari tinggi 2 pintu kaca berisi 4 tingkat rak piring',
      'Kabinet gantung atas dan meja tengah keramik motif marmer emas',
      'Kabinet bawah 2 pintu kaca dengan rak kawat berkunci',
      'Ukuran dan posisi menara dapat dipesan sesuai luas dapur',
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
      'Lemari pakaian 1 pintu tinggi yang menyatu dengan cermin rias, laci berkunci, dan kabinet bawah.',
    features: [
      '1 pintu lemari pakaian tinggi dilengkapi kunci pengaman',
      'Meja rias menyatu dengan cermin dan rak terbuka kecil',
      '1 laci tarik berkunci dan 1 pintu kabinet bawah berlist emas',
      'Dilengkapi 4 roda putar agar mudah digeser saat membersihkan kamar',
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
      'Lemari 2 pintu pakaian berlist emas lengkap dengan cermin rias samping, cermin badan kiri, dan laci.',
    features: [
      '2 pintu pakaian utama berkunci dengan lis emas simetris',
      'Cermin rias di sisi kanan serta cermin tinggi di sisi kiri',
      'Dilengkapi laci rias berkunci dan pintu kabinet bawah',
      'Roda bawah memudahkan perpindahan posisi di kamar tidur',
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
      'Lemari pajangan 3 pintu kaca bening beraksen garis emas dengan 3 pintu kabinet tertutup di bawah.',
    features: [
      '3 pintu etalase kaca dengan rak kaca bertingkat untuk pajangan',
      'Lis emas di bagian kaca atas dan 3 panel pintu bawah',
      'Setiap pintu dilengkapi pegangan dan kunci masing-masing',
      'Ukuran ringkas untuk ruang tamu atau ruang makan',
    ],
    imageUrl: lemariHias3PintuUrl,
  },
  {
    id: 'rak-serbaguna-2-pintu-6-susun',
    name: 'Rak Serbaguna 2 Pintu Kaca 6 Susun',
    category: 'Rak Alumunium',
    dimensions: 'P 95 x L 40 x T 180 cm',
    shortDescription:
      'Lemari rak kaca tinggi 2 pintu dengan 6 tingkat palang alumunium untuk alat dapur, stok, atau buku.',
    features: [
      '2 pintu kaca bening tinggi dengan pegangan hitam dan kunci',
      '6 susunan rak palang alumunium yang kuat menahan beban',
      'Bagian bawah memiliki lubang ventilasi agar tidak pengap',
      'Rangka tahan air sehingga aman dicuci atau diletakkan di area lembab',
    ],
    imageUrl: rakSerbaguna6SusunUrl,
  },
  {
    id: 'meja-dapur-kompor-marmer-gold',
    name: 'Meja Dapur Kompor Marmer Gold 4 Pintu',
    category: 'Meja Dapur',
    dimensions: 'P 180 x L 52 x T 95 cm',
    shortDescription:
      'Meja dapur bertingkat motif marmer urat emas dengan dudukan kompor di kanan dan 4 pintu rak kawat.',
    features: [
      'Area bertingkat memisahkan meja saji dan dudukan kompor 2 tungku',
      'Permukaan dan backsplash keramik marmer urat emas tahan panas',
      '4 pintu kaca bawah berisi rak kawat ganda berkunci',
      'Rangka alumunium putih tahan air dan bebas keropos',
    ],
    imageUrl: mejaDapurKomporUrl,
  },
];
