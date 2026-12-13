import { supabase } from './supabase';

const STORAGE_BUCKET = 'product-images';
const MAX_INPUT_BYTES = 15 * 1024 * 1024;
const MAX_OUTPUT_DIMENSION = 1200;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

async function compressImageToJpegBlob(file: File): Promise<Blob> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Format gambar harus JPG, PNG, atau WebP.');
  }

  if (file.size > MAX_INPUT_BYTES) {
    throw new Error('Ukuran file terlalu besar (maksimal 15 MB).');
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const imageEl = new Image();
      imageEl.onload = () => resolve(imageEl);
      imageEl.onerror = () => reject(new Error('File foto tidak dapat dibaca. Coba pilih foto lain.'));
      imageEl.src = objectUrl;
    });

    const ratio = Math.min(1, MAX_OUTPUT_DIMENSION / Math.max(img.width, img.height));
    const targetWidth = Math.max(1, Math.round(img.width * ratio));
    const targetHeight = Math.max(1, Math.round(img.height * ratio));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Perangkat tidak mendukung pengolahan gambar otomatis.');
    }

    context.fillStyle = '#FFFFFF';
    context.fillRect(0, 0, targetWidth, targetHeight);
    context.drawImage(img, 0, 0, targetWidth, targetHeight);

    const blob = await new Promise<Blob | null>((resolve) => {
      canvas.toBlob((result) => resolve(result), 'image/jpeg', 0.84);
    });

    if (!blob) {
      throw new Error('Gagal memproses gambar sebelum diunggah.');
    }

    return blob;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadProductImageFile(file: File, folder = 'katalog'): Promise<string> {
  if (!supabase) {
    throw new Error('Koneksi Supabase belum aktif di pengaturan website.');
  }

  const compressedBlob = await compressImageToJpegBlob(file);
  const safeBaseName = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'produk';

  const filePath = `${folder}/${Date.now()}-${safeBaseName}.jpg`;

  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, compressedBlob, {
      contentType: 'image/jpeg',
      cacheControl: '31536000',
      upsert: false,
    });

  if (uploadError) {
    const rawMsg = uploadError.message.toLowerCase();
    if (rawMsg.includes('bucket') || rawMsg.includes('not found')) {
      throw new Error(
        "Tempat penyimpanan foto ('product-images') belum dibuat di Supabase. Jalankan ulang file supabase/schema.sql di SQL Editor Supabase.",
      );
    }
    if (rawMsg.includes('row-level security') || rawMsg.includes('policy') || rawMsg.includes('unauthorized')) {
      throw new Error('Sesi masuk admin belum memiliki izin unggah foto. Coba keluar lalu masuk ulang.');
    }
    throw new Error(`Gagal mengunggah foto: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl) {
    throw new Error('Foto terunggah tetapi tautan gambar tidak dapat diambil.');
  }

  return data.publicUrl;
}
