import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import heroLemariImg from '../assets/hero-lemari-unggulan.svg';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { StarRatingDisplay, WhatsAppIcon } from './BrandIcons';

interface HeroProps {
  averageRating: number;
  totalReviews: number;
  isRatingLoading: boolean;
}

export function Hero({ averageRating, totalReviews, isRatingLoading }: HeroProps) {
  const consultationUrl = buildGeneralConsultationWhatsAppUrl();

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

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-brand-ink leading-[1.2]">
              Lemari &amp; Furnitur Alumunium{' '}
              <span className="text-brand-navy">Rapi, Kokoh, dan Bisa Custom Ukuran.</span>
            </h1>

            <p className="text-[16px] sm:text-lg text-brand-muted leading-relaxed max-w-xl">
              Melayani pembuatan lemari pakaian, lemari hias kaca, rak piring alumunium, meja
              dapur, hingga lemari set dapur untuk rumah Anda. Material anti rayap, anti karat,
              dan bisa menyesuaikan ukuran ruangan di Rantau Rasau &amp; sekitarnya.
            </p>

            {/* CTA Utama & Sekunder */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-base shadow-soft transition-all hover:-translate-y-0.5"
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
                ) : (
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
                )}
              </a>

              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-muted">
                <CheckCircle2 className="w-4 h-4 text-brand-whatsapp shrink-0" />
                <span>Bengkel Lokal SK 11 Harapan Makmur</span>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Foto Lemari Utama + Aksen Geometris Biru Muda */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Aksen geometris biru muda halus */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-full h-full rounded-3xl bg-gradient-to-br from-brand-royal/15 via-sky-100 to-brand-navy/10 -z-10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 w-28 h-28 rounded-2xl bg-brand-accent/10 -z-10"
              />

              <div className="relative rounded-3xl bg-white border border-slate-200/80 shadow-soft p-3 sm:p-4">
                <img
                  src={heroLemariImg}
                  alt="Lemari pakaian alumunium 3 pintu cermin unggulan produksi TR Alumunium Rantau Rasau"
                  loading="eager"
                  className="w-full h-auto rounded-2xl object-cover bg-brand-surface"
                />

                {/* Badge info ringan di sudut gambar (tanpa harga) */}
                <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-2 bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl px-4 py-3 shadow-card">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-royal">
                      Model Unggulan
                    </p>
                    <p className="text-sm sm:text-base font-bold text-brand-ink">
                      Lemari 3 Pintu Cermin &amp; Pesanan Custom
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
