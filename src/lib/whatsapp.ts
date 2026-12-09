import { siteConfig } from '../data/siteConfig';

/**
 * Membangun tautan WhatsApp resmi TR Alumunium dengan teks ter-encode rapi.
 */
export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Draf pesan otomatis untuk tombol "Tanya Harga via WA" dan modal detail produk.
 */
export function buildProductWhatsAppUrl(productName: string, dimensions: string): string {
  const message = `Halo TR Alumunium, saya melihat website dan tertarik dengan produk *${productName}* (Ukuran: ${dimensions}). Boleh info estimasi harga dan detail pemesanannya?`;
  return buildWhatsAppUrl(message);
}

/**
 * Draf pesan untuk tombol diskusi pesanan custom ukuran/model.
 */
export function buildCustomOrderWhatsAppUrl(): string {
  const message =
    'Halo TR Alumunium, saya ingin konsultasi pemesanan furnitur alumunium custom sesuai ukuran ruangan. Boleh bantu infonya?';
  return buildWhatsAppUrl(message);
}

/**
 * Draf pesan konsultasi umum dari Hero, Navbar, dan Floating WhatsApp.
 */
export function buildGeneralConsultationWhatsAppUrl(): string {
  const message =
    'Halo TR Alumunium, saya melihat website resmi TR Alumunium dan ingin konsultasi produk lemari/furnitur alumunium.';
  return buildWhatsAppUrl(message);
}
