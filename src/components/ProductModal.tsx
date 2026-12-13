import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Ruler, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildProductWhatsAppUrl } from '../lib/whatsapp';
import type { Product, ProductGalleryImage } from '../types';
import { WhatsAppIcon } from './BrandIcons';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { siteConfig } = useSiteContent();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const images: ProductGalleryImage[] =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [{ label: 'Tampak Depan', url: product.imageUrl }];

  const safeIndex = activeImageIndex < images.length ? activeImageIndex : 0;
  const activeImage = images[safeIndex];
  const hasMultipleAngles = images.length > 1;
  const waUrl = buildProductWhatsAppUrl(
    product.name,
    product.dimensions,
    siteConfig.whatsappNumber,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/75"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-white shadow-2xl border border-slate-200"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="sticky top-3 float-right mr-3 mt-3 z-10 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg bg-white border border-slate-200 text-brand-ink hover:bg-brand-surface transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-brand-surface p-4 sm:p-6 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-200">
            <div className="relative rounded-lg bg-white border border-slate-200 p-3">
              {hasMultipleAngles && (
                <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-brand-navy text-white text-[11px] font-bold">
                  {activeImage.label}
                </span>
              )}
              <img
                src={activeImage.url}
                alt={`${product.name} - ${activeImage.label}`}
                width={800}
                height={600}
                onError={(event) => {
                  if (event.currentTarget.src !== product.imageUrl) {
                    event.currentTarget.src = product.imageUrl;
                  }
                }}
                className="w-full aspect-[4/3] md:aspect-square object-contain rounded-lg bg-white"
              />
            </div>

            {hasMultipleAngles && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {images.map((angle, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={angle.label}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      aria-pressed={isActive}
                      className={`rounded-lg p-1.5 border text-center transition-colors flex flex-col items-center gap-1 ${
                        isActive
                          ? 'border-brand-royalText bg-white ring-1 ring-brand-royalText text-brand-navy'
                          : 'border-slate-200 bg-white text-brand-muted hover:border-brand-royalText/50'
                      }`}
                    >
                      <img
                        src={angle.url}
                        alt={`${product.name} - ${angle.label}`}
                        width={800}
                        height={600}
                        onError={(event) => {
                          if (event.currentTarget.src !== product.imageUrl) {
                            event.currentTarget.src = product.imageUrl;
                          }
                        }}
                        className="w-full aspect-[4/3] object-contain rounded-md bg-white"
                      />
                      <span className="text-[11px] font-bold leading-tight">{angle.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="md:col-span-7 p-5 sm:p-7 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-brand-surface border border-slate-200 text-brand-navy text-xs font-bold">
                  {product.category}
                </span>
                {product.isFeatured && (
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-brand-accent text-white text-xs font-bold">
                    Model Favorit
                  </span>
                )}
              </div>

              <h3
                id="product-modal-title"
                className="mt-3 text-2xl font-extrabold text-brand-ink leading-tight"
              >
                {product.name}
              </h3>

              <div className="mt-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-brand-surface border border-slate-200 text-sm font-bold text-brand-navy">
                <Ruler className="w-4 h-4 text-brand-royalText shrink-0" aria-hidden="true" />
                <span>Dimensi Standar: {product.dimensions}</span>
              </div>
            </div>

            <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed">
              {product.shortDescription}
            </p>

            <div>
              <h4 className="text-sm font-extrabold text-brand-navy">
                Fitur &amp; Spesifikasi Material
              </h4>
              <ul className="mt-2.5 space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[15px] text-brand-ink">
                    <CheckCircle2
                      className="w-4 h-4 text-brand-whatsapp shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-brand-surface border border-slate-200 p-4 text-sm text-brand-navy leading-relaxed">
              <strong className="font-bold">Tersedia Layanan Custom:</strong> Ukuran panjang/tinggi,
              jumlah pintu, pilihan kaca (bening/buram/cermin), warna list emas/silver/hitam,
              hingga tambahan kunci atau roda bisa disesuaikan dengan kebutuhan ruangan Anda.
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-base transition-colors flex-1 text-center"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Tanya Harga / Pesan via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
