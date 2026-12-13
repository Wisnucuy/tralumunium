import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  deleteAdminFaq,
  fetchAdminFaqs,
  saveAdminFaq,
  setAdminFaqVisibility,
} from '../../lib/supabase';
import type { AdminFaqRecord } from '../../types';
import { AdminConfirmDialog } from './AdminConfirmDialog';
import { AdminFaqFormModal } from './AdminFaqFormModal';

export function AdminFaqTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [items, setItems] = useState<AdminFaqRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<AdminFaqRecord | null>(null);

  const [busyId, setBusyId] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AdminFaqRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadFaqs = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const list = await fetchAdminFaqs();
      setItems(list);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message ? err.message : 'Gagal memuat daftar FAQ.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFaqs();
  }, [loadFaqs]);

  const counts = useMemo(() => {
    const activeCount = items.filter((item) => item.isActive).length;
    return {
      total: items.length,
      active: activeCount,
      hidden: items.length - activeCount,
    };
  }, [items]);

  const handleSaveFaq = async (record: AdminFaqRecord) => {
    const saved = await saveAdminFaq(record);
    setItems((prev) => {
      const exists = prev.some((row) => row.id === saved.id);
      const next = exists ? prev.map((row) => (row.id === saved.id ? saved : row)) : [...prev, saved];
      return next.sort((a, b) => a.sortOrder - b.sortOrder);
    });
    setActionNotice(
      editingFaq
        ? 'Pertanyaan & jawaban berhasil diperbarui.'
        : 'Pertanyaan baru berhasil ditambahkan ke halaman utama.',
    );
    onDataChanged();
  };

  const handleToggleActive = async (item: AdminFaqRecord) => {
    const nextState = !item.isActive;
    setBusyId(item.id);
    setActionNotice(null);
    setErrorMessage(null);
    try {
      await setAdminFaqVisibility(item.id, nextState);
      setItems((prev) =>
        prev.map((row) => (row.id === item.id ? { ...row, isActive: nextState } : row)),
      );
      setActionNotice(
        nextState ? 'Pertanyaan kini ditampilkan di website.' : 'Pertanyaan disembunyikan.',
      );
      onDataChanged();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal mengubah status FAQ.');
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setIsDeleting(true);
    try {
      await deleteAdminFaq(pendingDelete.id);
      setItems((prev) => prev.filter((row) => row.id !== pendingDelete.id));
      setActionNotice('Pertanyaan FAQ telah dihapus.');
      setPendingDelete(null);
      onDataChanged();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal menghapus FAQ.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-brand-ink">Tanya Jawab (FAQ)</h2>
          <p className="text-sm text-brand-muted">
            Semua pertanyaan yang tampil di website ada di sini. Klik Edit untuk mengubah pertanyaan
            atau jawaban, Sembunyikan, atau Hapus.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingFaq(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-sm transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Pertanyaan</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-white border border-slate-200 rounded-xl divide-x divide-slate-200">
        <div className="p-4">
          <p className="text-xs font-semibold text-brand-muted">Total FAQ</p>
          <p className="mt-1 text-xl sm:text-2xl font-extrabold text-brand-ink">{counts.total}</p>
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold text-brand-muted">Tampil di Web</p>
          <p className="mt-1 text-xl sm:text-2xl font-extrabold text-brand-whatsapp">
            {counts.active}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs font-semibold text-brand-muted">Disembunyikan</p>
          <p className="mt-1 text-xl sm:text-2xl font-extrabold text-brand-muted">
            {counts.hidden}
          </p>
        </div>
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
            onClick={() => void loadFaqs()}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-brand-navy hover:bg-brand-royalText text-white font-bold text-sm shrink-0"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Muat Ulang</span>
          </button>
        </div>
      )}

      {isLoading ? (
        <div role="status" aria-live="polite" className="space-y-3">
          <p className="text-sm font-medium text-brand-muted">Memuat daftar FAQ...</p>
          {[1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="h-24 rounded-xl bg-white border border-slate-200 animate-pulse motion-reduce:animate-none"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white border border-slate-200 p-8 text-center space-y-3">
          <p className="text-base font-bold text-brand-ink">Belum ada daftar pertanyaan tersimpan.</p>
          <button
            type="button"
            onClick={() => {
              setEditingFaq(null);
              setIsFormOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-sm"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Tambah Pertanyaan Pertama</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const isBusy = busyId === item.id;
            return (
              <article
                key={item.id}
                className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold border ${
                        item.isActive
                          ? 'bg-emerald-50 border-emerald-200 text-brand-whatsapp'
                          : 'bg-slate-100 border-slate-300 text-brand-muted'
                      }`}
                    >
                      {item.isActive ? (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{item.isActive ? 'Tampil di Web' : 'Disembunyikan'}</span>
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-brand-ink">{item.question}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{item.answer}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => {
                      setEditingFaq(item);
                      setIsFormOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm"
                  >
                    <Pencil className="w-4 h-4" aria-hidden="true" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleToggleActive(item)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-ink font-bold text-sm"
                  >
                    {item.isActive ? (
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
                    onClick={() => setPendingDelete(item)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-sm"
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

      <AdminFaqFormModal
        isOpen={isFormOpen}
        editingFaq={editingFaq}
        defaultSortOrder={(items.length + 1) * 10}
        onSave={handleSaveFaq}
        onClose={() => {
          setIsFormOpen(false);
          setEditingFaq(null);
        }}
      />

      <AdminConfirmDialog
        isOpen={pendingDelete !== null}
        title="Hapus Pertanyaan Ini?"
        description={
          pendingDelete
            ? `Pertanyaan "${pendingDelete.question}" akan dihapus permanen dari daftar FAQ.`
            : ''
        }
        confirmLabel="Ya, Hapus Pertanyaan"
        isProcessing={isDeleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
