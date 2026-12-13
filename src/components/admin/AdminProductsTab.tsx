import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  RefreshCw,
  Ruler,
  Trash2,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../data/products';
import {
  deleteAdminProduct,
  fetchAdminProducts,
  saveAdminProduct,
  setAdminProductVisibility,
} from '../../lib/supabase';
import type { AdminProductRecord, ProductCategory } from '../../types';
import { AdminConfirmDialog } from './AdminConfirmDialog';
import { AdminProductFormModal } from './AdminProductFormModal';

type CategoryFilter = 'Semua' | ProductCategory;

export function AdminProductsTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [items, setItems] = useState<AdminProductRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProductRecord | null>(null);
  const [pendingDelete, setPendingDelete] = useState<AdminProductRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [busyProductId, setBusyProductId] = useState<string | null>(null);

  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const list = await fetchAdminProducts();
      setItems(list);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message ? err.message : 'Gagal memuat daftar produk.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProducts();
  }, [loadProducts]);

  const counts = useMemo(() => {
    const activeCount = items.filter((item) => item.isActive).length;
    return {
      total: items.length,
      active: activeCount,
      hidden: items.length - activeCount,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (categoryFilter !== 'Semua' && item.category !== categoryFilter) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.dimensions.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [items, categoryFilter, searchQuery]);

  const handleSaveProduct = async (product: AdminProductRecord) => {
    const saved = await saveAdminProduct(product);
    setItems((prev) => {
      const exists = prev.some((item) => item.id === saved.id);
      const next = exists ? prev.map((item) => (item.id === saved.id ? saved : item)) : [...prev, saved];
      return next.sort((a, b) => a.sortOrder - b.sortOrder);
    });
    setActionNotice(
      editingProduct
        ? `Perubahan pada "${saved.name}" sudah disimpan.`
        : `Produk baru "${saved.name}" berhasil ditambahkan.`,
    );
    onDataChanged();
  };

  const handleToggleActive = async (product: AdminProductRecord) => {
    const nextState = !product.isActive;
    setBusyProductId(product.id);
    setActionNotice(null);
    setErrorMessage(null);
    try {
      await setAdminProductVisibility(product.id, nextState);
      setItems((prev) =>
        prev.map((item) => (item.id === product.id ? { ...item, isActive: nextState } : item)),
      );
      setActionNotice(
        nextState
          ? `"${product.name}" sekarang tampil di website.`
          : `"${product.name}" disembunyikan sementara dari website.`,
      );
      onDataChanged();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal mengubah status tampil produk.');
    } finally {
      setBusyProductId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;
    setIsDeleting(true);
    setActionNotice(null);
    try {
      await deleteAdminProduct(pendingDelete.id);
      setItems((prev) => prev.filter((item) => item.id !== pendingDelete.id));
      setActionNotice(`Produk "${pendingDelete.name}" telah dihapus permanen.`);
      setPendingDelete(null);
      onDataChanged();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Gagal menghapus produk.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-brand-ink">Daftar Produk Katalog</h2>
          <p className="text-sm text-brand-muted">
            Semua produk yang tampil di website ada di sini. Klik Edit untuk ubah foto/ukuran,
            Sembunyikan sementara, atau Hapus produk.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingProduct(null);
            setIsFormOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-sm transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Produk Baru</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-white border border-slate-200 rounded-xl divide-x divide-slate-200">
        <div className="p-4">
          <p className="text-xs font-semibold text-brand-muted">Total Produk</p>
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

      <div className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
        <div className="flex-1">
          <label htmlFor="admin-search-product" className="block text-xs font-bold text-brand-ink mb-1">
            Cari Produk atau Ukuran
          </label>
          <input
            id="admin-search-product"
            type="search"
            placeholder="Ketik nama lemari atau ukuran"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
          />
        </div>

        <div className="sm:w-56">
          <label htmlFor="admin-filter-cat" className="block text-xs font-bold text-brand-ink mb-1">
            Saring Kategori
          </label>
          <select
            id="admin-filter-cat"
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value as CategoryFilter)}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm text-brand-ink focus:border-brand-royalText"
          >
            <option value="Semua">Semua Kategori</option>
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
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
            onClick={() => void loadProducts()}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-brand-navy hover:bg-brand-royalText text-white font-bold text-sm shrink-0"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Coba Muat Ulang</span>
          </button>
        </div>
      )}

      {isLoading ? (
        <div role="status" aria-live="polite" className="space-y-3">
          <p className="text-sm font-medium text-brand-muted">Memuat daftar produk...</p>
          {[1, 2, 3].map((row) => (
            <div
              key={row}
              className="h-28 rounded-xl bg-white border border-slate-200 animate-pulse motion-reduce:animate-none"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl bg-white border border-slate-200 p-8 text-center space-y-3">
          <p className="text-base font-bold text-brand-ink">Belum ada produk tersimpan di database.</p>
          <p className="text-sm text-brand-muted max-w-md mx-auto">
            Tambahkan produk pertama Anda ke katalog melalui tombol di bawah ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setEditingProduct(null);
              setIsFormOpen(true);
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-sm"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Tambah Produk Pertama</span>
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-xl bg-white border border-slate-200 p-8 text-center space-y-3">
          <p className="text-base font-bold text-brand-ink">
            Tidak ada produk yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('Semua');
              setSearchQuery('');
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm"
          >
            Tampilkan Semua Produk
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((product) => {
            const isBusy = busyProductId === product.id;
            return (
              <article
                key={product.id}
                className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 min-w-0">
                  <div className="w-28 aspect-[4/3] rounded-lg border border-slate-200 bg-white overflow-hidden shrink-0">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      width={160}
                      height={120}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-brand-surface border border-slate-200 text-xs font-bold text-brand-navy">
                        {product.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold border ${
                          product.isActive
                            ? 'bg-emerald-50 border-emerald-200 text-brand-whatsapp'
                            : 'bg-slate-100 border-slate-300 text-brand-muted'
                        }`}
                      >
                        {product.isActive ? (
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{product.isActive ? 'Tampil di Web' : 'Disembunyikan'}</span>
                      </span>
                      {product.isFeatured && (
                        <span className="px-2 py-0.5 rounded-md bg-brand-accent text-white text-xs font-bold">
                          Unggulan
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-extrabold text-brand-ink">{product.name}</h3>

                    <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-royalText">
                      <Ruler className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{product.dimensions}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => {
                      setEditingProduct(product);
                      setIsFormOpen(true);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm transition-colors"
                  >
                    <Pencil className="w-4 h-4" aria-hidden="true" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => void handleToggleActive(product)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-ink font-bold text-sm transition-colors disabled:opacity-50"
                  >
                    {product.isActive ? (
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
                    onClick={() => setPendingDelete(product)}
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

      <AdminProductFormModal
        isOpen={isFormOpen}
        editingProduct={editingProduct}
        onSave={handleSaveProduct}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
      />

      <AdminConfirmDialog
        isOpen={pendingDelete !== null}
        title="Hapus Produk Ini?"
        description={
          pendingDelete
            ? `Produk "${pendingDelete.name}" akan dihapus permanen dari katalog. Jika hanya ingin tidak tampil sementara, gunakan tombol Sembunyikan.`
            : ''
        }
        confirmLabel="Ya, Hapus Produk"
        isProcessing={isDeleting}
        onConfirm={() => void handleConfirmDelete()}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
