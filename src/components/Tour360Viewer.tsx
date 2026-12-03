import React from 'react';
import { Compass, ExternalLink } from 'lucide-react';
import { CLOUDPANO_TOUR_URL } from '../config/propertyMedia';
import { useLanguage } from '../i18n/LanguageContext';

export const Tour360Viewer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      {/* Header bar with CloudPano badge + external link */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-miro-red" />
          <Compass className="w-4 h-4 text-miro-ink" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-miro-ink">
            360° • {t.multimedia.tourCloudPanoLabel}
          </span>
        </div>

        <a
          href={CLOUDPANO_TOUR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-gallery-line bg-gallery-white text-xs font-medium text-miro-ink hover:border-miro-ink transition-colors"
        >
          <span>{t.multimedia.tourOpenExternal}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* CloudPano Embedded Tour */}
      <div className="relative rounded-2xl overflow-hidden border border-gallery-line bg-gallery-plinth shadow-gallery">
        <iframe
          title="The Gallery Condos CloudPano Virtual Tour 360"
          src={CLOUDPANO_TOUR_URL}
          className="w-full h-[400px] sm:h-[500px] lg:h-[580px] border-0"
          allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
};
