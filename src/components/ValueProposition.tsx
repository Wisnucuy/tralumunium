import { Headphones, Ruler, ShieldCheck, Wrench } from 'lucide-react';

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: 'Anti Rayap & Tahan Air',
    description: 'Rangka alumunium kokoh, bebas lapuk di ruang dapur maupun kamar lembab.',
  },
  {
    icon: Ruler,
    title: 'Ukuran & Model Custom',
    description: 'Panjang, tinggi, hingga jumlah pintu disesuaikan sudut ruangan Anda.',
  },
  {
    icon: Wrench,
    title: 'Rakit Rapi di Rumah',
    description: 'Sambungan presisi, pintu simetris, kunci dan rel dicek sebelum kirim.',
  },
  {
    icon: Headphones,
    title: 'Konsultasi Gratis',
    description: 'Tanya model atau estimasi biaya lewat WhatsApp tanpa biaya tambahan.',
  },
] as const;

export function ValueProposition() {
  return (
    <section
      aria-label="Keunggulan TR Alumunium"
      className="bg-brand-navy text-white border-t-[3px] border-brand-accentLine"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 py-4 sm:py-3 lg:py-1 lg:px-5 first:lg:pl-0 last:lg:pr-0"
              >
                <Icon className="w-5 h-5 text-sky-200 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-[15px] font-bold text-white leading-snug">{item.title}</h2>
                  <p className="mt-1 text-sm text-sky-100 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
