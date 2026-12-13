import { useSiteContent } from '../context/SiteContentContext';
import { buildCustomOrderWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

export function CustomOrderBanner() {
  const { siteConfig } = useSiteContent();
  const customWaUrl = buildCustomOrderWhatsAppUrl(siteConfig.whatsappNumber);

  return (
    <section aria-label="Layanan Pesanan Custom" className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-brand-navy border-l-4 border-brand-accentLine text-white p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-bold text-sky-200">
                Layanan Pesanan Custom TR Alumunium
              </p>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug text-white">
                Punya Ukuran Ruangan Khusus? Pesan Custom Aja!
              </h2>

              <p className="text-[15px] sm:text-base text-sky-100 leading-relaxed">
                Kamar atau dapur punya sudut khusus? Konsultasikan panjang, lebar, tinggi, jumlah
                pintu, sekat dalam, hingga pilihan warna kaca dan list rangka sesuai selera
                keluarga Anda.
              </p>

              <p className="rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-sm text-sky-50 leading-relaxed">
                <strong className="font-bold text-white">Panduan Ukur Mini:</strong> Cukup ukur{' '}
                <strong className="font-semibold text-white">Panjang × Lebar × Tinggi</strong> area
                ruangan Anda, atau kirim fotonya lewat WhatsApp, kami bantu hitungkan.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={customWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] w-full sm:w-auto px-6 sm:px-7 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-base transition-colors"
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
