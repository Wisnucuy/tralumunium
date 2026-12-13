import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

export function FaqAccordion() {
  const { faqs: faqItems, siteConfig } = useSiteContent();
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink tracking-tight">
            Pertanyaan Umum &amp; Info Material
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-brand-muted leading-relaxed">
            Beberapa pertanyaan yang paling sering ditanyakan pelanggan sebelum memesan lemari dan
            furnitur alumunium di TR Alumunium.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 space-y-3">
          {faqItems.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-brand-surface p-6 text-center text-sm text-brand-muted">
              Belum ada pertanyaan umum yang ditampilkan. Silakan hubungi kami langsung lewat
              WhatsApp di bawah ini.
            </div>
          ) : (
            faqItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-colors ${
                    isOpen ? 'border-brand-royalText bg-white' : 'border-slate-200 bg-brand-surface'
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
                        className={`w-5 h-5 text-brand-royalText shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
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
            })
          )}
        </div>

        <div className="mt-8">
          <p className="text-sm sm:text-[15px] text-brand-muted">
            Masih ada pertanyaan ukuran atau model khusus?
          </p>
          <a
            href={buildGeneralConsultationWhatsAppUrl(siteConfig.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-lg bg-brand-navy hover:bg-brand-royalText text-white font-bold text-sm transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Tanya Langsung Admin via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
