import { siteConfig } from '../data/siteConfig';

export function normalizeWhatsAppInput(rawInput: string): { number: string; display: string } {
  const digitsOnly = rawInput.replace(/\D/g, '');
  if (!digitsOnly) {
    return { number: siteConfig.whatsappNumber, display: siteConfig.whatsappDisplay };
  }

  let international = digitsOnly;
  if (digitsOnly.startsWith('0')) {
    international = `62${digitsOnly.slice(1)}`;
  } else if (digitsOnly.startsWith('8')) {
    international = `62${digitsOnly}`;
  }

  const localDisplayRaw = international.startsWith('62')
    ? `0${international.slice(2)}`
    : international;

  const formattedDisplay =
    localDisplayRaw.length >= 10
      ? localDisplayRaw.replace(/^(\d{4})(\d{4})(\d+)$/, '$1 $2 $3')
      : localDisplayRaw;

  return {
    number: international,
    display: formattedDisplay,
  };
}

export function buildWhatsAppUrl(message: string, whatsappNumber?: string): string {
  const targetNumber = (whatsappNumber ?? siteConfig.whatsappNumber).replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${targetNumber}?text=${encodedMessage}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  dimensions: string,
  whatsappNumber?: string,
): string {
  const message = `Halo TR Alumunium, saya melihat website dan tertarik dengan produk *${productName}* (Ukuran: ${dimensions}). Boleh info estimasi harga dan detail pemesanannya?`;
  return buildWhatsAppUrl(message, whatsappNumber);
}

export function buildCustomOrderWhatsAppUrl(whatsappNumber?: string): string {
  const message =
    'Halo TR Alumunium, saya ingin konsultasi pemesanan furnitur alumunium custom sesuai ukuran ruangan. Boleh bantu infonya?';
  return buildWhatsAppUrl(message, whatsappNumber);
}

export function buildGeneralConsultationWhatsAppUrl(whatsappNumber?: string): string {
  const message =
    'Halo TR Alumunium, saya melihat website resmi TR Alumunium dan ingin konsultasi produk lemari/furnitur alumunium.';
  return buildWhatsAppUrl(message, whatsappNumber);
}
