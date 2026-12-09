import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandIcons';

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Katalog', href: '#katalog' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Testimoni', href: '#testimoni' },
] as const;

type NavHref = (typeof NAV_LINKS)[number]['href'];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<NavHref>('#beranda');
  const scrollLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const updateActiveOnScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) {
        return;
      }

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 40) {
        setActiveHref('#testimoni');
        return;
      }

      const triggerOffset = 130;
      let currentActive: NavHref = '#beranda';

      for (const link of NAV_LINKS) {
        const sectionId = link.href.slice(1);
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= triggerOffset) {
            currentActive = link.href;
          }
        }
      }

      setActiveHref(currentActive);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveOnScroll);
  }, []);

  const handleLinkClick = (href: NavHref) => {
    setActiveHref(href);
    scrollLockUntilRef.current = Date.now() + 800;
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] sm:h-20 gap-3 sm:gap-4">
          {/* Kiri: Logo Asli menyatu dengan latar putih + Nama Brand TR ALUMUNIUM */}
          <a
            href="#beranda"
            onClick={() => handleLinkClick('#beranda')}
            className="flex items-center gap-2 sm:gap-3 shrink-0 group min-w-0"
          >
            <BrandLogo className="w-[84px] h-12 sm:w-[118px] sm:h-16 bg-white transition-transform group-hover:scale-[1.03] shrink-0" />
            <div className="leading-tight">
              <span className="block text-sm sm:text-lg font-extrabold tracking-tight text-brand-navy whitespace-nowrap">
                {siteConfig.brandNavbarTitle}
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-brand-muted whitespace-nowrap">
                Rantau Rasau
              </span>
            </div>
          </a>

          {/* Kanan (Desktop): Navigasi Utama dengan Indikator Menu Aktif */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2 rounded-xl text-[15px] font-bold transition-all ${
                    isActive
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'text-brand-muted hover:text-brand-navy hover:bg-brand-surface'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Kanan (Mobile): Tombol Hamburger Menu */}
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

      {/* Drawer Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white shadow-lg">
          <nav
            aria-label="Menu navigasi mobile"
            className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between min-h-[44px] px-3.5 rounded-xl text-base font-bold transition-colors ${
                    isActive
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'text-brand-ink hover:bg-brand-surface hover:text-brand-navy'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-brand-accent" aria-hidden="true" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
