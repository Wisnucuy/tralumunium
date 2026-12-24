import { useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import type { Product } from '../types';
import { StarRatingDisplay, WhatsAppIcon } from './BrandIcons';

const HERO_SAMPLE_IDS = [
  'lemari-pakaian-1-pintu-meja-rias',
  'lemari-hias-6-pintu-list-emas',
  'rak-piring-3-pintu-keramik-marmer',
  'meja-dapur-wastafel-marmer',
  'lemari-set-dapur-menara-marmer',
] as const;

const AUTO_SLIDE_INTERVAL_MS = 4000;

interface HeroProps {
  averageRating: number;
  totalReviews: number;
  isRatingLoading: boolean;
}

export function Hero({ averageRating, totalReviews, isRatingLoading }: HeroProps) {
  const { products, siteConfig } = useSiteContent();
  const consultationUrl = buildGeneralConsultationWhatsAppUrl(siteConfig.whatsappNumber);

  const heroSamples = useMemo(() => {
    const picked = HERO_SAMPLE_IDS.map((id) => products.find((item) => item.id === id)).filter(
      (item): item is Product => Boolean(item),
    );
    const featured = products.filter((item) => item.isFeatured);
    if (picked.length >= 3) return picked;
    if (featured.length > 0) return featured.slice(0, 5);
    return products.slice(0, 5);
  }, [products]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const totalSlides = heroSamples.length;
  const safeSlideIndex = activeSlide < totalSlides ? activeSlide : 0;
  const activeSample = heroSamples[safeSlideIndex];

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (isPaused || isUserPaused || prefersReducedMotion || totalSlides <= 1) return;

    const intervalId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isPaused, isUserPaused, prefersReducedMotion, totalSlides]);

  const goToPrev = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current !== null) {
      const endX = event.changedTouches[0].clientX;
      const deltaX = touchStartXRef.current - endX;
      if (deltaX > 40) {
        goToNext();
      } else if (deltaX < -40) {
        goToPrev();
      }
      touchStartXRef.current = null;
    }
    setIsPaused(false);
  };

  return (
    <section id="beranda" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="text-[28px] sm:text-4xl lg:text-[40px] font-extrabold tracking-[-0.015em] text-brand-ink leading-[1.24]">
              Lemari &amp; Furnitur Alumunium{' '}
              <span className="text-brand-navy">Rapi, Kokoh &amp; Custom Ukuran.</span>
            </h1>

            <p className="text-[15px] sm:text-[17px] text-brand-muted leading-[1.65] max-w-xl">
              Melayani pembuatan lemari pakaian, lemari hias kaca, rak piring, meja dapur, hingga
              set dapur custom. Bahan anti rayap dan tahan air, siap antar ke Rantau Rasau dan
              sekitarnya.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-lg bg-brand-whatsapp hover:bg-brand-whatsappHover text-white font-bold text-base transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Konsultasi via WhatsApp</span>
              </a>

              <a
                href="#katalog"
                className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg bg-white border-2 border-brand-navy/25 hover:border-brand-royalText text-brand-navy hover:text-brand-royalText font-bold text-base transition-colors"
              >
                <span>Lihat Katalog</span>
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#testimoni"
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-brand-surface border border-slate-200 hover:border-brand-royalText transition-colors"
              >
                {isRatingLoading ? (
                  <span className="text-sm font-medium text-brand-muted">
                    Memuat rating pelanggan...
                  </span>
                ) : totalReviews > 0 ? (
                  <>
                    <StarRatingDisplay rating={averageRating} size="sm" />
                    <div className="text-sm">
                      <span className="font-extrabold text-brand-ink">
                        {averageRating.toFixed(1)}
                      </span>
                      <span className="text-brand-muted">
                        {' '}
                        / 5.0 ({totalReviews} ulasan pelanggan)
                      </span>
                    </div>
                  </>
                ) : (
                  <span className="text-sm font-bold text-brand-navy">
                    Belum ada ulasan • Tulis ulasan pertama
                  </span>
                )}
              </a>

              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-muted">
                <CheckCircle2 className="w-4 h-4 text-brand-whatsapp shrink-0" />
                <span>
                  {siteConfig.address} • WA {siteConfig.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div
              className="relative mx-auto max-w-lg lg:max-w-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-3 -right-3 w-full h-full rounded-xl border border-slate-200 bg-brand-surface -z-10"
              />

              <div className="relative rounded-xl bg-white border border-slate-200 p-3 sm:p-4">
                {totalSlides > 0 && activeSample ? (
                  <>
                    <div
                      role="region"
                      aria-roledescription="carousel"
                      aria-label="Sampel produk unggulan TR Alumunium"
                      className="relative overflow-hidden rounded-lg bg-white border border-slate-100 touch-pan-y"
                      onTouchStart={handleTouchStart}
                      onTouchEnd={handleTouchEnd}
                    >
                      <span className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-md bg-brand-navy text-white text-xs font-bold">
                        {safeSlideIndex + 1} / {totalSlides}
                      </span>

                      <div
                        className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
                        style={{ transform: `translateX(-${safeSlideIndex * 100}%)` }}
                      >
                        {heroSamples.map((sample, index) => (
                          <div
                            key={sample.id}
                            className="w-full shrink-0 aspect-[4/3] p-2 sm:p-4 flex items-center justify-center bg-white"
                          >
                            <img
                              src={sample.imageUrl}
                              alt={`${sample.name} produksi TR Alumunium Rantau Rasau`}
                              width={800}
                              height={600}
                              loading={index === 0 ? 'eager' : 'lazy'}
                              fetchPriority={index === 0 ? 'high' : undefined}
                              draggable={false}
                              className="w-full h-full object-contain select-none"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={goToPrev}
                        aria-label="Sampel lemari sebelumnya"
                        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-lg bg-white hover:bg-brand-surface border border-slate-200 text-brand-navy flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={goToNext}
                        aria-label="Sampel lemari berikutnya"
                        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-lg bg-white hover:bg-brand-surface border border-slate-200 text-brand-navy flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1" aria-label="Pilih sampel lemari">
                        {heroSamples.map((sample, index) => {
                          const isCurrent = index === safeSlideIndex;
                          return (
                            <button
                              key={sample.id}
                              type="button"
                              onClick={() => setActiveSlide(index)}
                              aria-label={`Tampilkan sampel ${index + 1}: ${sample.name}`}
                              aria-current={isCurrent ? 'true' : undefined}
                              className="min-h-[44px] min-w-[32px] px-1 inline-flex items-center justify-center rounded-md"
                            >
                              <span
                                className={`block h-2 rounded-full transition-all ${
                                  isCurrent
                                    ? 'w-7 bg-brand-royalText'
                                    : 'w-2.5 bg-slate-400 hover:bg-slate-600'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsUserPaused((prev) => !prev)}
                        aria-pressed={isUserPaused}
                        aria-label={
                          isUserPaused
                            ? 'Lanjutkan putar otomatis sampel produk'
                            : 'Jeda putar otomatis sampel produk'
                        }
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-slate-200 bg-white hover:bg-brand-surface text-brand-navy text-xs font-bold transition-colors"
                      >
                        {isUserPaused ? (
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{isUserPaused ? 'Putar' : 'Jeda'}</span>
                      </button>
                    </div>

                    <div className="mt-1.5 bg-brand-surface border border-slate-200 rounded-lg px-4 py-3">
                      <p className="text-xs font-bold text-brand-royalText">
                        Model Unggulan • {activeSample.category}
                      </p>
                      <p className="mt-0.5 text-sm sm:text-base font-bold text-brand-ink">
                        {activeSample.name} • Bisa Custom
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="aspect-[4/3] rounded-lg bg-brand-surface border border-slate-100 flex items-center justify-center p-6 text-center">
                    <p className="text-sm font-medium text-brand-muted">
                      Katalog produk sedang diperbarui. Hubungi kami lewat WhatsApp untuk melihat
                      contoh model terbaru.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
