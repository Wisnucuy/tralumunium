const uploadedProductPhotos = import.meta.glob<string>(
  '../assets/products/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
);

const uploadedGalleryPhotos = import.meta.glob<string>(
  '../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
);

const uploadedBrandLogos = import.meta.glob<string>(
  '../assets/logo-tr-alumunium.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' },
);

function findAssetByFileName(
  assetsMap: Record<string, string>,
  fileName: string,
): string | undefined {
  const targetSuffix = `/${fileName.toLowerCase()}`;
  const matchedEntry = Object.entries(assetsMap).find(([assetPath]) =>
    assetPath.toLowerCase().endsWith(targetSuffix),
  );
  return matchedEntry?.[1];
}

/**
 * Mengambil foto produk asli dari src/assets/products/ jika tersedia,
 * dan otomatis memakai SVG cadangan jika file foto belum ditempatkan.
 */
export function resolveProductPhoto(fileName: string, fallbackAsset: string): string {
  return findAssetByFileName(uploadedProductPhotos, fileName) ?? fallbackAsset;
}

/**
 * Mengambil foto galeri dari src/assets/gallery/, lalu fallback ke foto produk asli
 * di src/assets/products/, dan terakhir fallback ke ilustrasi SVG lokal.
 */
export function resolveGalleryPhoto(
  galleryFileName: string,
  productFileName: string,
  fallbackAsset: string,
): string {
  return (
    findAssetByFileName(uploadedGalleryPhotos, galleryFileName) ??
    findAssetByFileName(uploadedProductPhotos, productFileName) ??
    fallbackAsset
  );
}

/**
 * Mengambil logo asli src/assets/logo-tr-alumunium.(jpg/png/webp) jika tersedia,
 * atau fallback ke SVG vektor logo resmi TR Alumunium.
 */
export function resolveBrandLogo(fallbackLogo: string): string {
  const firstUploadedLogo = Object.values(uploadedBrandLogos)[0];
  return firstUploadedLogo ?? fallbackLogo;
}
