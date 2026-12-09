import galeri1Img from '../assets/galeri-1.svg';
import galeri2Img from '../assets/galeri-2.svg';
import galeri3Img from '../assets/galeri-3.svg';
import galeri4Img from '../assets/galeri-4.svg';
import galeri5Img from '../assets/galeri-5.svg';
import galeri6Img from '../assets/galeri-6.svg';
import type { GalleryItem } from '../types';

/**
 * Galeri foto hasil pemasangan di rumah pelanggan.
 * Ganti import gambar di atas dengan foto asli hasil pemasangan TR Alumunium saat tersedia.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'galeri-lemari-pakaian-3-pintu',
    title: 'Pemasangan Lemari Pakaian 3 Pintu Cermin',
    location: 'Harapan Makmur, Rantau Rasau',
    imageUrl: galeri1Img,
  },
  {
    id: 'galeri-lemari-hias-ruang-tamu',
    title: 'Lemari Hias Kaca List Emas Ruang Tamu',
    location: 'Rantau Rasau',
    imageUrl: galeri2Img,
  },
  {
    id: 'galeri-rak-piring-dapur',
    title: 'Rak Piring Alumunium 3 Pintu Anti Tikus',
    location: 'SK 11, Rantau Rasau',
    imageUrl: galeri3Img,
  },
  {
    id: 'galeri-meja-kompor-keramik',
    title: 'Meja Kompor Keramik & Ruang Tabung Gas',
    location: 'Rantau Rasau & Sekitarnya',
    imageUrl: galeri4Img,
  },
  {
    id: 'galeri-set-dapur-navy-putih',
    title: 'Lemari Set Dapur Custom Navy & Putih',
    location: 'Harapan Makmur, Rantau Rasau',
    imageUrl: galeri5Img,
  },
  {
    id: 'galeri-lemari-sliding-minimalis',
    title: 'Lemari Pakaian 2 Pintu Sliding Kamar Minimalis',
    location: 'Rantau Rasau',
    imageUrl: galeri6Img,
  },
];
