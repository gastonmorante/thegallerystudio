import React, { useState } from 'react';
import { Mail, MessageCircle, Phone, Send, UserCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroConstellation, MiroSectionDivider } from './MiroArt';

const WHATSAPP_NUMBER = '529841113032';
const EMAIL_ADDRESS = 'luismosqueira@hotmail.com';

export const ContactSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [interest, setInterest] = useState<'visit' | 'investment' | 'vacation' | 'info'>('visit');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const buildComposedText = () => {
    const interestLabel = t.contact.interestOptions[interest];
    if (language === 'es') {
      return [
        `Hola Luis Mosqueira,`,
        `Soy ${name.trim() || 'un cliente interesado'}.`,
        contactInfo.trim() ? `Contacto: ${contactInfo.trim()}` : null,
        `Motivo: ${interestLabel}`,
        `Propiedad: Studio 34.5 m² en The Gallery Condos, Playa del Carmen.`,
        message.trim() ? `Mensaje: ${message.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Hi Luis Mosqueira,`,
      `My name is ${name.trim() || 'an interested buyer'}.`,
      contactInfo.trim() ? `Contact: ${contactInfo.trim()}` : null,
      `Interest: ${interestLabel}`,
      `Property: 34.5 m² Studio at The Gallery Condos, Playa del Carmen.`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() && !message.trim()) {
      setError(t.contact.validationError);
      return;
    }
    setError('');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildComposedText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSendEmail = () => {
    if (!name.trim() && !message.trim()) {
      setError(t.contact.validationError);
      return;
    }
    setError('');
    const subject =
      language === 'es'
        ? 'Consulta Studio 34.5 m² — The Gallery Condos Playa del Carmen'
        : 'Inquiry 34.5 m² Studio — The Gallery Condos Playa del Carmen';
    const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildComposedText())}`;
    window.location.href = mailtoUrl;
  };

  const directWhatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.whatsappFloat.prefillMessage
  )}`;

  return (
    <section id="contacto" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-gallery-ivory border-t border-gallery-line">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Advisor Card & Direct Contact */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-miro-red" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-miro-muted">
                {t.contact.eyebrow}
              </span>
            </div>
            <h2
              className="font-serif text-miro-ink leading-[1.06] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              {t.contact.title}
            </h2>
            <p className="mt-4 text-base text-miro-charcoal leading-relaxed">
              {t.contact.subtitle}
            </p>
            <MiroSectionDivider accent="red" className="mt-6 mb-8" />

            {/* Direct Advisor Plaque */}
            <div className="relative p-6 sm:p-7 rounded-2xl bg-gallery-white border border-gallery-line shadow-plaque overflow-hidden">
              <MiroConstellation
                variant="contact"
                className="w-36 h-28 absolute -right-4 -top-4 opacity-50"
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-miro-muted mb-2">
                  <UserCheck className="w-4 h-4 text-miro-blue" />
                  <span>{t.contact.advisorRole}</span>
                </div>
                <h3 className="font-serif text-3xl text-miro-ink">{t.contact.advisorName}</h3>

                <div className="mt-6 space-y-3">
                  <a
                    href={t.contact.phoneHref}
                    className="flex items-center gap-3 min-h-[48px] px-4 rounded-xl bg-gallery-ivory border border-gallery-line hover:border-miro-ink transition-colors"
                  >
                    <Phone className="w-4 h-4 text-miro-blue shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-miro-muted">
                        {t.contact.callAction}
                      </span>
                      <span className="text-sm font-semibold text-miro-ink">
                        {t.contact.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="flex items-center gap-3 min-h-[48px] px-4 rounded-xl bg-gallery-ivory border border-gallery-line hover:border-miro-ink transition-colors"
                  >
                    <Mail className="w-4 h-4 text-miro-red shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[10px] uppercase tracking-widest text-miro-muted">
                        {t.contact.emailAction}
                      </span>
                      <span className="text-sm font-semibold text-miro-ink break-all">
                        {t.contact.emailAddress}
                      </span>
                    </div>
                  </a>

                  <a
                    href={directWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 min-h-[48px] px-5 rounded-full bg-[#25D366] text-miro-ink font-semibold text-sm hover:brightness-95 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.contact.whatsappAction}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSendWhatsApp}
              className="p-6 sm:p-9 rounded-2xl bg-gallery-white border border-gallery-line shadow-gallery"
              noValidate
            >
              <h3 className="font-serif text-2xl sm:text-3xl text-miro-ink">
                {t.contact.formTitle}
              </h3>
              <p className="mt-1.5 text-sm text-miro-charcoal">{t.contact.formSubtitle}</p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-miro-charcoal mb-1.5"
                  >
                    {t.contact.fieldName}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.contact.fieldNamePlaceholder}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-gallery-ivory border border-gallery-line text-sm text-miro-ink placeholder:text-miro-muted focus:border-miro-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-xs font-semibold uppercase tracking-wider text-miro-charcoal mb-1.5"
                  >
                    {t.contact.fieldContact}
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder={t.contact.fieldContactPlaceholder}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-gallery-ivory border border-gallery-line text-sm text-miro-ink placeholder:text-miro-muted focus:border-miro-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="inquiry-interest"
                  className="block text-xs font-semibold uppercase tracking-wider text-miro-charcoal mb-1.5"
                >
                  {t.contact.fieldInterest}
                </label>
                <select
                  id="inquiry-interest"
                  value={interest}
                  onChange={(e) =>
                    setInterest(e.target.value as 'visit' | 'investment' | 'vacation' | 'info')
                  }
                  className="w-full min-h-[46px] px-4 rounded-xl bg-gallery-ivory border border-gallery-line text-sm text-miro-ink focus:border-miro-ink focus:outline-none"
                >
                  <option value="visit">{t.contact.interestOptions.visit}</option>
                  <option value="investment">{t.contact.interestOptions.investment}</option>
                  <option value="vacation">{t.contact.interestOptions.vacation}</option>
                  <option value="info">{t.contact.interestOptions.info}</option>
                </select>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-miro-charcoal mb-1.5"
                >
                  {t.contact.fieldMessage}
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.fieldMessagePlaceholder}
                  className="w-full p-4 rounded-xl bg-gallery-ivory border border-gallery-line text-sm text-miro-ink placeholder:text-miro-muted focus:border-miro-ink focus:outline-none resize-y"
                />
              </div>

              {error && (
                <p className="mt-3 text-xs font-medium text-miro-red" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-miro-ink text-gallery-white text-xs font-semibold tracking-[0.12em] uppercase hover:bg-miro-blue transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.submitWhatsapp}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border border-miro-ink bg-gallery-white text-miro-ink text-xs font-semibold tracking-[0.12em] uppercase hover:bg-gallery-plinth transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.contact.submitEmail}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
