import { Headphones, Ruler, ShieldCheck, Wrench } from 'lucide-react';

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: 'Anti Rayap & Anti Karat',
    description: 'Rangka alumunium dan panel pilihan awet puluhan tahun, bebas keropos dan lembab.',
  },
  {
    icon: Ruler,
    title: 'Bisa Custom Ukuran & Model',
    description: 'Panjang, tinggi, jumlah pintu, hingga warna kaca menyesuaikan kebutuhan rumah.',
  },
  {
    icon: Wrench,
    title: 'Pengerjaan Rapi & Presisi',
    description: 'Sambungan kuat, pintu simetris, dan finishing bersih dikerjakan langsung di rumah.',
  },
  {
    icon: Headphones,
    title: 'Konsultasi Gratis',
    description: 'Tanya model atau diskusi estimasi ukuran terlebih dahulu lewat WhatsApp tanpa biaya.',
  },
] as const;

export function ValueProposition() {
  return (
    <section
      aria-label="Keunggulan TR Alumunium"
      className="bg-brand-navy text-white border-y border-brand-navy"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-brand-accent" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white leading-snug">{item.title}</h2>
                  <p className="mt-1 text-sm text-sky-100/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
