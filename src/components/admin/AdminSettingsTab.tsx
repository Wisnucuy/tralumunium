import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RefreshCw, Save } from 'lucide-react';
import { siteConfig as defaultSiteConfig } from '../../data/siteConfig';
import { fetchPublicSiteSettings, saveAdminSiteSettings } from '../../lib/supabase';
import { normalizeWhatsAppInput } from '../../lib/whatsapp';

export function AdminSettingsTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [whatsappInput, setWhatsappInput] = useState<string>(defaultSiteConfig.whatsappDisplay);
  const [address, setAddress] = useState<string>(defaultSiteConfig.address);
  const [serviceAreaNote, setServiceAreaNote] = useState<string>(defaultSiteConfig.serviceAreaNote);
  const [operatingHoursText, setOperatingHoursText] = useState<string>(
    defaultSiteConfig.operatingHours.join('\n'),
  );
  const [facebookHandle, setFacebookHandle] = useState<string>(defaultSiteConfig.facebookHandle);
  const [facebookUrl, setFacebookUrl] = useState<string>(defaultSiteConfig.facebookUrl);
  const [instagramHandle, setInstagramHandle] = useState<string>(defaultSiteConfig.instagramHandle);
  const [instagramUrl, setInstagramUrl] = useState<string>(defaultSiteConfig.instagramUrl);

  const loadSettings = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const remote = await fetchPublicSiteSettings();
      const source = remote ?? defaultSiteConfig;
      setWhatsappInput(source.whatsappDisplay);
      setAddress(source.address);
      setServiceAreaNote(source.serviceAreaNote);
      setOperatingHoursText(source.operatingHours.join('\n'));
      setFacebookHandle(source.facebookHandle);
      setFacebookUrl(source.facebookUrl);
      setInstagramHandle(source.instagramHandle);
      setInstagramUrl(source.instagramUrl);
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message ? err.message : 'Gagal memuat informasi usaha.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  const normalizedWa = normalizeWhatsAppInput(whatsappInput);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (normalizedWa.number.length < 10) {
      setErrorMessage('Mohon masukkan nomor WhatsApp yang valid (minimal 10 digit).');
      return;
    }

    if (address.trim().length < 5) {
      setErrorMessage('Alamat rumah usaha wajib diisi dengan jelas.');
      return;
    }

    const parsedHours = operatingHoursText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (parsedHours.length === 0) {
      setErrorMessage('Minimal isi 1 baris jadwal jam operasional.');
      return;
    }

    const cleanIgHandle = instagramHandle.trim().startsWith('@')
      ? instagramHandle.trim()
      : `@${instagramHandle.trim()}`;

    setIsSaving(true);
    try {
      await saveAdminSiteSettings({
        brandName: defaultSiteConfig.brandName,
        brandNavbarTitle: defaultSiteConfig.brandNavbarTitle,
        tagline: defaultSiteConfig.tagline,
        whatsappNumber: normalizedWa.number,
        whatsappDisplay: normalizedWa.display,
        facebookHandle: facebookHandle.trim() || defaultSiteConfig.facebookHandle,
        facebookUrl: facebookUrl.trim() || defaultSiteConfig.facebookUrl,
        instagramHandle: cleanIgHandle === '@' ? defaultSiteConfig.instagramHandle : cleanIgHandle,
        instagramUrl: instagramUrl.trim() || defaultSiteConfig.instagramUrl,
        address: address.trim(),
        googleMapsUrl: defaultSiteConfig.googleMapsUrl,
        serviceAreaNote: serviceAreaNote.trim() || defaultSiteConfig.serviceAreaNote,
        operatingHours: parsedHours,
        copyrightYear: defaultSiteConfig.copyrightYear,
      });

      setWhatsappInput(normalizedWa.display);
      setSuccessMessage(
        'Kontak WhatsApp, alamat, dan jam operasional berhasil diperbarui di website.',
      );
      onDataChanged();
    } catch (err) {
      setErrorMessage(
        err instanceof Error && err.message ? err.message : 'Gagal menyimpan pengaturan usaha.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div role="status" aria-live="polite" className="space-y-3">
        <p className="text-sm font-medium text-brand-muted">Memuat pengaturan info usaha...</p>
        <div className="h-64 rounded-xl bg-white border border-slate-200 animate-pulse motion-reduce:animate-none" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-brand-ink">Kontak, Alamat &amp; Jam Buka</h2>
          <p className="text-sm text-brand-muted">
            Jika nomor WhatsApp atau jam operasional berubah, ubah di sini agar seluruh tombol WA di
            website otomatis mengikuti nomor terbaru.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadSettings()}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-slate-300 bg-white hover:bg-brand-surface text-brand-navy font-bold text-sm shrink-0"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" />
          <span>Muat Ulang</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-xl bg-white border border-slate-200 p-5 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="cfg-wa" className="block text-sm font-bold text-brand-ink mb-1.5">
              Nomor WhatsApp Aktif <span className="text-brand-accent">*</span>
            </label>
            <input
              id="cfg-wa"
              type="tel"
              required
              placeholder="Contoh: 0822 8071 1352"
              value={whatsappInput}
              onChange={(event) => setWhatsappInput(event.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
            />
            <p className="mt-1.5 text-xs text-brand-muted">
              Tampilan di website: <strong className="text-brand-ink">{normalizedWa.display}</strong>{' '}
              (tautan: <code className="text-brand-royalText">wa.me/{normalizedWa.number}</code>)
            </p>
          </div>

          <div>
            <label htmlFor="cfg-addr" className="block text-sm font-bold text-brand-ink mb-1.5">
              Alamat Rumah / Lokasi Usaha <span className="text-brand-accent">*</span>
            </label>
            <input
              id="cfg-addr"
              type="text"
              required
              placeholder="Masukkan alamat lengkap usaha"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
            />
          </div>
        </div>

        <div>
          <label htmlFor="cfg-area" className="block text-sm font-bold text-brand-ink mb-1.5">
            Catatan Wilayah Pengiriman
          </label>
          <input
            id="cfg-area"
            type="text"
            placeholder="Contoh: Pengiriman langsung ke area Rantau Rasau dan sekitarnya."
            value={serviceAreaNote}
            onChange={(event) => setServiceAreaNote(event.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-[15px] text-brand-ink placeholder:text-slate-500 focus:border-brand-royalText"
          />
        </div>

        <div>
          <label htmlFor="cfg-hours" className="block text-sm font-bold text-brand-ink mb-1">
            Jam Operasional <span className="text-brand-accent">*</span>
          </label>
          <p className="text-xs text-brand-muted mb-1.5">
            Tulis 1 jadwal per baris, tekan Enter untuk menambahkan baris baru.
          </p>
          <textarea
            id="cfg-hours"
            rows={3}
            required
            value={operatingHoursText}
            onChange={(event) => setOperatingHoursText(event.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-[15px] text-brand-ink focus:border-brand-royalText resize-y"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200">
          <div>
            <label htmlFor="cfg-fb-name" className="block text-sm font-bold text-brand-ink mb-1">
              Nama Akun Facebook
            </label>
            <input
              id="cfg-fb-name"
              type="text"
              value={facebookHandle}
              onChange={(event) => setFacebookHandle(event.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-brand-ink focus:border-brand-royalText"
            />
          </div>

          <div>
            <label htmlFor="cfg-fb-url" className="block text-sm font-bold text-brand-ink mb-1">
              Tautan Halaman Facebook
            </label>
            <input
              id="cfg-fb-url"
              type="url"
              value={facebookUrl}
              onChange={(event) => setFacebookUrl(event.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-brand-ink focus:border-brand-royalText"
            />
          </div>

          <div>
            <label htmlFor="cfg-ig-name" className="block text-sm font-bold text-brand-ink mb-1">
              Username Instagram
            </label>
            <input
              id="cfg-ig-name"
              type="text"
              value={instagramHandle}
              onChange={(event) => setInstagramHandle(event.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-brand-ink focus:border-brand-royalText"
            />
          </div>

          <div>
            <label htmlFor="cfg-ig-url" className="block text-sm font-bold text-brand-ink mb-1">
              Tautan Profil Instagram
            </label>
            <input
              id="cfg-ig-url"
              type="url"
              value={instagramUrl}
              onChange={(event) => setInstagramUrl(event.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-brand-ink focus:border-brand-royalText"
            />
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

        {successMessage && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-800"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-brand-whatsapp" aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg bg-brand-navy hover:bg-brand-royalText disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-base transition-colors"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" />
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>Simpan Pengaturan Usaha</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
