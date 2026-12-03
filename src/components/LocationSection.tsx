import React, { useState } from 'react';
import { ExternalLink, MapPin, Navigation, RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroSectionDivider } from './MiroArt';

const CONDO_QUERY = 'The Gallery Condos Playa del Carmen Av Constituyentes 15 Avenida Norte';
const CONDO_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=The+Gallery+Condos+Playa+del+Carmen+Av+Constituyentes';

const ACCENT_RING: Record<'red' | 'blue' | 'yellow', string> = {
  red: 'bg-miro-red',
  blue: 'bg-miro-blue',
  yellow: 'bg-miro-yellow',
};

export const LocationSection: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedPoiId, setSelectedPoiId] = useState<string | null>(null);

  const selectedPoi = t.location.pois.find((poi) => poi.id === selectedPoiId) || null;
  const activeQuery = selectedPoi ? selectedPoi.mapQuery : CONDO_QUERY;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeQuery
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed&hl=${language}`;

  const activeDirectionsUrl = selectedPoi
    ? `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
        CONDO_QUERY
      )}&destination=${encodeURIComponent(selectedPoi.mapQuery)}&travelmode=walking`
    : CONDO_DIRECTIONS_URL;

  return (
    <section id="ubicacion" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-gallery-ivory border-t border-gallery-line">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-miro-yellow" />
            <span className="text-xs font-semibold tracking-[0.18em] uppercase text-miro-muted">
              {t.location.eyebrow}
            </span>
          </div>
          <h2
            className="font-serif text-miro-ink leading-[1.06] tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)' }}
          >
            {t.location.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-miro-charcoal leading-relaxed">
            {t.location.subtitle}
          </p>
          <MiroSectionDivider accent="yellow" className="mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Google Map Frame */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[440px] rounded-2xl overflow-hidden border border-gallery-line bg-gallery-plinth shadow-plaque">
              <iframe
                key={`${activeQuery}-${language}`}
                title="The Gallery Condos Playa del Carmen Google Map"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] sm:min-h-[440px] border-0"
                allowFullScreen
              />
            </div>

            {/* Address Plaque + Directions Bar */}
            <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gallery-white border border-gallery-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-miro-red shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-miro-muted">
                    {selectedPoi ? t.location.selectedPinLabel : t.location.addressLabel}
                  </p>
                  <p className="text-sm font-medium text-miro-ink mt-0.5">
                    {selectedPoi ? `${selectedPoi.name} (${selectedPoi.distance})` : t.location.addressValue}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {selectedPoi && (
                  <button
                    type="button"
                    onClick={() => setSelectedPoiId(null)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-full border border-gallery-line bg-gallery-white text-xs font-medium text-miro-ink hover:border-miro-ink transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t.location.resetToCondo}</span>
                  </button>
                )}
                <a
                  href={activeDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-miro-ink text-gallery-white text-xs font-medium tracking-wider uppercase hover:bg-miro-blue transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{t.location.openDirections}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                </a>
              </div>
            </div>
          </div>

          {/* 4 Interactive POI Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {t.location.pois.map((poi) => {
              const isActive = selectedPoiId === poi.id;
              return (
                <button
                  key={poi.id}
                  type="button"
                  onClick={() => setSelectedPoiId(isActive ? null : poi.id)}
                  className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all min-h-[44px] ${
                    isActive
                      ? 'bg-gallery-plinth border-miro-ink shadow-plaque'
                      : 'bg-gallery-white border-gallery-line hover:border-miro-ink/50'
                  }`}
                  aria-pressed={isActive}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${ACCENT_RING[poi.accent]}`} />
                      <h3 className="font-serif text-xl sm:text-2xl text-miro-ink leading-tight">
                        {poi.name}
                      </h3>
                    </div>
                    <span className="shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-gallery-white border border-gallery-line text-[11px] font-semibold tracking-wide text-miro-ink">
                      {poi.distance}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm text-miro-charcoal leading-relaxed">
                    {poi.detail}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-miro-blue">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t.location.viewOnMap}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
