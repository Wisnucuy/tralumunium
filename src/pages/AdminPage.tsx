import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  AlertCircle,
  Database,
  ExternalLink,
  HelpCircle,
  Loader2,
  LogOut,
  MessageSquareText,
  Package,
  PhoneCall,
  RefreshCw,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandIcons';
import { AdminFaqTab } from '../components/admin/AdminFaqTab';
import { AdminLogin } from '../components/admin/AdminLogin';
import { AdminProductsTab } from '../components/admin/AdminProductsTab';
import { AdminSettingsTab } from '../components/admin/AdminSettingsTab';
import { AdminTestimonialsTab } from '../components/admin/AdminTestimonialsTab';
import { useSiteContent } from '../context/SiteContentContext';
import {
  checkAdminDatabaseStatus,
  getAdminSession,
  seedInitialDataToDatabase,
  signOutAdmin,
  subscribeAdminAuth,
  type AdminDatabaseStatus,
} from '../lib/supabase';

type AdminTab = 'products' | 'testimonials' | 'faqs' | 'settings';

const ADMIN_TABS: ReadonlyArray<{ id: AdminTab; label: string; icon: typeof Package }> = [
  { id: 'products', label: 'Produk Katalog', icon: Package },
  { id: 'testimonials', label: 'Ulasan Pembeli', icon: MessageSquareText },
  { id: 'faqs', label: 'Tanya Jawab', icon: HelpCircle },
  { id: 'settings', label: 'Kontak & Alamat', icon: PhoneCall },
];

const SEEDED_KEYS = {
  products: 'tr_alumunium_seeded_products_v1',
  faqs: 'tr_alumunium_seeded_faqs_v1',
  settings: 'tr_alumunium_seeded_settings_v1',
} as const;

