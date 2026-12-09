import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, Images, Ruler, Sparkles } from 'lucide-react';
import { PRODUCT_CATEGORIES, products } from '../data/products';
import { buildProductWhatsAppUrl } from '../lib/whatsapp';
import type { Product, ProductCategory } from '../types';
import { WhatsAppIcon } from './BrandIcons';

type FilterTab = 'Semua' | ProductCategory;

const FILTER_TABS: FilterTab[] = ['Semua', ...PRODUCT_CATEGORIES];
const DEFAULT_ALL_VISIBLE_COUNT = 6;

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
}

export function ProductCatalog({ onSelectProduct }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('Semua');
  const [showAllProducts, setShowAllProducts] = useState(false);

  const categoryProducts = useMemo(() => {
    if (activeCategory === 'Semua') {
      return products;
    }
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'Semua' && !showAllProducts) {
      return categoryProducts.slice(0, DEFAULT_ALL_VISIBLE_COUNT);
    }
    return categoryProducts;
  }, [activeCategory, categoryProducts, showAllProducts]);

  const canToggleAll =
    activeCategory === 'Semua' && categoryProducts.length > DEFAULT_ALL_VISIBLE_COUNT;

  return (
    <section id="katalog" className="bg-brand-surface py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Seksi */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-brand-accent text-xs sm:text-sm font-bold uppercase tracking-wider">
            <span className="w-7 h-0.5 bg-brand-accent rounded-full" />
            <span>Katalog Produk</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
            Pilihan Lemari &amp; Furnitur Alumunium
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
            Pilih model sesuai kebutuhan rumah Anda. Setiap ukuran standar di bawah ini dapat
            disesuaikan ulang (custom) mengikuti ruangan Anda.
          </p>
        </div>

        {/* Tab Filter Kategori (Horizontal Scrollable di Mobile) */}
        <div className="mt-7 sm:mt-9">
          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`min-h-[44px] px-4 sm:px-5 rounded-xl text-sm sm:text-[15px] font-bold whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-brand-royal text-white shadow-sm'
                      : 'bg-white text-brand-muted border border-slate-200 hover:border-brand-royal/50 hover:text-brand-navy'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid Kartu Produk (6 produk default di tab Semua, tombol aksi sejajar) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product) => {
            const waUrl = buildProductWhatsAppUrl(product.name, product.dimensions);
            const angleCount = product.galleryImages?.length ?? 1;

            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-soft hover:border-brand-royal/30 transition-all flex flex-col h-full overflow-hidden"
              >
                {/* Foto Rasio Seragam 4:3 */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`Lihat detail ${product.name}`}
                  className="relative aspect-[4/3] w-full bg-white border-b border-slate-100 pt-12 px-4 pb-3 overflow-hidden text-left shrink-0"
                >
                  <img
                    src={product.imageUrl}
                    alt={`${product.name} - ${product.category} TR Alumunium`}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-brand-surface border border-slate-200 text-xs font-bold text-brand-navy">
                        {product.category}
                      </span>
                      {product.isFeatured && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-accent text-white text-xs font-bold shadow-sm">
                          <Sparkles className="w-3 h-3" />
                          <span>Favorit</span>
                        </span>
                      )}
                    </div>

                    {angleCount > 1 && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-brand-royal/10 text-brand-navy text-[11px] font-bold shrink-0">
                        <Images className="w-3 h-3 text-brand-royal" />
                        <span>{angleCount} Sudut</span>
                      </span>
                    )}
                  </div>
                </button>

                {/* Konten Kartu */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-extrabold text-brand-ink leading-snug">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left hover:text-brand-royal transition-colors"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <div className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy">
                    <Ruler className="w-4 h-4 text-brand-royal shrink-0" />
                    <span>{product.dimensions}</span>
                  </div>

                  <p className="mt-2.5 text-[15px] text-brand-muted leading-relaxed line-clamp-2 min-h-[48px]">
                    {product.shortDescription}
                  </p>

                  {/* Tombol Aksi (Sejajar di Bawah Setiap Kartu) */}
                  <div className="mt-auto pt-5 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm transition-colors sm:flex-1"
                    >
                      <Eye className="w-4 h-4 shrink-0" />
                      <span>Lihat Detail</span>
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-sm shadow-sm transition-colors sm:flex-[1.35]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Tanya Harga via WA</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tombol Lihat Semua Produk (10) / Tampilkan Lebih Sedikit */}
        {canToggleAll && (
          <div className="mt-9 text-center">
            <button
              type="button"
              onClick={() => setShowAllProducts((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-xl bg-white border-2 border-brand-navy/20 hover:border-brand-royal text-brand-navy hover:text-brand-royal font-bold text-[15px] shadow-sm transition-colors"
            >
              {showAllProducts ? (
                <>
                  <span>Tampilkan Lebih Sedikit</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Lihat Semua Produk ({categoryProducts.length})</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
