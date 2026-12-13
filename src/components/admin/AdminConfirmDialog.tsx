import { useEffect, useRef } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface AdminConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  isProcessing?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function AdminConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Ya, Hapus',
  isProcessing = false,
  onConfirm,
  onCancel,
}: AdminConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    cancelBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isProcessing) {
        onCancel();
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

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, isProcessing, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-confirm-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75"
      onClick={() => {
        if (!isProcessing) onCancel();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-50 border border-red-200 text-red-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="admin-confirm-title" className="text-lg font-extrabold text-brand-ink">
                {title}
              </h2>
              <p className="mt-1 text-sm text-brand-muted leading-relaxed">{description}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={onCancel}
            aria-label="Tutup konfirmasi"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 text-brand-muted hover:bg-brand-surface disabled:opacity-50"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-2 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
          <button
            ref={cancelBtnRef}
            type="button"
            disabled={isProcessing}
            onClick={onCancel}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm transition-colors disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={isProcessing}
            onClick={onConfirm}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold text-sm transition-colors disabled:bg-slate-300 disabled:text-slate-600"
          >
            {isProcessing ? 'Sedang menghapus...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