function wasSeededBefore(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function markSeeded(key: string): void {
  try {
    window.localStorage.setItem(key, '1');
  } catch {
    // Abaikan jika penyimpanan lokal dibatasi
  }
}

export default function AdminPage() {
  const { refreshContent } = useSiteContent();

  const [session, setSession] = useState<Session | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('products');

  const [dbStatus, setDbStatus] = useState<AdminDatabaseStatus | null>(null);
  const [isCheckingDb, setIsCheckingDb] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Panel Pengelola | TR Alumunium';

    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const createdMeta = !robotsMeta;
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    const previousRobots = robotsMeta.content;
    robotsMeta.content = 'noindex, nofollow';

    return () => {
      document.title = previousTitle;
      if (robotsMeta) {
        if (createdMeta) {
          robotsMeta.remove();
        } else {
          robotsMeta.content = previousRobots;
        }
      }
    };
  }, []);

  useEffect(() => {
    let active = true;
    void getAdminSession().then((current) => {
      if (active) {
        setSession(current);
        setIsCheckingSession(false);
      }
    });

    const unsubscribe = subscribeAdminAuth((nextSession) => {
      if (active) {
        setSession(nextSession);
        setIsCheckingSession(false);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const refreshDatabaseStatus = useCallback(async () => {
    setIsCheckingDb(true);
    setInitError(null);
    try {
      let status = await checkAdminDatabaseStatus();
      if (status.schemaReady) {
        const allEmpty = !status.hasProducts && !status.hasFaqs && !status.hasSiteSettings;
        const seedProducts = !status.hasProducts && (allEmpty || !wasSeededBefore(SEEDED_KEYS.products));
        const seedFaqs = !status.hasFaqs && (allEmpty || !wasSeededBefore(SEEDED_KEYS.faqs));
        const seedSettings =
          !status.hasSiteSettings && (allEmpty || !wasSeededBefore(SEEDED_KEYS.settings));

        if (seedProducts || seedFaqs || seedSettings) {
          try {
            await seedInitialDataToDatabase({
              schemaReady: true,
              hasProducts: !seedProducts,
              hasFaqs: !seedFaqs,
              hasSiteSettings: !seedSettings,
              missingTablesMessage: null,
            });
            if (seedProducts) markSeeded(SEEDED_KEYS.products);
            if (seedFaqs) markSeeded(SEEDED_KEYS.faqs);
            if (seedSettings) markSeeded(SEEDED_KEYS.settings);
            status = await checkAdminDatabaseStatus();
            void refreshContent();
          } catch (err) {
            setInitError(
              err instanceof Error && err.message
                ? `Gagal menyiapkan data awal: ${err.message}`
                : 'Gagal menyiapkan data awal ke database.',
            );
          }
        }
      }

      setDbStatus(status);
    } finally {
      setIsCheckingDb(false);
    }
  }, [refreshContent]);

  useEffect(() => {
    if (!session) {
      setDbStatus(null);
      return;
    }
    void refreshDatabaseStatus();
  }, [session, refreshDatabaseStatus]);

  if (isCheckingSession) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="min-h-screen bg-brand-surface flex items-center justify-center p-6"
      >
        <div className="inline-flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-brand-navy">
          <Loader2 className="w-5 h-5 animate-spin motion-reduce:animate-none" />
          <span>Memeriksa sesi pengelola...</span>
        </div>
      </div>
    );
  }

  if (!session) {
    return <AdminLogin />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-brand-surface text-brand-ink">
      <a href="#admin-main-content" className="skip-link">
        Lewati ke area kelola
      </a>

      <header className="bg-brand-navy text-white border-b-[3px] border-brand-accentLine">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo
              className="w-16 h-10 bg-white rounded-lg p-0.5 shrink-0"
              width={64}
              height={40}
            />
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-white truncate">
                Panel Pengelola TR Alumunium
              </h1>
              <p className="text-xs text-sky-200 truncate">
                Masuk sebagai {session.user.email ?? 'Admin'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Lihat Website</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Menu pengelolaan website"
          className="bg-white border-b border-slate-200 text-brand-ink"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-2.5 no-scrollbar">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg text-sm font-bold whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-brand-navy text-white'
                      : 'bg-brand-surface text-brand-muted border border-slate-200 hover:border-brand-royalText hover:text-brand-navy'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main
        id="admin-main-content"
        tabIndex={-1}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6"
      >
        {isCheckingDb || dbStatus === null ? (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl bg-white border border-slate-200 p-4 text-sm font-medium text-brand-muted flex items-center gap-2"
          >
            <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
            <span>Memeriksa kesiapan database...</span>
          </div>
        ) : dbStatus && !dbStatus.schemaReady ? (
          <div
            role="alert"
            className="rounded-xl bg-amber-50 border border-amber-300 p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-amber-900 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-2 text-sm text-brand-ink">
                <h2 className="text-base font-extrabold text-amber-950">
                  Tabel Pengelolaan Website Belum Diaktifkan di Supabase
                </h2>
                <p className="text-brand-muted leading-relaxed">
                  Agar produk, foto, FAQ, dan kontak bisa diubah dari panel ini, buka menu{' '}
                  <strong>SQL Editor</strong> di dashboard Supabase Anda, lalu jalankan isi file{' '}
                  <code>supabase/schema.sql</code> satu kali saja.
                </p>
                <button
                  type="button"
                  onClick={() => void refreshDatabaseStatus()}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-brand-navy hover:bg-brand-royalText text-white font-bold text-sm"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Periksa Ulang Database</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {initError && (
              <div
                role="alert"
                className="rounded-xl bg-white border border-red-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 text-sm text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{initError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => void refreshDatabaseStatus()}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg bg-brand-navy hover:bg-brand-royalText text-white font-bold text-sm shrink-0"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Coba Lagi</span>
                </button>
              </div>
            )}

            {activeTab === 'products' && (
              <AdminProductsTab onDataChanged={() => void refreshContent()} />
            )}
            {activeTab === 'testimonials' && <AdminTestimonialsTab />}
            {activeTab === 'faqs' && <AdminFaqTab onDataChanged={() => void refreshContent()} />}
            {activeTab === 'settings' && (
              <AdminSettingsTab onDataChanged={() => void refreshContent()} />
            )}
          </>
        )}
      </main>
    </div>
  );
}
