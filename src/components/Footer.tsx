import { MapPin } from 'lucide-react';
import logoImg from '../assets/logo-tr-alumunium.svg';
import { siteConfig } from '../data/siteConfig';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './BrandIcons';

const QUICK_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Katalog Produk', href: '#katalog' },
  { label: 'Galeri Pelanggan', href: '#galeri' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Testimoni', href: '#testimoni' },
] as const;

export function Footer() {
  const waUrl = buildGeneralConsultationWhatsAppUrl();

  return (
    <footer className="bg-brand-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand & Alamat */}
          <div className="md:col-span-5 space-y-4">
            <a href="#beranda" className="inline-flex items-center gap-3">
              <img
                src={logoImg}
                alt="Logo TR Alumunium"
                className="w-11 h-11 rounded-xl border border-white/20"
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

            <p className="text-sm sm:text-[15px] text-sky-100/90 leading-relaxed max-w-md">
              Spesialis pembuatan lemari pakaian, lemari hias, rak alumunium, meja dapur, dan
              lemari set dapur dengan material berkualitas serta layanan pesan custom ukuran.
            </p>

            <div className="inline-flex items-start gap-2.5 text-sm text-sky-100">
              <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-1" />
              <span>{siteConfig.address}</span>
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-200">
              Navigasi Cepat
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 text-sm sm:text-[15px] text-sky-100 hover:text-brand-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak Resmi */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-sky-200">
              Kontak Resmi
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm sm:text-[15px] text-sky-100 hover:text-white transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg bg-brand-whatsapp flex items-center justify-center shrink-0">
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
                  className="inline-flex items-center gap-3 text-sm sm:text-[15px] text-sky-100 hover:text-white transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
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
                  className="inline-flex items-center gap-3 text-sm sm:text-[15px] text-sky-100 hover:text-white transition-colors"
                >
                  <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <InstagramIcon className="w-4 h-4 text-brand-accent" />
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

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-sky-200/90 text-center sm:text-left">
          <p>
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. Seluruh hak cipta dilindungi.
          </p>
          <p>{siteConfig.address}</p>
        </div>
      </div>
    </footer>
  );
}
