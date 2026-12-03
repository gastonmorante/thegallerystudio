import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroConstellation, MiroSectionDivider } from './MiroArt';

interface HeroProps {
  onExploreTour: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreTour }) => {
  const { t } = useLanguage();

  const statsList = [
    t.hero.stats.surface,
    t.hero.stats.bed,
    t.hero.stats.pools,
    t.hero.stats.beach,
  ];

  return (
    <section
      id="top"
      className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-gallery-ivory overflow-hidden"
    >
      {/* Subtle Miró line-art constellation in generous negative space */}
      <MiroConstellation
        variant="hero"
        className="w-64 h-44 sm:w-80 sm:h-52 lg:w-96 lg:h-64 absolute top-6 right-4 lg:right-14 opacity-70 hidden md:block"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-gallery-white border border-gallery-line mb-7">
            <span className="w-2 h-2 rounded-full bg-miro-red" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-miro-charcoal">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1
            className="font-serif text-miro-ink leading-[1.01] tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 5.15rem)' }}
          >
            {t.hero.titleLine1}
            <br />
            {t.hero.titleLine2}
            <span className="italic text-miro-blue">{t.hero.titleItalic}</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-miro-charcoal leading-relaxed max-w-2xl">
            {t.hero.subtitle}
          </p>

          <MiroSectionDivider accent="red" className="mt-7" />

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
        </motion.div>

        {/* Key Architectural Metrics */}
        <dl className="mt-12 sm:mt-14 pt-8 border-t border-gallery-line grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-5xl">
          {statsList.map((stat, idx) => (
            <div key={stat.label}>
              <dt className="flex items-center gap-2 text-2xl sm:text-3xl font-serif text-miro-ink">
                <span
                  className={`w-2 h-2 rounded-full ${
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
              <dd className="mt-1 text-xs sm:text-sm text-miro-muted leading-snug">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
