import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  AlertCircle,
  CheckCircle2,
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

export default function AdminPage() {
  const { refreshContent } = useSiteContent();

  const [session, setSession] = useState<Session | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>('products');

  const [dbStatus, setDbStatus] = useState<AdminDatabaseStatus | null>(null);
  const [isCheckingDb, setIsCheckingDb] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);
  const [seedError, setSeedError] = useState<string | null>(null);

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
    try {
      const status = await checkAdminDatabaseStatus();
      setDbStatus(status);
    } finally {
      setIsCheckingDb(false);
    }
  }, []);

  useEffect(() => {
    if (!session) {
      setDbStatus(null);
      return;
    }
    void refreshDatabaseStatus();
  }, [session, refreshDatabaseStatus]);

  const handleSeedDatabase = async () => {
    setIsSeeding(true);
    setSeedError(null);
    setSeedMessage(null);
    try {
      await seedInitialDataToDatabase();
      await refreshDatabaseStatus();
      await refreshContent();
      setSeedMessage(
        'Seluruh data bawaan website (10 produk, 5 FAQ, dan kontak resmi) berhasil disalin ke database. Silakan ubah kapan saja.',
      );
    } catch (err) {
      setSeedError(
        err instanceof Error && err.message ? err.message : 'Gagal mengisi data awal database.',
      );
    } finally {
      setIsSeeding(false);
    }
  };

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

  const needsSeed =
    dbStatus?.schemaReady &&
    (!dbStatus.hasProducts || !dbStatus.hasFaqs || !dbStatus.hasSiteSettings);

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
            {needsSeed && (
              <div className="rounded-xl bg-white border-2 border-brand-royalText/30 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-extrabold text-brand-ink">
                    Database Baru Masih Kosong: Salin Data Bawaan Sekarang?
                  </h2>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Klik tombol di samping untuk menyalin otomatis 10 produk, 5 FAQ, serta nomor
                    WhatsApp saat ini ke database sehingga Anda tinggal edit tanpa mengetik ulang.
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isSeeding}
                  onClick={() => void handleSeedDatabase()}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-lg bg-brand-whatsapp hover:bg-brand-whatsappHover disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-sm shrink-0 transition-colors"
                >
                  {isSeeding ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                      <span>Menyalin Data...</span>
                    </>
                  ) : (
                    <>
                      <Database className="w-4 h-4" aria-hidden="true" />
                      <span>Isi Otomatis Data Awal Website</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {seedMessage && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800"
              >
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5 text-brand-whatsapp"
                  aria-hidden="true"
                />
                <span>{seedMessage}</span>
              </div>
            )}

            {seedError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3.5 text-sm text-red-700"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{seedError}</span>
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
