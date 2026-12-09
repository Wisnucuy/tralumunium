import galeri1Img from '../assets/galeri-1.svg';
import galeri2Img from '../assets/galeri-2.svg';
import galeri3Img from '../assets/galeri-3.svg';
import galeri4Img from '../assets/galeri-4.svg';
import galeri5Img from '../assets/galeri-5.svg';
import galeri6Img from '../assets/galeri-6.svg';
import { resolveGalleryPhoto } from '../lib/productImages';
import type { GalleryItem } from '../types';

/**
 * Galeri foto hasil produk & pemasangan untuk pelanggan.
 * Jika folder src/assets/gallery/ belum diisi foto terpisah, sistem otomatis
 * menampilkan foto produk asli dari src/assets/products/ agar tampilan seragam.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'galeri-lemari-sliding-cermin',
    title: 'Lemari Pakaian 3 Pintu Sliding Cermin',
    location: 'Harapan Makmur, Rantau Rasau',
    imageUrl: resolveGalleryPhoto(
      'galeri-1.jpg',
      'lemari-pakaian-3-pintu-sliding-cermin.jpg',
      galeri1Img,
    ),
  },
  {
    id: 'galeri-lemari-hias-6-pintu',
    title: 'Lemari Hias 6 Pintu Kaca List Emas',
    location: 'Rantau Rasau',
    imageUrl: resolveGalleryPhoto(
      'galeri-2.jpg',
      'lemari-hias-6-pintu-list-emas.jpg',
      galeri2Img,
    ),
  },
  {
    id: 'galeri-rak-piring-marmer',
    title: 'Rak Piring Alumunium 3 Pintu Keramik Marmer',
    location: 'SK 11, Rantau Rasau',
    imageUrl: resolveGalleryPhoto(
      'galeri-3.jpg',
      'rak-piring-3-pintu-keramik-marmer.jpg',
      galeri3Img,
    ),
  },
  {
    id: 'galeri-meja-dapur-wastafel',
    title: 'Meja Dapur Wastafel & Rak Piring Marmer',
    location: 'Rantau Rasau & Sekitarnya',
    imageUrl: resolveGalleryPhoto(
      'galeri-4.jpg',
      'meja-dapur-wastafel-marmer.jpg',
      galeri4Img,
    ),
  },
  {
    id: 'galeri-lemari-set-dapur-menara',
    title: 'Lemari Set Dapur Menara & Kabinet Marmer',
    location: 'Harapan Makmur, Rantau Rasau',
    imageUrl: resolveGalleryPhoto(
      'galeri-5.jpg',
      'lemari-set-dapur-menara-marmer.jpg',
      galeri5Img,
    ),
  },
  {
    id: 'galeri-lemari-pakaian-meja-rias',
    title: 'Lemari Pakaian 2 Pintu & Meja Rias List Emas',
    location: 'Rantau Rasau',
    imageUrl: resolveGalleryPhoto(
      'galeri-6.jpg',
      'lemari-pakaian-2-pintu-meja-rias.jpg',
      galeri6Img,
    ),
  },
];
