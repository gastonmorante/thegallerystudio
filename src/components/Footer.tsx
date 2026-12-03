import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroLogoMark } from './MiroArt';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-miro-ink text-gallery-ivory pt-12 pb-24 lg:pb-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:pr-40 lg:pr-44">
          <div className="flex items-center gap-3.5">
            <div className="p-1.5 rounded-xl bg-gallery-ivory">
              <MiroLogoMark className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gallery-white">
                {t.nav.brandPrimary} • {t.nav.brandSecondary}
              </p>
              <p className="text-xs text-gallery-line/80 mt-1">{t.footer.tagline}</p>
            </div>
          </div>

          <div className="text-xs text-gallery-line/75 space-y-1 md:text-right">
            <p>{t.footer.addressShort}</p>
            <p>
              © {year} The Gallery Condos Studio • {t.footer.rights}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 text-center text-xs text-gallery-line/70">
          {t.footer.madeByPrefix}{' '}
          <span className="font-semibold text-gallery-white tracking-wide">
            {t.footer.madeByBrand}
          </span>
        </div>
      </div>
    </footer>
  );
};
