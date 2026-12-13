import { useState, type FormEvent } from 'react';
import { AlertCircle, Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { isSupabaseConfigured, signInAdmin } from '../../lib/supabase';
import { BrandLogo } from '../BrandIcons';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setErrorMessage('Mohon isi email dan kata sandi admin terlebih dahulu.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signInAdmin(cleanEmail, password);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : 'Gagal masuk. Periksa kembali email dan kata sandi Anda.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col justify-center px-4 py-10">
      <div className="w-full max-w-md mx-auto">
        <div className="rounded-xl bg-white border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
            <BrandLogo
              className="w-20 h-11 bg-white border border-slate-200 rounded-lg p-0.5 shrink-0"
              width={80}
              height={44}
            />
            <div>
              <h1 className="text-xl font-extrabold text-brand-ink leading-tight">
                Panel Pengelola Usaha
              </h1>
              <p className="text-xs font-semibold text-brand-muted">TR Alumunium Rantau Rasau</p>
            </div>
          </div>

          {!isSupabaseConfigured ? (
            <div
              role="alert"
              className="rounded-lg bg-amber-50 border border-amber-300 p-4 text-sm text-brand-ink space-y-2"
            >
              <p className="font-bold flex items-center gap-2 text-amber-900">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pengaturan Supabase Belum Aktif</span>
              </p>
              <p className="text-brand-muted leading-relaxed">
                Panel admin membutuhkan koneksi Supabase (`VITE_SUPABASE_URL` dan
                `VITE_SUPABASE_ANON_KEY`) di pengaturan Environment Variables Vercel atau file
                `.env` lokal agar data foto, produk, dan ulasan bisa disimpan dengan aman.
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-brand-muted leading-relaxed">
                Masuk memakai akun admin untuk mengganti foto produk, mengubah daftar ukuran,
                mengatur ulasan pelanggan, serta memperbarui nomor WhatsApp.
              </p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-sm font-bold text-brand-ink mb-1.5"
                  >
                    Email Admin
                  </label>
                  <input
                    id="admin-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    required
                    placeholder="Masukkan email admin"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-sm font-bold text-brand-ink mb-1.5"
                  >
                    Kata Sandi
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="admin-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      placeholder="Masukkan kata sandi"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="w-full min-h-[44px] pl-3.5 pr-12 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                      className="absolute right-0.5 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-brand-muted hover:text-brand-navy"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3.5 text-sm text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full px-5 rounded-lg bg-brand-navy hover:bg-brand-royalText disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-base transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin motion-reduce:animate-none" />
                      <span>Sedang memeriksa...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Masuk ke Panel Kelola</span>
                    </>
                  )}
                </button>
              </form>

              <p className="text-xs text-brand-muted leading-relaxed pt-2 border-t border-slate-100">
                Simpan tautan halaman ini secara pribadi agar tidak sembarang orang membuka halaman
                pengelolaan usaha Anda.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
