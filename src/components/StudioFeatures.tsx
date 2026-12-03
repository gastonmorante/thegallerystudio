import React from 'react';
import { motion } from 'framer-motion';
import {
  Armchair,
  BedDouble,
  CookingPot,
  Sun,
  Wind,
  Maximize2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroConstellation, MiroSectionDivider } from './MiroArt';

const FEATURE_ICONS = [Armchair, BedDouble, CookingPot, Sun, Wind, Maximize2];

const ACCENT_DOT: Record<'red' | 'blue' | 'yellow', string> = {
  red: 'bg-miro-red',
  blue: 'bg-miro-blue',
  yellow: 'bg-miro-yellow',
};

export const StudioFeatures: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="studio" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-gallery-white border-y border-gallery-line">
      <div className="max-w-7xl mx-auto">
        {/* Header with subtle Miró constellation in negative space */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-miro-blue" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-miro-muted">
                {t.studio.eyebrow}
              </span>
            </div>
            <h2
              className="font-serif text-miro-ink leading-[1.06] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)' }}
            >
              {t.studio.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-miro-charcoal max-w-2xl leading-relaxed">
              {t.studio.subtitle}
            </p>
            <MiroSectionDivider accent="blue" className="mt-6" />
          </div>

          <div className="lg:col-span-4 flex lg:flex-col items-start lg:items-end justify-between gap-4">
            <MiroConstellation variant="studio" className="w-44 h-28 hidden sm:block" />
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gallery-line bg-gallery-ivory text-xs font-semibold tracking-wider uppercase text-miro-ink">
              <span className="w-2 h-2 rounded-full bg-miro-yellow" />
              {t.studio.badge}
            </span>
          </div>
        </div>

        {/* Architectural Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {t.studio.features.map((feature, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-gallery-ivory border border-gallery-line hover:border-miro-ink/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gallery-white border border-gallery-line text-miro-ink group-hover:bg-miro-ink group-hover:text-gallery-white transition-colors">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </span>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${ACCENT_DOT[feature.accent]}`} />
                      <span className="text-xs font-mono tracking-widest text-miro-muted">
                        {feature.index}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-miro-ink leading-snug mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-miro-charcoal leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Delicate museum line on hover */}
                <div className="mt-6 pt-4 border-t border-gallery-line/80 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-miro-muted">
                  <span>34.5 m² Studio</span>
                  <span className="text-miro-ink font-medium">The Gallery</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
