import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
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
  onTestimonialCreated: (newTestimonial: Testimonial) => void;
}

export function TestimonialSection({
  testimonials,
  averageRating,
  totalReviews,
  isLoading,
  onTestimonialCreated,
}: TestimonialSectionProps) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const visibleTestimonials = testimonials.slice(0, visibleCount);
  const remainingCount = Math.max(0, testimonials.length - visibleCount);

  return (
    <section id="testimoni" className="bg-brand-surface py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Seksi + Ringkasan Rating */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-brand-accent text-xs sm:text-sm font-bold uppercase tracking-wider">
              <Quote className="w-4 h-4" />
              <span>Testimoni &amp; Ulasan</span>
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
              Kata Pelanggan TR Alumunium
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
              Ulasan asli dari keluarga dan pelanggan yang telah memesan lemari serta furnitur
              alumunium dari kami.
            </p>
          </div>

          <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-white border border-slate-200 shrink-0 shadow-sm">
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
              <>
                <div>
                  <p className="text-base sm:text-lg font-extrabold text-brand-navy leading-snug">
                    Belum Ada Ulasan
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-brand-muted">
                    Menunggu ulasan pelanggan pertama
                  </p>
                </div>
                <StarRatingDisplay rating={0} size="md" />
              </>
            )}
          </div>
        </div>

        {/* Tata Letak: Daftar Kartu Ulasan + Form Tambah Ulasan */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Daftar Ulasan */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-5">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="h-44 rounded-2xl bg-white border border-slate-200 animate-pulse p-5"
                  />
                ))}
              </div>
            ) : testimonials.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center">
                <p className="text-base font-bold text-brand-ink">Belum ada ulasan yang ditampilkan.</p>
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
                      className="rounded-2xl bg-white border border-slate-200/90 shadow-card p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-base font-extrabold text-brand-ink">
                              {item.customer_name}
                            </h3>
                            {item.product_purchased && (
                              <p className="mt-0.5 text-xs font-bold text-brand-royal">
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

                      <p className="text-xs font-medium text-slate-400">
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
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-xl border border-brand-navy/25 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm transition-colors"
                    >
                      <span>Lihat Ulasan Lainnya ({remainingCount} lagi)</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Kolom Form Kirim Testimoni Tanpa Login */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <TestimonialForm onTestimonialCreated={onTestimonialCreated} />
          </div>
        </div>
      </div>
    </section>
  );
}
