import { MessageCircle, Ruler, Truck, Wrench } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

const ORDER_STEPS = [
  {
    step: '01',
    icon: Ruler,
    title: 'Pilih Model / Kirim Ukuran',
    description: 'Pilih dari katalog atau kirim foto sudut ruangan Anda.',
  },
  {
    step: '02',
    icon: MessageCircle,
    title: 'Konsultasi & Cek Harga via WA',
    description: 'Tanya estimasi biaya dan pilihan bahan secara gratis.',
  },
  {
    step: '03',
    icon: Wrench,
    title: 'Proses Rakit di Rumah',
    description: 'Dikerjakan rapi dan presisi di rumah SK 11 Harapan Makmur.',
  },
  {
    step: '04',
    icon: Truck,
    title: 'Antar Pesanan Langsung Ke Rumah',
    description: 'Kunci, engsel, rel, dan kaca dicek sebelum serah terima.',
  },
] as const;

export function HowToOrder() {
  const { siteConfig } = useSiteContent();

  return (
    <section id="cara-pesan" className="bg-brand-surface py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
            Cara Pesan Mudah dalam 4 Langkah
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
            Dari pilih model sampai lemari terpasang rapi di rumah Anda, semua prosesnya bisa
            didiskusikan langsung bersama tim TR Alumunium.
          </p>
        </div>

        <ol className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {ORDER_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="p-6 flex flex-col gap-3 sm:border-b lg:border-b-0 sm:odd:border-r lg:odd:border-r-0 border-slate-200 last:border-b-0"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-brand-navy text-white text-xs font-extrabold">
                    Langkah {item.step}
                  </span>
                  <Icon className="w-5 h-5 text-brand-royalText shrink-0" aria-hidden="true" />
                </div>

                <h3 className="text-lg font-extrabold text-brand-ink leading-snug">
                  {item.title}
                </h3>
                <p className="text-[15px] text-brand-muted leading-relaxed">{item.description}</p>
              </li>
            );
          })}
        </ol>

        <div className="mt-8">
          <a
            href={buildGeneralConsultationWhatsAppUrl(siteConfig.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-lg bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-base transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Mulai Konsultasi Sekarang</span>
          </a>
        </div>
      </div>
    </section>
  );
}
