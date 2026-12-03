import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const WHATSAPP_NUMBER = '529841113032';

export const WhatsAppFloat: React.FC = () => {
  const { t } = useLanguage();
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.whatsappFloat.prefillMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat.ariaLabel}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-2.5 min-h-[54px] min-w-[54px] px-4 sm:px-5 rounded-full bg-[#25D366] text-miro-ink font-semibold text-sm shadow-gallery border border-miro-ink/15 hover:scale-105 active:scale-95 transition-transform"
    >
      <MessageCircle className="w-6 h-6 shrink-0 fill-miro-ink/10" />
      <span className="hidden sm:inline tracking-wide">{t.whatsappFloat.label}</span>
    </a>
  );
};
