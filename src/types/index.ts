export type ProductCategory =
  | 'Lemari Pakaian'
  | 'Lemari Hias'
  | 'Rak Alumunium'
  | 'Meja Dapur'
  | 'Lemari Set Dapur';

export interface ProductGalleryImage {
  label: string;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  dimensions: string; // Contoh: "P 150 x L 50 x T 190 cm"
  shortDescription: string;
  features: string[];
  imageUrl: string;
  galleryImages?: ProductGalleryImage[];
  isFeatured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  location?: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  product_purchased: string | null;
  rating: number; // 1 - 5
  comment: string;
  created_at: string;
}
