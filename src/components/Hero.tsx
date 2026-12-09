import { useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { products } from '../data/products';
import { siteConfig } from '../data/siteConfig';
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
  const consultationUrl = buildGeneralConsultationWhatsAppUrl();

  const heroSamples = useMemo(() => {
    const picked = HERO_SAMPLE_IDS.map((id) => products.find((item) => item.id === id)).filter(
      (item): item is Product => Boolean(item),
    );
    return picked.length > 0 ? picked : products.slice(0, 5);
  }, []);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const totalSlides = heroSamples.length;
  const safeSlideIndex = activeSlide < totalSlides ? activeSlide : 0;
  const activeSample = heroSamples[safeSlideIndex];

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;

    const intervalId = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [isPaused, totalSlides]);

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
    <section id="beranda" className="relative bg-white overflow-hidden">
      {/* Dekorasi latar lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-royal/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-brand-navy/5 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Kolom Kiri: Headline & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-royal/10 border border-brand-royal/20 text-brand-navy text-xs sm:text-sm font-bold">
              <Sparkles className="w-4 h-4 text-brand-accent shrink-0" />
              <span>Spesialis Furnitur Alumunium • Rantau Rasau</span>
            </div>

            <h1 className="text-[28px] sm:text-4xl lg:text-[40px] font-extrabold tracking-[-0.015em] text-brand-ink leading-[1.28]">
              Lemari &amp; Furnitur Alumunium{' '}
              <span className="text-brand-navy">Rapi, Kokoh &amp; Custom Ukuran.</span>
            </h1>

            <p className="text-[15px] sm:text-[17px] text-brand-muted leading-[1.7] max-w-xl">
              Melayani pembuatan lemari pakaian, lemari hias kaca, rak piring, meja dapur, hingga
              set dapur custom. Dikerjakan rapi dari bahan anti rayap &amp; tahan air, siap antar ke
              Rantau Rasau &amp; sekitarnya.
            </p>

            {/* CTA Utama & Sekunder */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-xl bg-brand-whatsapp hover:bg-brand-whatsappHover text-white font-bold text-base shadow-soft transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Konsultasi via WhatsApp</span>
              </a>

              <a
                href="#katalog"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-white border-2 border-brand-navy/20 hover:border-brand-royal text-brand-navy hover:text-brand-royal font-bold text-base transition-colors"
              >
                <span>Lihat Katalog</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Lencana Rating Dinamis dari Supabase + Ringkasan Kepercayaan */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#testimoni"
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-brand-surface border border-slate-200 hover:border-brand-royal/40 transition-colors"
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
                  <>
                    <StarRatingDisplay rating={5} size="sm" />
                    <div className="text-sm">
                      <span className="font-bold text-brand-navy">Beri Ulasan Pertama Anda</span>
                    </div>
                  </>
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

          {/* Kolom Kanan: Carousel 5 Sampel Lemari + Aksen Geometris Biru Muda */}
          <div className="lg:col-span-6 relative">
            <div
              className="relative mx-auto max-w-lg lg:max-w-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Aksen geometris biru muda halus */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-full h-full rounded-3xl bg-gradient-to-br from-brand-royal/15 via-sky-100 to-brand-navy/10 -z-10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 w-28 h-28 rounded-2xl bg-brand-accent/10 -z-10"
              />

              <div className="relative rounded-3xl bg-white border border-slate-200/80 shadow-soft p-3 sm:p-5">
                {/* Area Carousel Geser + Auto Slide */}
                <div
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Sampel produk unggulan TR Alumunium"
                  className="relative overflow-hidden rounded-2xl bg-white touch-pan-y"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Penanda nomor slide */}
                  <span className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-full bg-brand-navy/85 text-white text-xs font-bold shadow-sm">
                    {safeSlideIndex + 1} / {totalSlides}
                  </span>

                  {/* Track gambar horizontal */}
                  <div
                    className="flex transition-transform duration-500 ease-out"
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
                          loading={index === 0 ? 'eager' : 'lazy'}
                          draggable={false}
                          className="w-full h-full object-contain select-none"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Tombol Geser Kiri & Kanan */}
                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Sampel lemari sebelumnya"
                    className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-brand-navy shadow-sm flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Sampel lemari berikutnya"
                    className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-brand-navy shadow-sm flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Indikator Titik (5 Sampel) */}
                <div
                  className="mt-3 flex items-center justify-center gap-1.5"
                  aria-label="Pilih sampel lemari"
                >
                  {heroSamples.map((sample, index) => {
                    const isCurrent = index === safeSlideIndex;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => setActiveSlide(index)}
                        aria-label={`Tampilkan sampel ${index + 1}: ${sample.name}`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className="p-1 focus:outline-none"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all ${
                            isCurrent
                              ? 'w-7 bg-brand-royal'
                              : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Badge info dinamis mengikuti slide aktif */}
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 bg-brand-surface border border-slate-200/90 rounded-2xl px-4 py-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-royal">
                      Model Unggulan • {activeSample.category}
                    </p>
                    <p className="text-sm sm:text-base font-bold text-brand-ink">
                      {activeSample.name} • Bisa Custom
                    </p>
                  </div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accentHover text-xs font-bold">
                    Anti Rayap • Tahan Air
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
