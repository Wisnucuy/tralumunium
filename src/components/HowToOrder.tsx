import { MessageCircle, Ruler, Truck, Wrench } from 'lucide-react';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

const ORDER_STEPS = [
  {
    step: '01',
    icon: Ruler,
    title: 'Pilih Model / Kirim Ukuran',
    description: 'Pilih dari katalog atau kirim foto sudut ruangan Anda.',
    accentClass: 'bg-brand-royal/10 text-brand-royal',
  },
  {
    step: '02',
    icon: MessageCircle,
    title: 'Konsultasi & Cek Harga via WA',
    description: 'Tanya estimasi biaya dan pilihan bahan secara gratis.',
    accentClass: 'bg-brand-accent/15 text-brand-accentHover',
  },
  {
    step: '03',
    icon: Wrench,
    title: 'Proses Rakit di Rumah',
    description: 'Dikerjakan rapi dan presisi di rumah SK 11 Harapan Makmur.',
    accentClass: 'bg-brand-navy/10 text-brand-navy',
  },
  {
    step: '04',
    icon: Truck,
    title: 'Antar Pesanan Langsung Ke Rumah',
    description: 'Kunci, engsel, rel, dan kaca dicek sebelum serah terima.',
    accentClass: 'bg-brand-whatsapp/10 text-brand-whatsapp',
  },
] as const;

export function HowToOrder() {
  return (
    <section id="cara-pesan" className="bg-brand-surface py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-brand-accent text-xs sm:text-sm font-bold uppercase tracking-wider">
            <span className="w-7 h-0.5 bg-brand-accent rounded-full" />
            <span>Cara Pesan 4 Langkah</span>
            <span className="w-7 h-0.5 bg-brand-accent rounded-full" />
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
            Pesan Mudah Tanpa Ribet
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
            Dari pilih model sampai lemari terpasang rapi di rumah Anda, semua prosesnya bisa
            didiskusikan langsung bersama tim TR Alumunium.
          </p>
        </div>

        <div className="mt-9 sm:mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {ORDER_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-white border border-slate-200/90 shadow-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.accentClass}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-brand-navy text-white text-xs font-extrabold tracking-wider">
                      Langkah {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-brand-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-brand-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 h-1 w-12 rounded-full bg-brand-accent/80" />
              </div>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <a
            href={buildGeneralConsultationWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-brand-accent hover:bg-brand-accentHover text-white font-bold text-base shadow-sm transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Mulai Konsultasi Sekarang</span>
          </a>
        </div>
      </div>
    </section>
  );
}
