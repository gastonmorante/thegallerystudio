import React, { useEffect, useState } from 'react';
import { Film, Globe, PlayCircle } from 'lucide-react';
import { PROPERTY_VIDEOS } from '../config/propertyMedia';
import { useLanguage } from '../i18n/LanguageContext';

export const BilingualVideoPlayer: React.FC = () => {
  const { language, t } = useLanguage();
  const [forceSpanishFallback, setForceSpanishFallback] = useState(false);

  useEffect(() => {
    setForceSpanishFallback(false);
  }, [language]);

  const activeConfig = PROPERTY_VIDEOS[language];
  const spanishConfig = PROPERTY_VIDEOS.es;
  const shouldPlaySpanishFallback = !activeConfig.available && forceSpanishFallback && spanishConfig.available;
  const videoToRender = shouldPlaySpanishFallback ? spanishConfig : activeConfig;

  return (
    <div className="space-y-4">
      {/* Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              videoToRender.available ? 'bg-miro-blue' : 'bg-miro-yellow'
            }`}
          />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-miro-ink">
            {videoToRender.label[language]}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gallery-plinth border border-gallery-line text-[11px] font-medium text-miro-charcoal">
          <Globe className="w-3.5 h-3.5 text-miro-blue" />
          <span>{t.multimedia.videoLanguageBadge}</span>
        </span>
      </div>

      {/* Player Frame */}
      {videoToRender.available ? (
        <div className="relative rounded-2xl overflow-hidden border border-gallery-line bg-miro-ink shadow-gallery aspect-video">
          <video
            key={videoToRender.src}
            src={videoToRender.src}
            poster={videoToRender.poster}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          >
            <source src={videoToRender.src} type="video/mp4" />
          </video>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-gallery-line bg-miro-ink shadow-gallery aspect-video flex items-center justify-center">
          <img
            src={activeConfig.poster}
            alt={activeConfig.label[language]}
            className="absolute inset-0 w-full h-full object-cover opacity-35"
            loading="lazy"
            decoding="async"
          />
          <div className="relative z-10 max-w-lg mx-4 p-6 sm:p-8 rounded-2xl bg-gallery-ivory/95 backdrop-blur-md border border-gallery-line text-center shadow-plaque">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-miro-yellow/25 text-miro-ink mb-3">
              <Film className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl text-miro-ink">{t.multimedia.videoPendingTitle}</h4>
            <p className="mt-2 text-xs sm:text-sm text-miro-charcoal leading-relaxed">
              {t.multimedia.videoPendingBody}
            </p>
            <p className="mt-3 text-[11px] font-mono text-miro-muted bg-gallery-plinth px-3 py-1.5 rounded-lg inline-block">
              {t.multimedia.videoReadyPathLabel} {activeConfig.src}
            </p>

            {spanishConfig.available && (
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => setForceSpanishFallback(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-miro-ink text-gallery-white text-xs font-semibold tracking-wider uppercase hover:bg-miro-blue transition-colors"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>{t.multimedia.videoPlaySpanishFallback}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <p className="text-xs sm:text-sm text-miro-charcoal px-1">
        {videoToRender.description[language]}
      </p>
    </div>
  );
};
