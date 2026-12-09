import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/logo-tr-alumunium.svg';
import { siteConfig } from '../data/siteConfig';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Katalog', href: '#katalog' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Testimoni', href: '#testimoni' },
] as const;

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const waUrl = buildGeneralConsultationWhatsAppUrl();

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[72px] gap-4">
          {/* Kiri: Logo + Nama Brand */}
          <a
            href="#beranda"
            onClick={closeMenu}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
          >
            <img
              src={logoImg}
              alt="Logo TR Alumunium"
              className="w-10 h-10 rounded-xl shadow-sm transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-brand-navy">
                {siteConfig.brandNavbarTitle}
              </span>
              <span className="block text-xs font-medium text-brand-muted">
                Rantau Rasau
              </span>
            </div>
          </a>

          {/* Tengah: Navigasi Desktop */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-[15px] font-semibold text-brand-muted hover:text-brand-navy hover:bg-brand-surface transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Kanan: Tombol Hubungi WA + Hamburger Mobile */}
          <div className="flex items-center gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 sm:px-5 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white text-sm sm:text-[15px] font-bold shadow-sm transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              <span>Hubungi WA</span>
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 text-brand-navy hover:bg-brand-surface transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Drawer Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
          <nav
            aria-label="Menu navigasi mobile"
            className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-semibold text-brand-ink hover:bg-brand-surface hover:text-brand-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 mt-1 border-t border-slate-100">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 min-h-[46px] w-full rounded-xl bg-brand-whatsapp hover:bg-brand-whatsappHover text-white font-bold text-base transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Chat WhatsApp ({siteConfig.whatsappDisplay})</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
