import { useState } from 'react';
import { Check, Clock, Copy, MapPin, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';

export function AboutSection() {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(siteConfig.address);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = siteConfig.address;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 2500);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <section id="tentang-kami" className="bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Profil Bengkel */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-brand-accent text-xs sm:text-sm font-bold uppercase tracking-wider">
              <span className="w-7 h-0.5 bg-brand-accent rounded-full" />
              <span>Tentang Kami</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight leading-snug">
              Bengkel Alumunium Terpercaya Warga Rantau Rasau
            </h2>

            <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed">
              <strong className="text-brand-ink">{siteConfig.brandName}</strong> hadir membantu
              keluarga di Rantau Rasau dan sekitarnya memiliki lemari serta perabotan dapur
              alumunium yang rapi, kuat, dan tahan lama tanpa khawatir serangan rayap maupun
              kelembaban.
            </p>

            <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed">
              Setiap pesanan dirakit langsung di bengkel kami di{' '}
              <strong className="text-brand-ink">{siteConfig.address}</strong> dengan perhatian
              pada ketepatan sudut, kekokohan rangka, dan kerapian finishing agar nyaman dipakai
              sehari-hari di rumah Anda.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="rounded-2xl bg-brand-surface border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-brand-navy font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-brand-royal shrink-0" />
                  <span>Garansi Kerapian Rakit</span>
                </div>
                <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                  Engsel, rel laci, kunci pintu, dan kaca dicek sebelum dikirim ke rumah Anda.
                </p>
              </div>

              <div className="rounded-2xl bg-brand-surface border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-brand-navy font-bold text-sm">
                  <Clock className="w-4 h-4 text-brand-accent shrink-0" />
                  <span>Komunikasi Langsung</span>
                </div>
                <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                  {siteConfig.serviceAreaNote}
                </p>
              </div>
            </div>
          </div>

          {/* Blok Informasi Lokasi Teks Bersih (Tanpa Embed Google Maps) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-brand-surface border border-slate-200/90 p-6 sm:p-8 shadow-card space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-navy/10 text-brand-navy text-xs font-bold">
                  <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                  <span>Lokasi Bengkel &amp; Kontak Resmi</span>
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-brand-ink">
                  Kunjungi atau Hubungi Kami
                </h3>
              </div>

              {/* Alamat Teks + Tombol Salin Alamat */}
              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-royal/10 text-brand-royal flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Alamat Bengkel
                    </p>
                    <p className="mt-0.5 text-base font-extrabold text-brand-ink">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-4 rounded-xl border border-brand-royal/30 bg-brand-royal/5 hover:bg-brand-royal/10 text-brand-navy font-bold text-sm transition-colors"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-brand-whatsapp" />
                      <span className="text-brand-whatsapp">Alamat Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>

              {/* Jam Operasional */}
              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Jam Operasional
                    </p>
                    <ul className="mt-1 space-y-1 text-sm sm:text-[15px] font-medium text-brand-ink">
                      {siteConfig.operatingHours.map((schedule) => (
                        <li key={schedule}>{schedule}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tautan Sosial Media & WhatsApp Resmi */}
              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href={buildGeneralConsultationWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-brand-whatsapp hover:bg-brand-whatsappHover text-white font-bold text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{siteConfig.whatsappDisplay}</span>
                </a>

                <a
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-white border border-slate-200 hover:border-brand-royal/50 text-brand-navy font-bold text-sm transition-colors"
                >
                  <FacebookIcon className="w-4 h-4 text-brand-royal" />
                  <span>{siteConfig.facebookHandle}</span>
                </a>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-white border border-slate-200 hover:border-brand-accent/50 text-brand-navy font-bold text-sm transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-brand-accent" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
