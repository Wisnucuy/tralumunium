import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqItems } from '../data/faq';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-brand-accent text-xs sm:text-sm font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Pertanyaan Umum (FAQ)</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
            Informasi Pemesanan &amp; Material
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
            Beberapa pertanyaan yang paling sering ditanyakan pelanggan sebelum memesan lemari dan
            furnitur alumunium di TR Alumunium.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 space-y-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl bg-brand-surface border transition-colors ${
                  isOpen ? 'border-brand-royal/40 shadow-card bg-white' : 'border-slate-200'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] sm:text-base font-bold text-brand-ink leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-royal shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 pt-0 text-[15px] text-brand-muted leading-relaxed border-t border-slate-100"
                  >
                    <p className="pt-3">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm sm:text-[15px] text-brand-muted">
            Masih ada pertanyaan ukuran atau model khusus?
          </p>
          <a
            href={buildGeneralConsultationWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl bg-brand-navy hover:bg-brand-royal text-white font-bold text-sm transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Tanya Langsung Admin via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
