import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { HERO_IMAGE } from '../config/propertyMedia';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroConstellation } from './MiroArt';

interface HeroProps {
  onExploreTour: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreTour }) => {
  const { language, t } = useLanguage();

  const statsList = [
    t.hero.stats.surface,
    t.hero.stats.bed,
    t.hero.stats.pools,
    t.hero.stats.beach,
  ];

  return (
    <section
      id="top"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-gallery-ivory overflow-hidden"
    >
      {/* Subtle Miró line-art flourish in generous negative space */}
      <MiroConstellation
        variant="hero"
        className="w-64 h-44 sm:w-80 sm:h-52 absolute -top-4 right-4 lg:right-12 opacity-65 hidden md:block"
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative z-10"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gallery-white border border-gallery-line mb-6">
              <span className="w-2 h-2 rounded-full bg-miro-red" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-miro-charcoal">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1
              className="font-serif text-miro-ink leading-[1.02] tracking-tight"
              style={{ fontSize: 'clamp(2.55rem, 5.4vw, 4.75rem)' }}
            >
              {t.hero.titleLine1}
              <br />
              {t.hero.titleLine2}
              <span className="italic text-miro-blue">{t.hero.titleItalic}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-miro-charcoal leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>

            {/* Primary Dual CTAs (Touch >= 48px) */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 rounded-full bg-miro-ink text-gallery-white text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase hover:bg-miro-red transition-colors"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onExploreTour}
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 rounded-full border border-miro-ink bg-gallery-white text-miro-ink text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase hover:bg-gallery-plinth transition-colors"
              >
                <Compass className="w-4 h-4 text-miro-blue" />
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>

            {/* Key Architectural Metrics */}
            <dl className="mt-10 pt-8 border-t border-gallery-line grid grid-cols-2 sm:grid-cols-4 gap-5">
              {statsList.map((stat, idx) => (
                <div key={stat.label}>
                  <dt className="flex items-center gap-1.5 text-xl sm:text-2xl font-serif text-miro-ink">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        idx === 0
                          ? 'bg-miro-red'
                          : idx === 1
                          ? 'bg-miro-blue'
                          : idx === 2
                          ? 'bg-miro-yellow'
                          : 'bg-miro-ink'
                      }`}
                    />
                    <span>{stat.value}</span>
                  </dt>
                  <dd className="mt-1 text-xs text-miro-muted leading-snug">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Museum-Framed Hero Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 relative z-10"
          >
            <div className="relative p-3 sm:p-4 rounded-[28px] bg-gallery-white border border-gallery-line shadow-gallery">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] sm:aspect-[16/11] bg-gallery-plinth">
                {HERO_IMAGE && (
                  <img
                    src={HERO_IMAGE.src1600}
                    srcSet={`${HERO_IMAGE.src800} 800w, ${HERO_IMAGE.src1600} 1600w`}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    alt={HERO_IMAGE.caption[language]}
                    {...({ fetchpriority: 'high' } as React.ImgHTMLAttributes<HTMLImageElement>)}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Museum Wall Plaque */}
              <div className="mt-3.5 px-2 sm:px-3 py-1.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-miro-muted">
                    {t.hero.plaqueLabel}
                  </p>
                  <p className="font-serif text-xl text-miro-ink leading-tight mt-0.5">
                    {t.hero.plaqueTitle}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-miro-red" />
                    <span className="w-2 h-2 rounded-full bg-miro-blue" />
                    <span className="w-2 h-2 rounded-full bg-miro-yellow" />
                  </div>
                  <p className="text-[11px] font-medium text-miro-charcoal">{t.hero.plaqueMeta}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
