import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Film } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroSectionDivider } from './MiroArt';
import { Tour360Viewer } from './Tour360Viewer';
import { BilingualVideoPlayer } from './BilingualVideoPlayer';

export type MultimediaTab = 'tour' | 'video';

interface MultimediaSectionProps {
  activeTab: MultimediaTab;
  onTabChange: (tab: MultimediaTab) => void;
}

export const MultimediaSection: React.FC<MultimediaSectionProps> = ({
  activeTab,
  onTabChange,
}) => {
  const { t } = useLanguage();

  return (
    <section id="multimedia" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-gallery-ivory border-t border-gallery-line">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-miro-red" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-miro-muted">
                {t.multimedia.eyebrow}
              </span>
            </div>
            <h2
              className="font-serif text-miro-ink leading-[1.06] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)' }}
            >
              {t.multimedia.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-miro-charcoal leading-relaxed">
              {t.multimedia.subtitle}
            </p>
            <MiroSectionDivider accent="red" className="mt-6" />
          </div>

          {/* Interactive Tab Switcher: Tour 360° vs Bilingual Video */}
          <div
            className="inline-flex self-start lg:self-end p-1 rounded-full bg-gallery-white border border-gallery-line shadow-sm"
            role="tablist"
            aria-label={t.multimedia.eyebrow}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tour'}
              onClick={() => onTabChange('tour')}
              className={`relative inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                activeTab === 'tour' ? 'text-gallery-white' : 'text-miro-charcoal hover:text-miro-ink'
              }`}
            >
              {activeTab === 'tour' && (
                <motion.span
                  layoutId="multimedia-tab-pill"
                  className="absolute inset-0 rounded-full bg-miro-ink"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <Compass className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{t.multimedia.tabTour}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'video'}
              onClick={() => onTabChange('video')}
              className={`relative inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                activeTab === 'video' ? 'text-gallery-white' : 'text-miro-charcoal hover:text-miro-ink'
              }`}
            >
              {activeTab === 'video' && (
                <motion.span
                  layoutId="multimedia-tab-pill"
                  className="absolute inset-0 rounded-full bg-miro-ink"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <Film className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{t.multimedia.tabVideo}</span>
            </button>
          </div>
        </div>

        {/* Active Panel */}
        <div className="p-4 sm:p-6 lg:p-8 rounded-3xl bg-gallery-white border border-gallery-line shadow-plaque">
          {activeTab === 'tour' ? <Tour360Viewer /> : <BilingualVideoPlayer />}
        </div>
      </div>
    </section>
  );
};
