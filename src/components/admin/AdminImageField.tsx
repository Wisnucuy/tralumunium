import { useId, useRef, useState, type ChangeEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Trash2, Upload } from 'lucide-react';
import { uploadProductImageFile } from '../../lib/imageUpload';

interface AdminImageFieldProps {
  label: string;
  helperText?: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder?: string;
  required?: boolean;
  allowClear?: boolean;
}

export function AdminImageField({
  label,
  helperText,
  value,
  onChange,
  folder = 'katalog',
  required = false,
  allowClear = false,
}: AdminImageFieldProps) {
  const inputId = useId();
  const urlInputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setUploadError(null);
    setUploadSuccess(null);
    setIsUploading(true);

    try {
      const publicUrl = await uploadProductImageFile(file, folder);
      onChange(publicUrl);
      setUploadSuccess('Foto berhasil diperkecil dan diunggah.');
    } catch (err) {
      setUploadError(
        err instanceof Error && err.message ? err.message : 'Gagal mengunggah foto.',
      );
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-brand-surface p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={urlInputId} className="text-sm font-bold text-brand-ink">
          {label} {required && <span className="text-brand-accent">*</span>}
        </label>

        {allowClear && value.trim().length > 0 && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setUploadError(null);
              setUploadSuccess(null);
            }}
            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-700 text-xs font-bold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hapus Foto</span>
          </button>
        )}
      </div>

      {helperText && <p className="text-xs text-brand-muted leading-relaxed">{helperText}</p>}

      <div className="flex flex-col sm:flex-row items-start gap-3">
        <div className="w-32 aspect-[4/3] rounded-lg border border-slate-200 bg-white flex items-center justify-center overflow-hidden shrink-0">
          {value.trim().length > 0 ? (
            <img
              src={value}
              alt={label}
              width={160}
              height={120}
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="text-xs font-medium text-brand-muted px-2 text-center">
              Belum ada foto
            </span>
          )}
        </div>

        <div className="flex-1 w-full space-y-2.5">
          <input
            ref={fileInputRef}
            id={inputId}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />

          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-4 rounded-lg border border-brand-royalText bg-white hover:bg-sky-50 text-brand-royalText font-bold text-sm transition-colors disabled:opacity-60"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                <span>Mengunggah foto...</span>
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Pilih Foto dari HP / Komputer</span>
              </>
            )}
          </button>

          <div>
            <input
              id={urlInputId}
              type="text"
              value={value}
              onChange={(event) => {
                onChange(event.target.value);
                setUploadError(null);
                setUploadSuccess(null);
              }}
              placeholder="Atau tempel alamat tautan foto (opsional)"
              className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
            />
          </div>
        </div>
      </div>

      {uploadError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md bg-red-50 border border-red-200 p-2.5 text-xs text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{uploadError}</span>
        </div>
      )}

      {uploadSuccess && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-md bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-800"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-brand-whatsapp" aria-hidden="true" />
          <span>{uploadSuccess}</span>
        </div>
      )}
    </div>
  );
}
