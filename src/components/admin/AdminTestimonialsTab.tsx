import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  deleteAdminTestimonial,
  fetchAdminTestimonials,
  setAdminTestimonialApproval,
} from '../../lib/supabase';
import type { AdminTestimonialRecord } from '../../types';
import { StarRatingDisplay } from '../BrandIcons';
import { AdminConfirmDialog } from './AdminConfirmDialog';

type ReviewFilter = 'Semua' | 'Tampil' | 'Tersembunyi';

function formatReviewDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function AdminTestimonialsTab() {
  const [items, setItems] = useState<AdminTestimonialRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const [filter, setFilter] = useState<ReviewFilter>('Semua');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AdminTestimonialRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadTestimonials = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const list = await fetchAdminTestimonials();
      setItems(list);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message ? err.message : 'Gagal memuat daftar ulasan.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTestimonials();
  }, [loadTestimonials]);

  const counts = useMemo(() => {
    const approved = items.filter((item) => item.is_approved).length;
    return {
      total: items.length,
      approved,
      hidden: items.length - approved,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (filter === 'Tampil') return items.filter((item) => item.is_approved);
    if (filter === 'Tersembunyi') return items.filter((item) => !item.is_approved);
    return items;
  }, [items, filter]);

  const handleToggleApproval = async (review: AdminTestimonialRecord) => {
    const nextApproved = !review.is_approved;
    setBusyId(review.id);
    setActionNotice(null);
    setErrorMessage(null);
    try {
      await setAdminTestimonialApproval(review.id, nextApproved);
      setItems((prev) =>
        prev.map((item) => (item.id === review.id ? { ...item, is_approved: nextApproved } : item)),
      );
      setActionNotice(
        nextApproved
          ? `Ulasan dari "${review.customer_name}" kini tampil di website.`
          : `Ulasan dari "${review.customer_name}" disembunyikan dari website.`,
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal mengubah status ulasan.');
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setIsDeleting(true);
    setActionNotice(null);
    try {
      await deleteAdminTestimonial(pendingDelete.id);
      setItems((prev) => prev.filter((item) => item.id !== pendingDelete.id));
      setActionNotice(`Ulasan dari "${pendingDelete.customer_name}" sudah dihapus permanen.`);
      setPendingDelete(null);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal menghapus ulasan.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-brand-ink">Ulasan Pembeli</h2>
        <p className="text-sm text-brand-muted">
          Periksa ulasan masuk dari pengunjung. Anda dapat menyembunyikan atau menghapus komentar
          iseng kapan saja.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-white border border-slate-200 rounded-xl divide-x divide-slate-200">
        <div className="p-4">
          <p className="text-xs font-semibold text-brand-muted">Total Masuk</p>
          <p className="mt-1 text-xl sm:text-2xl font-extrabold text-brand-ink">{counts.total}</p>
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold text-brand-muted">Tampil di Web</p>
          <p className="mt-1 text-xl sm:text-2xl font-extrabold text-brand-whatsapp">
            {counts.approved}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold text-brand-muted">Disembunyikan</p>
          <p className="mt-1 text-xl sm:text-2xl font-extrabold text-brand-muted">
            {counts.hidden}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Saring status ulasan">
        {(['Semua', 'Tampil', 'Tersembunyi'] as const).map((tab) => {
          const isSelected = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              aria-pressed={isSelected}
              className={`min-h-[44px] px-4 rounded-lg text-sm font-bold transition-colors ${
                isSelected
                  ? 'bg-brand-navy text-white'
                  : 'bg-white border border-slate-200 text-brand-muted hover:text-brand-navy hover:border-brand-royalText'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {actionNotice && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-brand-whatsapp" aria-hidden="true" />
          <span>{actionNotice}</span>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl bg-white border border-red-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-sm text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadTestimonials()}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-brand-navy hover:bg-brand-royalText text-white font-bold text-sm shrink-0"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Coba Muat Ulang</span>
          </button>
        </div>
      )}

      {isLoading ? (
        <div role="status" aria-live="polite" className="space-y-3">
          <p className="text-sm font-medium text-brand-muted">Memuat ulasan pelanggan...</p>
          {[1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="h-32 rounded-xl bg-white border border-slate-200 animate-pulse motion-reduce:animate-none"
            />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-xl bg-white border border-slate-200 p-8 text-center">
          <p className="text-base font-bold text-brand-ink">Belum ada ulasan pada filter ini.</p>
          <p className="mt-1 text-sm text-brand-muted">
            Ulasan yang dikirim pembeli lewat halaman utama akan otomatis muncul di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((review) => {
            const isBusy = busyId === review.id;
            return (
              <article
                key={review.id}
                className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-extrabold text-brand-ink">
                      {review.customer_name}
                    </h3>
                    <StarRatingDisplay rating={review.rating} size="sm" />
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold border ${
                        review.is_approved
                          ? 'bg-emerald-50 border-emerald-200 text-brand-whatsapp'
                          : 'bg-slate-100 border-slate-300 text-brand-muted'
                      }`}
                    >
                      {review.is_approved ? (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{review.is_approved ? 'Tampil di Web' : 'Disembunyikan'}</span>
                    </span>
                  </div>

                  {review.product_purchased && (
                    <p className="text-xs font-bold text-brand-royalText">
                      Produk: {review.product_purchased}
                    </p>
                  )}

                  <p className="text-sm sm:text-[15px] text-brand-ink leading-relaxed">
                    {`"${review.comment}"`}
                  </p>

                  <p className="text-xs text-brand-muted">{formatReviewDate(review.created_at)}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleToggleApproval(review)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-ink font-bold text-sm transition-colors disabled:opacity-50"
                  >
                    {review.is_approved ? (
                      <>
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                        <span>Sembunyikan</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" aria-hidden="true" />
                        <span>Tampilkan</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => setPendingDelete(review)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-sm transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Hapus</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <AdminConfirmDialog
        isOpen={pendingDelete !== null}
        title="Hapus Ulasan Ini?"
        description={
          pendingDelete
            ? `Ulasan dari "${pendingDelete.customer_name}" akan dihapus permanen. Anda juga bisa memilih tombol Sembunyikan jika hanya ingin tidak menampilkannya.`
            : ''
        }
        confirmLabel="Ya, Hapus Ulasan"
        isProcessing={isDeleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
