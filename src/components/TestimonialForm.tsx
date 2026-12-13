import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send, Star } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { submitTestimonial } from '../lib/supabase';
import type { Testimonial } from '../types';

const COOLDOWN_STORAGE_KEY = 'tr_alumunium_testimonial_last_submit_at';
const COOLDOWN_DURATION_MS = 5 * 60 * 1000; // 5 menit

const RATING_LABELS: Record<number, string> = {
  1: 'Kurang Memuaskan',
  2: 'Cukup',
  3: 'Baik',
  4: 'Sangat Baik',
  5: 'Sangat Memuaskan',
};

function getRemainingCooldownMs(): number {
  try {
    const raw = window.localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const lastSubmitAt = Number(raw);
    if (!Number.isFinite(lastSubmitAt)) return 0;
    const elapsed = Date.now() - lastSubmitAt;
    return Math.max(0, COOLDOWN_DURATION_MS - elapsed);
  } catch {
    return 0;
  }
}

function recordSubmitCooldown(): void {
  try {
    window.localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
  } catch {
    // Abaikan jika browser membatasi localStorage
  }
}

function formatRemainingTime(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (minutes > 0) {
    return `${minutes} menit ${seconds > 0 ? `${seconds} detik` : ''}`.trim();
  }
  return `${seconds} detik`;
}

interface TestimonialFormProps {
  onTestimonialCreated: (newTestimonial: Testimonial) => void;
}

export function TestimonialForm({ onTestimonialCreated }: TestimonialFormProps) {
  const { products } = useSiteContent();
  const [customerName, setCustomerName] = useState('');
  const [productPurchased, setProductPurchased] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  // Field honeypot anti-spam tersembunyi via CSS
  const [honeypot, setHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [cooldownMs, setCooldownMs] = useState<number>(() => getRemainingCooldownMs());

  useEffect(() => {
    if (cooldownMs <= 0) return;
    const intervalId = window.setInterval(() => {
      const remaining = getRemainingCooldownMs();
      setCooldownMs(remaining);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [cooldownMs]);

  const trimmedCommentLength = comment.trim().length;
  const activeRating = hoveredRating ?? rating;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // Gagalkan diam-diam tanpa memanggil Supabase saat bot mengisi honeypot
    if (honeypot.trim().length > 0) {
      setCustomerName('');
      setProductPurchased('');
      setRating(5);
      setComment('');
      setHoneypot('');
      setSuccessMessage('Terima kasih! Ulasan Anda telah diterima.');
      return;
    }

    const remaining = getRemainingCooldownMs();
    if (remaining > 0) {
      setCooldownMs(remaining);
      setErrorMessage(
        `Anda baru saja mengirim ulasan. Mohon tunggu ${formatRemainingTime(remaining)} lagi sebelum mengirim ulasan baru.`,
      );
      return;
    }

    const trimmedName = customerName.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2 || trimmedName.length > 60) {
      setErrorMessage('Nama wajib diisi antara 2 sampai 60 karakter.');
      return;
    }

    if (rating < 1 || rating > 5) {
      setErrorMessage('Silakan pilih rating bintang 1 sampai 5.');
      return;
    }

    if (trimmedComment.length < 10 || trimmedComment.length > 500) {
      setErrorMessage('Komentar ulasan wajib diisi antara 10 sampai 500 karakter.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitTestimonial({
        customer_name: trimmedName,
        product_purchased: productPurchased || null,
        rating,
        comment: trimmedComment,
      });

      recordSubmitCooldown();
      setCooldownMs(COOLDOWN_DURATION_MS);
      onTestimonialCreated(result.item);

      setCustomerName('');
      setProductPurchased('');
      setRating(5);
      setComment('');
      setSuccessMessage(
        'Terima kasih! Ulasan Anda berhasil dikirim dan langsung tampil di halaman ini.',
      );
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Maaf, terjadi kendala saat mengirim ulasan. Silakan coba lagi sebentar.';
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-7">
      <div>
        <h3 className="text-xl font-extrabold text-brand-ink">Tulis Ulasan Anda</h3>
        <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
          Sudah pernah memesan di TR Alumunium? Bagikan pengalaman Anda tanpa perlu login.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="company_website">Website</label>
          <input
            id="company_website"
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="customer_name" className="block text-sm font-bold text-brand-ink mb-1.5">
            Nama Lengkap / Panggilan <span className="text-brand-accent">*</span>
          </label>
          <input
            id="customer_name"
            name="customer_name"
            type="text"
            required
            minLength={2}
            maxLength={60}
            placeholder="Masukkan nama Anda"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
          />
        </div>

        <div>
          <label
            htmlFor="product_purchased"
            className="block text-sm font-bold text-brand-ink mb-1.5"
          >
            Produk yang Dipesan <span className="text-xs font-normal text-brand-muted">(Opsional)</span>
          </label>
          <select
            id="product_purchased"
            name="product_purchased"
            value={productPurchased}
            onChange={(event) => setProductPurchased(event.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-[15px] text-brand-ink focus:border-brand-royalText"
          >
            <option value="">-- Pilih produk (opsional) --</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value="Pesanan Custom">Pesanan Custom</option>
          </select>
        </div>

        <div>
          <span className="block text-sm font-bold text-brand-ink mb-1.5">
            Rating Kepuasan <span className="text-brand-accent">*</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="radiogroup"
              aria-label="Pilih rating bintang 1 sampai 5"
              className="inline-flex items-center gap-1"
              onMouseLeave={() => setHoveredRating(null)}
            >
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isActive = starValue <= activeRating;
                return (
                  <button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={rating === starValue}
                    aria-label={`${starValue} bintang - ${RATING_LABELS[starValue]}`}
                    onMouseEnter={() => setHoveredRating(starValue)}
                    onClick={() => setRating(starValue)}
                    className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg hover:bg-amber-50 transition-colors"
                  >
                    <Star
                      className={`w-7 h-7 transition-colors ${
                        isActive
                          ? 'fill-brand-gold text-amber-700'
                          : 'fill-slate-100 text-slate-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <span className="text-sm font-semibold text-brand-navy">
              {rating}/5: {RATING_LABELS[activeRating]}
            </span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="comment" className="block text-sm font-bold text-brand-ink">
              Komentar Singkat <span className="text-brand-accent">*</span>
            </label>
            <span
              className={`text-xs font-medium ${
                trimmedCommentLength > 500 ? 'text-red-700' : 'text-brand-muted'
              }`}
            >
              {trimmedCommentLength}/500
            </span>
          </div>
          <textarea
            id="comment"
            name="comment"
            rows={4}
            required
            minLength={10}
            maxLength={500}
            placeholder="Ceritakan pengalaman Anda dengan hasil rakit atau pelayanan kami"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText resize-y"
          />
          <p className="mt-1 text-xs text-brand-muted">Minimal 10 karakter.</p>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3.5 text-sm text-red-700"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800"
          >
            <CheckCircle2
              className="w-4 h-4 shrink-0 mt-0.5 text-brand-whatsapp"
              aria-hidden="true"
            />
            <span>{successMessage}</span>
          </div>
        )}

        {cooldownMs > 0 && !successMessage && !errorMessage && (
          <p className="text-xs font-medium text-brand-muted">
            Jeda anti-spam aktif: Anda dapat mengirim ulasan berikutnya dalam{' '}
            {formatRemainingTime(cooldownMs)}.
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || cooldownMs > 0}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-5 rounded-lg bg-brand-accent hover:bg-brand-accentHover disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold text-base transition-colors"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin motion-reduce:animate-none" />
              <span>Mengirim...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Kirim Testimoni</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
