import { useState } from 'react';
import { AlertCircle, ChevronDown, RefreshCw } from 'lucide-react';
import type { Testimonial } from '../types';
import { StarRatingDisplay } from './BrandIcons';
import { TestimonialForm } from './TestimonialForm';

const INITIAL_VISIBLE_COUNT = 6;
const LOAD_MORE_STEP = 6;

function formatTestimonialDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

interface TestimonialSectionProps {
  testimonials: Testimonial[];
  averageRating: number;
  totalReviews: number;
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  onTestimonialCreated: (newTestimonial: Testimonial) => void;
}

export function TestimonialSection({
  testimonials,
  averageRating,
  totalReviews,
  isLoading,
  errorMessage,
  onRetry,
  onTestimonialCreated,
}: TestimonialSectionProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const visibleTestimonials = testimonials.slice(0, visibleCount);
  const remainingCount = Math.max(0, testimonials.length - visibleCount);

  return (
    <section id="testimoni" className="bg-brand-surface py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
              Kata Pelanggan TR Alumunium
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
              Ulasan asli dari keluarga dan pelanggan yang telah memesan lemari serta furnitur
              alumunium dari kami.
            </p>
          </div>

          <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-xl bg-white border border-slate-200 shrink-0">
            {totalReviews > 0 ? (
              <>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-navy leading-none">
                    {averageRating.toFixed(1)}
                    <span className="text-base font-bold text-brand-muted"> / 5.0</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold text-brand-muted">
                    Berdasarkan {totalReviews} ulasan
                  </p>
                </div>
                <StarRatingDisplay rating={averageRating} size="md" />
              </>
            ) : (
              <div>
                <p className="text-base sm:text-lg font-extrabold text-brand-navy leading-snug">
                  Belum Ada Ulasan
                </p>
                <p className="mt-0.5 text-xs font-semibold text-brand-muted">
                  Menunggu ulasan pelanggan pertama
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 xl:col-span-8 space-y-5">
            {isLoading ? (
              <div role="status" aria-live="polite" className="space-y-4">
                <p className="text-sm font-medium text-brand-muted">
                  Memuat ulasan pelanggan...
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="h-44 rounded-xl bg-white border border-slate-200 animate-pulse motion-reduce:animate-none p-5"
                    />
                  ))}
                </div>
              </div>
            ) : errorMessage ? (
              <div
                role="alert"
                className="rounded-xl bg-white border border-red-200 p-6 sm:p-8 text-center space-y-3"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-red-50 text-red-700">
                  <AlertCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-base font-bold text-brand-ink">Gagal Memuat Ulasan</p>
                <p className="text-sm text-brand-muted max-w-md mx-auto">{errorMessage}</p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-navy hover:bg-brand-royalText text-white font-bold text-sm transition-colors"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Coba Muat Ulang</span>
                </button>
              </div>
            ) : testimonials.length === 0 ? (
              <div className="rounded-xl bg-white border border-slate-200 p-8 text-center">
                <p className="text-base font-bold text-brand-ink">
                  Belum ada ulasan yang ditampilkan.
                </p>
                <p className="mt-1 text-sm text-brand-muted">
                  Jadilah pelanggan pertama yang membagikan pengalaman Anda melalui formulir di
                  samping.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {visibleTestimonials.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-base font-extrabold text-brand-ink">
                              {item.customer_name}
                            </h3>
                            {item.product_purchased && (
                              <p className="mt-0.5 text-xs font-bold text-brand-royalText">
                                {item.product_purchased}
                              </p>
                            )}
                          </div>
                          <StarRatingDisplay rating={item.rating} size="sm" />
                        </div>

                        <p className="mt-3 text-[15px] text-brand-muted leading-relaxed">
                          {`"${item.comment.trim()}"`}
                        </p>
                      </div>

                      <p className="text-xs font-medium text-brand-muted">
                        {formatTestimonialDate(item.created_at)}
                      </p>
                    </article>
                  ))}
                </div>

                {remainingCount > 0 && (
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + LOAD_MORE_STEP)}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-lg border border-brand-navy/25 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm transition-colors"
                    >
                      <span>Lihat Ulasan Lainnya ({remainingCount} lagi)</span>
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <TestimonialForm onTestimonialCreated={onTestimonialCreated} />
          </div>
        </div>
      </div>
    </section>
  );
}
