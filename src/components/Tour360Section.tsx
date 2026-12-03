import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroSectionDivider } from './MiroArt';
import { Tour360Viewer } from './Tour360Viewer';

export const Tour360Section: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="tour-360"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-gallery-white border-t border-gallery-line"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-miro-red" />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-miro-muted">
              {t.tourSection.eyebrow}
            </span>
          </div>
          <h2
            className="font-serif text-miro-ink leading-[1.06] tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)' }}
          >
            {t.tourSection.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-miro-charcoal leading-relaxed">
            {t.tourSection.subtitle}
          </p>
          <MiroSectionDivider accent="red" className="mt-6" />
        </div>

        <div className="p-4 sm:p-6 lg:p-8 rounded-3xl bg-gallery-ivory border border-gallery-line shadow-plaque">
          <Tour360Viewer />
        </div>
      </div>
    </section>
  );
};
