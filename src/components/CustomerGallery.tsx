import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Maximize2, X } from 'lucide-react';
import { galleryItems } from '../data/gallery';

export function CustomerGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalItems = galleryItems.length;
  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % totalItems));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + totalItems) % totalItems));
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, totalItems]);

  const showPrev = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + totalItems) % totalItems));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % totalItems));
  };

  return (
    <section id="galeri" className="bg-brand-surface py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-brand-accent text-xs sm:text-sm font-bold uppercase tracking-wider">
            <span className="w-7 h-0.5 bg-brand-accent rounded-full" />
            <span>Galeri Pelanggan</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
            Hasil Pemasangan di Rumah Pelanggan
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
            Contoh hasil perakitan dan pemasangan lemari, rak piring, serta kitchen set alumunium
            dari rumah produksi TR Alumunium. Ketuk foto untuk memperbesar.
          </p>
        </div>

        {/* Grid 2 kolom di mobile, 3 kolom di desktop */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group text-left bg-white rounded-2xl border border-slate-200/90 shadow-card hover:shadow-soft hover:border-brand-royal/30 overflow-hidden transition-all flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-white border-b border-slate-100 p-3 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-900/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                <h3 className="text-xs sm:text-[15px] font-bold text-brand-ink leading-snug">
                  {item.title}
                </h3>
                {item.location && (
                  <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-brand-muted">
                    <MapPin className="w-3.5 h-3.5 text-brand-royal shrink-0" />
                    <span>{item.location}</span>
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto: ${activeItem.title}`}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup galeri"
              className="absolute top-3 right-3 z-20 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-white p-4 aspect-[4/3] max-h-[72vh] w-full flex items-center justify-center">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/90 hover:bg-white text-brand-ink shadow-md transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-white/90 hover:bg-white text-brand-ink shadow-md transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-brand-ink">
                  {activeItem.title}
                </h3>
                {activeItem.location && (
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-brand-muted">
                    <MapPin className="w-4 h-4 text-brand-royal" />
                    <span>{activeItem.location}</span>
                  </p>
                )}
              </div>
              <span className="text-xs font-bold text-brand-muted">
                Foto {(activeIndex ?? 0) + 1} dari {totalItems}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
