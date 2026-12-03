import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroLogoMark } from './MiroArt';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#galeria', label: t.nav.gallery },
    { href: '#video', label: t.nav.video },
    { href: '#tour-360', label: t.nav.tour360 },
    { href: '#studio', label: t.nav.studio },
    { href: '#amenidades', label: t.nav.amenities },
    { href: '#ubicacion', label: t.nav.location },
    { href: '#contacto', label: t.nav.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-gallery-ivory/90 backdrop-blur-md border-b border-gallery-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          {/* Brand Identity */}
          <a
            href="#top"
            className="flex items-center gap-2.5 sm:gap-3 min-h-[44px] py-1 group shrink-0"
            onClick={handleLinkClick}
          >
            <MiroLogoMark className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300 group-hover:rotate-6 shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-miro-ink uppercase">
                {t.nav.brandPrimary}
              </span>
              <span className="text-[10px] sm:text-[11px] tracking-[0.14em] text-miro-muted uppercase mt-0.5">
                • {t.nav.brandSecondary}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium tracking-[0.12em] uppercase text-miro-charcoal hover:text-miro-ink transition-colors py-2 relative after:content-[''] after:absolute after:bottom-1 after:left-0 after:w-0 after:h-px after:bg-miro-red hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Language Switcher + CTA + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* [ES | EN] Switcher */}
            <div
              className="inline-flex items-center rounded-full border border-gallery-line bg-gallery-white p-0.5 shadow-sm"
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`min-h-[38px] min-w-[40px] px-2.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  language === 'es'
                    ? 'bg-miro-ink text-gallery-white'
                    : 'text-miro-charcoal hover:text-miro-ink'
                }`}
                aria-pressed={language === 'es'}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`min-h-[38px] min-w-[40px] px-2.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                  language === 'en'
                    ? 'bg-miro-ink text-gallery-white'
                    : 'text-miro-charcoal hover:text-miro-ink'
                }`}
                aria-pressed={language === 'en'}
              >
                EN
              </button>
            </div>

            {/* Desktop Contact CTA */}
            <a
              href="#contacto"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-miro-ink text-gallery-white text-xs font-medium tracking-[0.12em] uppercase hover:bg-miro-blue transition-colors"
            >
              {t.nav.cta}
            </a>

            {/* Mobile Drawer Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-gallery-line bg-gallery-white text-miro-ink hover:border-miro-ink transition-colors"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gallery-line bg-gallery-ivory px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="min-h-[44px] flex items-center justify-between px-3 rounded-xl text-sm font-medium text-miro-ink hover:bg-gallery-plinth transition-colors"
              >
                <span>{item.label}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-miro-red/70" />
              </a>
            ))}
            <a
              href="#contacto"
              onClick={handleLinkClick}
              className="mt-2 min-h-[48px] flex items-center justify-center rounded-full bg-miro-ink text-gallery-white text-xs font-semibold tracking-[0.14em] uppercase"
            >
              {t.nav.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
