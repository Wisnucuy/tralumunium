import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Loader2, Save, X } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../data/products';
import type { AdminProductRecord, ProductCategory, ProductGalleryImage } from '../../types';
import { AdminImageField } from './AdminImageField';

interface AdminProductFormModalProps {
  isOpen: boolean;
  editingProduct: AdminProductRecord | null;
  onSave: (product: AdminProductRecord) => Promise<void>;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function AdminProductFormModal({
  isOpen,
  editingProduct,
  onSave,
  onClose,
}: AdminProductFormModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Lemari Pakaian');
  const [dimensions, setDimensions] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sideUrl, setSideUrl] = useState('');
  const [backUrl, setBackUrl] = useState('');
  const [sortOrder, setSortOrder] = useState('100');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (editingProduct) {
      setName(editingProduct.name);
      setCategory(editingProduct.category);
      setDimensions(editingProduct.dimensions);
      setShortDescription(editingProduct.shortDescription);
      setFeaturesText(editingProduct.features.join('\n'));
      setImageUrl(editingProduct.imageUrl);
      const side = editingProduct.galleryImages?.find((g) => g.label === 'Tampak Samping');
      const back = editingProduct.galleryImages?.find((g) => g.label === 'Tampak Belakang');
      setSideUrl(side?.url ?? '');
      setBackUrl(back?.url ?? '');
      setSortOrder(String(editingProduct.sortOrder));
      setIsFeatured(Boolean(editingProduct.isFeatured));
      setIsActive(editingProduct.isActive);
    } else {
      setName('');
      setCategory('Lemari Pakaian');
      setDimensions('');
      setShortDescription('');
      setFeaturesText('');
      setImageUrl('');
      setSideUrl('');
      setBackUrl('');
      setSortOrder('100');
      setIsFeatured(false);
      setIsActive(true);
    }
    setErrorMessage(null);
  }, [isOpen, editingProduct]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    nameInputRef.current?.focus();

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

    const cleanName = name.trim();
    const cleanDimensions = dimensions.trim();
    const cleanDescription = shortDescription.trim();
    const cleanImage = imageUrl.trim();
    const parsedFeatures = featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (cleanName.length < 2 || cleanName.length > 120) {
      setErrorMessage('Nama produk wajib diisi antara 2 sampai 120 karakter.');
      return;
    }

    if (cleanDimensions.length < 2 || cleanDimensions.length > 80) {
      setErrorMessage('Ukuran standar wajib diisi (contoh: P 150 x L 50 x T 195 cm).');
      return;
    }

    if (cleanDescription.length < 5 || cleanDescription.length > 300) {
      setErrorMessage('Deskripsi singkat wajib diisi antara 5 sampai 300 karakter.');
      return;
    }

    if (!cleanImage) {
      setErrorMessage('Mohon unggah foto utama produk terlebih dahulu.');
      return;
    }

    const galleryImages: ProductGalleryImage[] = [];
    if (sideUrl.trim() || backUrl.trim()) {
      galleryImages.push({ label: 'Tampak Depan', url: cleanImage });
      if (sideUrl.trim()) {
        galleryImages.push({ label: 'Tampak Samping', url: sideUrl.trim() });
      }
      if (backUrl.trim()) {
        galleryImages.push({ label: 'Tampak Belakang', url: backUrl.trim() });
      }
    }

    const parsedOrder = Number.parseInt(sortOrder, 10);

    setIsSaving(true);
    try {
      await onSave({
        id: editingProduct?.id ?? '',
        name: cleanName,
        category,
        dimensions: cleanDimensions,
        shortDescription: cleanDescription,
        features: parsedFeatures,
        imageUrl: cleanImage,
        galleryImages: galleryImages.length > 0 ? galleryImages : undefined,
        isFeatured,
        isActive,
        sortOrder: Number.isFinite(parsedOrder) ? parsedOrder : 100,
      });
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message ? err.message : 'Gagal menyimpan data produk.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-form-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/75"
      onClick={() => {
        if (!isSaving) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white border-b border-slate-200">
          <div>
            <h2 id="product-form-modal-title" className="text-lg sm:text-xl font-extrabold text-brand-ink">
              {editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
            </h2>
            <p className="text-xs text-brand-muted">
              Isi keterangan dengan bahasa sederhana agar mudah dibaca pembeli.
            </p>
          </div>
          <button
            type="button"
            disabled={isSaving}
            onClick={onClose}
            aria-label="Tutup form produk"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 text-brand-ink hover:bg-brand-surface"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-5 sm:p-6 space-y-5">
          <AdminImageField
            label="Foto Utama Produk"
            helperText="Pilih foto terbaik tampak depan. Foto ukuran besar dari HP otomatis diperkecil agar cepat dibuka."
            value={imageUrl}
            onChange={setImageUrl}
            folder="utama"
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label htmlFor="prod-name" className="block text-sm font-bold text-brand-ink mb-1.5">
                Nama Produk <span className="text-brand-accent">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="prod-name"
                type="text"
                required
                maxLength={120}
                placeholder="Masukkan nama lemari atau meja"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
              />
            </div>

            <div>
              <label htmlFor="prod-cat" className="block text-sm font-bold text-brand-ink mb-1.5">
                Kategori <span className="text-brand-accent">*</span>
              </label>
              <select
                id="prod-cat"
                value={category}
                onChange={(event) => setCategory(event.target.value as ProductCategory)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-[15px] text-brand-ink focus:border-brand-royalText"
              >
                {PRODUCT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prod-dim" className="block text-sm font-bold text-brand-ink mb-1.5">
                Ukuran Standar <span className="text-brand-accent">*</span>
              </label>
              <input
                id="prod-dim"
                type="text"
                required
                maxLength={80}
                placeholder="Contoh: P 150 x L 50 x T 195 cm"
                value={dimensions}
                onChange={(event) => setDimensions(event.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="prod-desc" className="block text-sm font-bold text-brand-ink">
                Deskripsi Singkat <span className="text-brand-accent">*</span>
              </label>
              <span className="text-xs font-medium text-brand-muted">
                {shortDescription.trim().length}/300
              </span>
            </div>
            <textarea
              id="prod-desc"
              rows={2}
              required
              maxLength={300}
              placeholder="Jelaskan model, warna kaca, atau jumlah pintu dalam 1 sampai 2 kalimat"
              value={shortDescription}
              onChange={(event) => setShortDescription(event.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText resize-y"
            />
          </div>

          <div>
            <label htmlFor="prod-features" className="block text-sm font-bold text-brand-ink mb-1">
              Keunggulan &amp; Spesifikasi Bahan
            </label>
            <p className="text-xs text-brand-muted mb-1.5">
              Tulis 1 keunggulan per baris lalu tekan Enter untuk poin berikutnya.
            </p>
            <textarea
              id="prod-features"
              rows={4}
              placeholder={'Rangka alumunium anti rayap\nKaca cermin penuh\nSudah dilengkapi kunci dan roda'}
              value={featuresText}
              onChange={(event) => setFeaturesText(event.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText resize-y"
            />
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-200">
            <p className="text-sm font-bold text-brand-ink">
              Foto Sudut Tambahan{' '}
              <span className="text-xs font-normal text-brand-muted">(Opsional)</span>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <AdminImageField
                label="Tampak Samping"
                value={sideUrl}
                onChange={setSideUrl}
                folder="sudut"
                allowClear
              />
              <AdminImageField
                label="Tampak Belakang"
                value={backUrl}
                onChange={setBackUrl}
                folder="sudut"
                allowClear
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-2 border-t border-slate-200 items-start">
            <div className="sm:col-span-4">
              <label htmlFor="prod-order" className="block text-sm font-bold text-brand-ink mb-1">
                Urutan Tampil
              </label>
              <input
                id="prod-order"
                type="number"
                min={1}
                max={9999}
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-[15px] text-brand-ink focus:border-brand-royalText"
              />
              <p className="mt-1 text-xs text-brand-muted">Angka kecil muncul lebih dulu.</p>
            </div>

            <div className="sm:col-span-8 space-y-2.5 sm:pt-6">
              <label className="flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-200 bg-brand-surface">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(event) => setIsActive(event.target.checked)}
                  className="w-5 h-5 accent-brand-navy rounded shrink-0"
                />
                <span className="text-sm font-semibold text-brand-ink">
                  Tampilkan produk ini di katalog website
                </span>
              </label>

              <label className="flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-200 bg-brand-surface">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(event) => setIsFeatured(event.target.checked)}
                  className="w-5 h-5 accent-brand-accent rounded shrink-0"
                />
                <span className="text-sm font-semibold text-brand-ink">
                  Tandai sebagai Model Unggulan (Favorit &amp; beranda depan)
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
              className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg bg-brand-accent hover:bg-brand-accentHover disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-sm transition-colors"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan Produk</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
