import { useState } from 'react';
import { Check, Clock, Copy, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';

export function AboutSection() {
  const { siteConfig } = useSiteContent();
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
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight leading-snug">
              Spesialis Alumunium Terpercaya Warga Rantau Rasau
            </h2>

            <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed">
              <strong className="text-brand-ink">{siteConfig.brandName}</strong> hadir membantu
              keluarga di Rantau Rasau dan sekitarnya memiliki lemari serta perabotan dapur
              alumunium yang rapi, kuat, dan tahan lama tanpa khawatir serangan rayap maupun
              kelembaban.
            </p>

            <p className="text-[15px] sm:text-base text-brand-muted leading-relaxed">
              Setiap pesanan dirakit langsung di rumah kami di{' '}
              <strong className="text-brand-ink">{siteConfig.address}</strong> dengan perhatian
              pada ketepatan sudut, kekokohan rangka, dan kerapian finishing agar nyaman dipakai
              sehari-hari di rumah Anda.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="rounded-xl bg-brand-surface border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-brand-navy font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-brand-royalText shrink-0" aria-hidden="true" />
                  <span>Garansi Kerapian Rakit</span>
                </div>
                <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                  Engsel, rel laci, kunci pintu, dan kaca dicek sebelum dikirim ke rumah Anda.
                </p>
              </div>

              <div className="rounded-xl bg-brand-surface border border-slate-200 p-4">
                <div className="flex items-center gap-2 text-brand-navy font-bold text-sm">
                  <Clock className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                  <span>Komunikasi Langsung</span>
                </div>
                <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                  {siteConfig.serviceAreaNote}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl bg-brand-surface border border-slate-200 p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="text-xl font-extrabold text-brand-ink">
                  Alamat Rumah &amp; Kontak Resmi
                </h3>
                <p className="mt-1 text-sm text-brand-muted">
                  Silakan datang langsung atau hubungi kami untuk diskusi ukuran dan model.
                </p>
              </div>

              <div className="rounded-lg bg-white border border-slate-200 p-4 sm:p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-surface border border-slate-200 text-brand-royalText flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-muted">Alamat Rumah</p>
                    <p className="mt-0.5 text-base font-extrabold text-brand-ink">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-4 rounded-lg bg-brand-navy hover:bg-brand-royalText active:brightness-90 text-white font-bold text-sm transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buka di Google Maps</span>
                    <span className="sr-only"> (membuka tab baru)</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    aria-live="polite"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-4 rounded-lg border border-slate-300 bg-brand-surface hover:bg-slate-100 active:bg-slate-200 text-brand-navy font-bold text-sm transition-colors"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 text-brand-whatsapp" aria-hidden="true" />
                        <span className="text-brand-whatsapp">Alamat Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-lg bg-white border border-slate-200 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-surface border border-slate-200 text-brand-accent flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-muted">Jam Operasional</p>
                    <ul className="mt-1 space-y-1 text-sm sm:text-[15px] font-medium text-brand-ink">
                      {siteConfig.operatingHours.map((schedule) => (
                        <li key={schedule}>{schedule}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href={buildGeneralConsultationWhatsAppUrl(siteConfig.whatsappNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-brand-whatsapp hover:bg-brand-whatsappHover text-white font-bold text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{siteConfig.whatsappDisplay}</span>
                </a>

                <a
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-white border border-slate-200 hover:border-brand-royalText text-brand-navy font-bold text-sm transition-colors"
                >
                  <FacebookIcon className="w-4 h-4 text-brand-royalText" />
                  <span>{siteConfig.facebookHandle}</span>
                </a>

                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg bg-white border border-slate-200 hover:border-brand-accent text-brand-navy font-bold text-sm transition-colors"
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
