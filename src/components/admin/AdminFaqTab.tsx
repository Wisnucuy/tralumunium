import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Save,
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

export function AdminFaqTab({ onDataChanged }: { onDataChanged: () => void }) {
  const questionInputRef = useRef<HTMLInputElement>(null);

  const [items, setItems] = useState<AdminFaqRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string>('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [sortOrder, setSortOrder] = useState('100');
  const [isActive, setIsActive] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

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

  const openCreateForm = () => {
    setEditingId('');
    setQuestion('');
    setAnswer('');
    setSortOrder(String((items.length + 1) * 10));
    setIsActive(true);
    setErrorMessage(null);
    setIsFormOpen(true);
    window.setTimeout(() => questionInputRef.current?.focus(), 0);
  };

  const openEditForm = (item: AdminFaqRecord) => {
    setEditingId(item.id);
    setQuestion(item.question);
    setAnswer(item.answer);
    setSortOrder(String(item.sortOrder));
    setIsActive(item.isActive);
    setErrorMessage(null);
    setIsFormOpen(true);
    window.setTimeout(() => questionInputRef.current?.focus(), 0);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setActionNotice(null);

    const cleanQ = question.trim();
    const cleanA = answer.trim();

    if (cleanQ.length < 5 || cleanQ.length > 200) {
      setErrorMessage('Pertanyaan wajib diisi antara 5 sampai 200 karakter.');
      return;
    }

    if (cleanA.length < 5 || cleanA.length > 800) {
      setErrorMessage('Jawaban wajib diisi antara 5 sampai 800 karakter.');
      return;
    }

    const parsedOrder = Number.parseInt(sortOrder, 10);
    setIsSaving(true);
    try {
      const saved = await saveAdminFaq({
        id: editingId,
        question: cleanQ,
        answer: cleanA,
        sortOrder: Number.isFinite(parsedOrder) ? parsedOrder : 100,
        isActive,
      });
      setItems((prev) => {
        const exists = prev.some((row) => row.id === saved.id);
        const next = exists
          ? prev.map((row) => (row.id === saved.id ? saved : row))
          : [...prev, saved];
        return next.sort((a, b) => a.sortOrder - b.sortOrder);
      });
      setIsFormOpen(false);
      setActionNotice(
        editingId
          ? 'Pertanyaan & jawaban berhasil diperbarui.'
          : 'Pertanyaan baru berhasil ditambahkan ke halaman utama.',
      );
      onDataChanged();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal menyimpan FAQ.');
    } finally {
      setIsSaving(false);
    }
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
            Atur jawaban pertanyaan yang sering ditanyakan calon pembeli sebelum pesan lewat WhatsApp.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-sm transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Pertanyaan</span>
        </button>
      </div>

      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl bg-white border-2 border-brand-navy/25 p-5 sm:p-6 space-y-4"
        >
          <h3 className="text-lg font-extrabold text-brand-ink">
            {editingId ? 'Edit Pertanyaan & Jawaban' : 'Tambah Pertanyaan Baru'}
          </h3>

          <div>
            <label htmlFor="faq-question" className="block text-sm font-bold text-brand-ink mb-1.5">
              Pertanyaan Pembeli <span className="text-brand-accent">*</span>
            </label>
            <input
              ref={questionInputRef}
              id="faq-question"
              type="text"
              required
              maxLength={200}
              placeholder="Contoh: Apakah bisa pesan warna rangka hitam?"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
            />
          </div>

          <div>
            <label htmlFor="faq-answer" className="block text-sm font-bold text-brand-ink mb-1.5">
              Jawaban Jelas <span className="text-brand-accent">*</span>
            </label>
            <textarea
              id="faq-answer"
              rows={3}
              required
              maxLength={800}
              placeholder="Tulis jawaban lengkap dengan bahasa yang mudah dipahami"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText resize-y"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-4">
              <label htmlFor="faq-order" className="block text-sm font-bold text-brand-ink mb-1">
                Urutan Tampil
              </label>
              <input
                id="faq-order"
                type="number"
                min={1}
                max={9999}
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-brand-ink focus:border-brand-royalText"
              />
            </div>

            <div className="sm:col-span-8 sm:pt-5">
              <label className="flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-200 bg-brand-surface">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(event) => setIsActive(event.target.checked)}
                  className="w-5 h-5 accent-brand-navy rounded shrink-0"
                />
                <span className="text-sm font-semibold text-brand-ink">
                  Tampilkan pertanyaan ini di halaman utama
                </span>
              </label>
            </div>
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <button
              type="button"
              disabled={isSaving}
              onClick={() => setIsFormOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-navy hover:bg-brand-royalText disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-sm"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan Pertanyaan</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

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
        <div className="rounded-xl bg-white border border-slate-200 p-8 text-center">
          <p className="text-base font-bold text-brand-ink">Belum ada daftar pertanyaan tersimpan.</p>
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
                    onClick={() => openEditForm(item)}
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
