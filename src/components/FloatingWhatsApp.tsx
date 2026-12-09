import { buildGeneralConsultationWhatsAppUrl } from '../lib/whatsapp';
import { WhatsAppIcon } from './BrandIcons';

export function FloatingWhatsApp() {
  const waUrl = buildGeneralConsultationWhatsAppUrl();

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi TR Alumunium via WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2.5 min-h-[52px] px-4 sm:px-5 rounded-full bg-brand-whatsapp hover:bg-brand-whatsappHover text-white font-bold text-sm sm:text-[15px] shadow-xl transition-all hover:scale-105 active:scale-95"
    >
      <WhatsAppIcon className="w-6 h-6 shrink-0" />
      <span className="hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
}
