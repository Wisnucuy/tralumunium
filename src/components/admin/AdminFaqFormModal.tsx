import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Loader2, Save, X } from 'lucide-react';
import type { AdminFaqRecord } from '../../types';

interface AdminFaqFormModalProps {
  isOpen: boolean;
  editingFaq: AdminFaqRecord | null;
  defaultSortOrder: number;
  onSave: (faq: AdminFaqRecord) => Promise<void>;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function AdminFaqFormModal({
  isOpen,
  editingFaq,
  defaultSortOrder,
  onSave,
  onClose,
}: AdminFaqFormModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const questionInputRef = useRef<HTMLInputElement>(null);

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [sortOrder, setSortOrder] = useState('10');
  const [isActive, setIsActive] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (editingFaq) {
      setQuestion(editingFaq.question);
      setAnswer(editingFaq.answer);
      setSortOrder(String(editingFaq.sortOrder));
      setIsActive(editingFaq.isActive);
    } else {
      setQuestion('');
      setAnswer('');
      setSortOrder(String(defaultSortOrder));
      setIsActive(true);
    }
    setErrorMessage(null);
  }, [isOpen, editingFaq, defaultSortOrder]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    questionInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSaving) {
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
  }, [isOpen, isSaving, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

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
      await onSave({
        id: editingFaq?.id ?? '',
        question: cleanQ,
        answer: cleanA,
        sortOrder: Number.isFinite(parsedOrder) ? parsedOrder : defaultSortOrder,
        isActive,
      });
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message ? err.message : 'Gagal menyimpan pertanyaan FAQ.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="faq-form-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/75"
      onClick={() => {
        if (!isSaving) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white border-b border-slate-200">
          <div>
            <h2 id="faq-form-modal-title" className="text-lg sm:text-xl font-extrabold text-brand-ink">
              {editingFaq ? 'Edit Pertanyaan & Jawaban' : 'Tambah Pertanyaan Baru'}
            </h2>
            <p className="text-xs text-brand-muted">
              Tulis jawaban singkat dan jelas agar pembeli langsung paham sebelum chat WhatsApp.
            </p>
          </div>
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            aria-label="Tutup form pertanyaan"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 text-brand-ink hover:bg-brand-surface"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-6 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="faq-modal-question" className="block text-sm font-bold text-brand-ink">
                Pertanyaan Pembeli <span className="text-brand-accent">*</span>
              </label>
              <span className="text-xs font-medium text-brand-muted">
                {question.trim().length}/200
              </span>
            </div>
            <input
              ref={questionInputRef}
              id="faq-modal-question"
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
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="faq-modal-answer" className="block text-sm font-bold text-brand-ink">
                Jawaban Lengkap <span className="text-brand-accent">*</span>
              </label>
              <span className="text-xs font-medium text-brand-muted">
                {answer.trim().length}/800
              </span>
            </div>
            <textarea
              id="faq-modal-answer"
              rows={4}
              required
              maxLength={800}
              placeholder="Tulis jawaban lengkap dengan bahasa yang mudah dipahami"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText resize-y"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-1">
            <div className="sm:col-span-4">
              <label htmlFor="faq-modal-order" className="block text-sm font-bold text-brand-ink mb-1">
                Urutan Tampil
              </label>
              <input
                id="faq-modal-order"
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
                  Tampilkan pertanyaan ini di website utama
                </span>
              </label>
            </div>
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

          <div className="pt-3 border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
            <button
              type="button"
              disabled={isSaving}
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg bg-brand-navy hover:bg-brand-royalText disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-sm"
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
      </div>
    </div>
  );
}
