import { MapPin } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { BrandLogo, FacebookIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';

const QUICK_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Katalog Produk', href: '#katalog' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Cara Pesan', href: '#cara-pesan' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Testimoni', href: '#testimoni' },
] as const;

export function Footer() {
  const { siteConfig } = useSiteContent();
  const waUrl = buildGeneralConsultationWhatsAppUrl(siteConfig.whatsappNumber);

  return (
    <footer className="bg-brand-navy text-white border-t-[3px] border-brand-accentLine">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-24 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          <div className="md:col-span-5 space-y-4">
            <a href="#beranda" className="inline-flex items-center gap-3.5">
              <BrandLogo
                className="w-32 h-[72px] sm:w-36 sm:h-20 bg-white rounded-lg px-1.5 py-1 shrink-0"
                width={144}
                height={80}
              />
              <div>
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  {siteConfig.brandNavbarTitle}
                </span>
                <span className="block text-xs font-medium text-sky-200">
                  {siteConfig.tagline}
                </span>
              </div>
            </a>

            <p className="text-sm sm:text-[15px] text-sky-100 leading-relaxed max-w-md">
              Spesialis pembuatan lemari pakaian, lemari hias, rak alumunium, meja dapur, dan
              lemari set dapur dengan material berkualitas serta layanan pesan custom ukuran.
            </p>

            <div className="inline-flex items-start gap-2.5 text-sm text-sky-100">
              <MapPin className="w-4 h-4 text-sky-200 shrink-0 mt-1" aria-hidden="true" />
              <span>{siteConfig.address}</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-extrabold text-sky-200">Navigasi Cepat</h3>
            <ul className="mt-3 space-y-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] text-sm sm:text-[15px] text-sky-100 hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-extrabold text-sky-200">Kontak Resmi</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 min-h-[44px] text-sm sm:text-[15px] text-sky-100 hover:text-white transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-brand-whatsapp flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-4 h-4 text-white" />
                  </span>
                  <span>
                    <span className="block text-xs text-sky-200">WhatsApp</span>
                    <strong className="font-bold text-white">{siteConfig.whatsappDisplay}</strong>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={siteConfig.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 min-h-[44px] text-sm sm:text-[15px] text-sky-100 hover:text-white transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <FacebookIcon className="w-4 h-4 text-sky-200" />
                  </span>
                  <span>
                    <span className="block text-xs text-sky-200">Facebook</span>
                    <strong className="font-bold text-white">{siteConfig.facebookHandle}</strong>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 min-h-[44px] text-sm sm:text-[15px] text-sky-100 hover:text-white transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-4 h-4 text-white" />
                  </span>
                  <span>
                    <span className="block text-xs text-sky-200">Instagram</span>
                    <strong className="font-bold text-white">{siteConfig.instagramHandle}</strong>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 md:pr-48 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-sky-200 text-center sm:text-left">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. Seluruh hak cipta dilindungi.
          </p>
          <p>{siteConfig.address}</p>
        </div>
      </div>
    </footer>
  );
}
