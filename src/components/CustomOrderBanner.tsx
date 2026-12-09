import { Ruler } from 'lucide-react';
import { buildCustomOrderWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

export function CustomOrderBanner() {
  const customWaUrl = buildCustomOrderWhatsAppUrl();

  return (
    <section aria-label="Layanan Pesanan Custom" className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-navy via-brand-navy to-brand-royal text-white p-7 sm:p-10 lg:p-12 shadow-soft">
          {/* Aksen dekoratif halus */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 w-64 h-64 rounded-full bg-white/10 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -bottom-14 w-48 h-48 rounded-full bg-brand-accent/20 blur-2xl"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs sm:text-sm font-bold text-sky-100">
                <Ruler className="w-4 h-4 text-brand-accent" />
                <span>Layanan Pesanan Custom TR Alumunium</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
                Punya Ukuran Ruangan Khusus? Pesan Custom Aja!
              </h2>

              <p className="text-[15px] sm:text-base text-sky-100 leading-relaxed">
                Kamar atau dapur punya sudut khusus? Konsultasikan panjang, lebar, tinggi, jumlah
                pintu, sekat dalam, hingga pilihan warna kaca dan list rangka sesuai selera
                keluarga Anda.
              </p>

              <p className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 text-sm text-sky-50 leading-relaxed">
                <strong className="text-brand-accent">Panduan Ukur Mini:</strong> Cukup ukur{' '}
                <strong className="font-semibold text-white">Panjang × Lebar × Tinggi</strong> area
                ruangan Anda, atau kirim fotonya lewat WhatsApp—kami bantu hitungkan.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={customWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] w-full sm:w-auto px-6 sm:px-7 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-base shadow-lg transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Diskusi Desain Custom di WA</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
