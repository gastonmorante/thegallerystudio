import React from 'react';
import { motion } from 'framer-motion';
import {
  Baby,
  Car,
  Clapperboard,
  Dumbbell,
  Gamepad2,
  Laptop,
  ShieldCheck,
  Sparkles,
  Waves,
} from 'lucide-react';
import { DIPTYCH_AMENITIES } from '../config/propertyMedia';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroSectionDivider } from './MiroArt';

const AMENITY_ICONS = [
  Waves,
  Dumbbell,
  Car,
  Clapperboard,
  Gamepad2,
  Laptop,
  Baby,
  Sparkles,
  ShieldCheck,
];

const ACCENT_BORDER: Record<'red' | 'blue' | 'yellow' | 'ink', string> = {
  red: 'bg-miro-red',
  blue: 'bg-miro-blue',
  yellow: 'bg-miro-yellow',
  ink: 'bg-miro-ink',
};

export const AmenitiesSection: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="amenidades" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-gallery-white border-t border-gallery-line">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-miro-red" />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-miro-muted">
              {t.amenities.eyebrow}
            </span>
          </div>
          <h2
            className="font-serif text-miro-ink leading-[1.06] tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)' }}
          >
            {t.amenities.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-miro-charcoal leading-relaxed">
            {t.amenities.subtitle}
          </p>
          <MiroSectionDivider accent="red" className="mt-6" />
        </div>

        {/* Curated Architectural Diptych */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-12">
          <figure className="md:col-span-7 group overflow-hidden rounded-2xl border border-gallery-line bg-gallery-ivory shadow-plaque">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={DIPTYCH_AMENITIES.rooftop.src1600}
                srcSet={`${DIPTYCH_AMENITIES.rooftop.src800} 800w, ${DIPTYCH_AMENITIES.rooftop.src1600} 1600w`}
                sizes="(max-width: 768px) 100vw, 60vw"
                alt={DIPTYCH_AMENITIES.rooftop.caption[language]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="px-5 py-3.5 text-xs sm:text-sm font-medium text-miro-charcoal border-t border-gallery-line flex items-center justify-between gap-3">
              <span>{t.amenities.diptychCaption1}</span>
              <span className="w-2 h-2 rounded-full bg-miro-blue shrink-0" />
            </figcaption>
          </figure>

          <figure className="md:col-span-5 group overflow-hidden rounded-2xl border border-gallery-line bg-gallery-ivory shadow-plaque">
            <div className="aspect-[16/10] md:aspect-auto md:h-[calc(100%-49px)] overflow-hidden">
              <img
                src={DIPTYCH_AMENITIES.miroLobby.src1600}
                srcSet={`${DIPTYCH_AMENITIES.miroLobby.src800} 800w, ${DIPTYCH_AMENITIES.miroLobby.src1600} 1600w`}
                sizes="(max-width: 768px) 100vw, 40vw"
                alt={DIPTYCH_AMENITIES.miroLobby.caption[language]}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="px-5 py-3.5 text-xs sm:text-sm font-medium text-miro-charcoal border-t border-gallery-line flex items-center justify-between gap-3">
              <span>{t.amenities.diptychCaption2}</span>
              <span className="w-2 h-2 rounded-full bg-miro-red shrink-0" />
            </figcaption>
          </figure>
        </div>

        {/* 9 Luxury Resort Amenities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.amenities.items.map((item, idx) => {
            const Icon = AMENITY_ICONS[idx % AMENITY_ICONS.length];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="p-6 rounded-2xl bg-gallery-ivory border border-gallery-line hover:border-miro-ink/45 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gallery-white border border-gallery-line text-miro-ink">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </span>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-miro-yellow/25 text-[10px] font-semibold uppercase tracking-wider text-miro-ink">
                          {item.badge}
                        </span>
                      )}
                      <span className={`w-2 h-2 rounded-full ${ACCENT_BORDER[item.accent]}`} />
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-miro-ink leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm text-miro-charcoal leading-relaxed">{item.subtitle}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
