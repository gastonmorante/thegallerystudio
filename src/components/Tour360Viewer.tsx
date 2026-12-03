import React, { useEffect, useRef, useState } from 'react';
import { Viewer } from '@photo-sphere-viewer/core';
import '@photo-sphere-viewer/core/index.css';
import { Compass, ExternalLink, Maximize2, Minus, Plus } from 'lucide-react';
import { CLOUDPANO_TOUR_URL, TOUR_360_SCENES } from '../config/propertyMedia';
import { useLanguage } from '../i18n/LanguageContext';

export const Tour360Viewer: React.FC = () => {
  const { language, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const loadedPanoramaRef = useRef<string | null>(null);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [viewerMode, setViewerMode] = useState<'native' | 'cloudpano'>('native');

  const activeScene = TOUR_360_SCENES[activeSceneIndex] || TOUR_360_SCENES[0];

  useEffect(() => {
    if (viewerMode !== 'native' || !containerRef.current || !activeScene) return;

    let disposed = false;
    let viewer: Viewer | null = null;
    const containerEl = containerRef.current;
    const initialScene = activeScene;

    // Defer Viewer instantiation by one tick so React 18 StrictMode's
    // immediate mount/unmount cycle cancels cleanly without aborting WebGL/panorama fetch.
    const initTimer = window.setTimeout(() => {
      if (disposed) return;

      loadedPanoramaRef.current = initialScene.panorama;
      viewer = new Viewer({
        container: containerEl,
        panorama: initialScene.panorama,
        defaultYaw: initialScene.defaultYaw,
        defaultPitch: initialScene.defaultPitch,
        defaultZoomLvl: 45,
        minFov: 35,
        maxFov: 95,
        mousewheelCtrlKey: true,
        touchmoveTwoFingers: false,
        navbar: false,
      });

      viewerRef.current = viewer;
    }, 0);

    return () => {
      disposed = true;
      window.clearTimeout(initTimer);
      viewerRef.current = null;
      loadedPanoramaRef.current = null;
      if (viewer) {
        viewer.destroy();
      }
    };
  }, [viewerMode]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (
      viewerMode !== 'native' ||
      !viewer ||
      !activeScene ||
      loadedPanoramaRef.current === activeScene.panorama
    ) {
      return;
    }

    loadedPanoramaRef.current = activeScene.panorama;
    viewer
      .setPanorama(activeScene.panorama, {
        position: {
          yaw: activeScene.defaultYaw,
          pitch: activeScene.defaultPitch,
        },
        transition: true,
      })
      .catch(() => {
        // Ignore cancelled transitions on rapid scene switches
      });
  }, [activeScene, viewerMode]);

  const handleZoom = (delta: number) => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const current = viewer.getZoomLevel();
    viewer.zoom(Math.max(0, Math.min(100, current + delta)));
  };

  const handleFullscreen = () => {
    const viewer = viewerRef.current;
    if (viewer) {
      viewer.toggleFullscreen();
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switcher Bar: Native 360° vs CloudPano Hosted Tour */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-gallery-plinth border border-gallery-line">
          <button
            type="button"
            onClick={() => setViewerMode('native')}
            className={`min-h-[40px] px-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
              viewerMode === 'native'
                ? 'bg-miro-ink text-gallery-white'
                : 'text-miro-charcoal hover:text-miro-ink'
            }`}
          >
            {t.multimedia.tourNativeLabel}
          </button>
          <button
            type="button"
            onClick={() => setViewerMode('cloudpano')}
            className={`min-h-[40px] px-4 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
              viewerMode === 'cloudpano'
                ? 'bg-miro-ink text-gallery-white'
                : 'text-miro-charcoal hover:text-miro-ink'
            }`}
          >
            {t.multimedia.tourCloudPanoLabel}
          </button>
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

      {/* Interactive 360 Viewport */}
      {viewerMode === 'native' ? (
        <div className="relative rounded-2xl overflow-hidden border border-gallery-line bg-miro-ink shadow-gallery">
          <div
            ref={containerRef}
            className="w-full h-[360px] sm:h-[460px] lg:h-[540px]"
            aria-label={activeScene?.label[language]}
          />

          {/* Active Scene Badge (bottom-left on mobile to avoid top-right zoom controls) */}
          {activeScene && (
            <div className="pointer-events-none absolute bottom-3 left-3 sm:bottom-auto sm:top-3.5 sm:left-3.5 z-10 max-w-[calc(100%-24px)] sm:max-w-xs px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-miro-ink/75 backdrop-blur-md text-gallery-white border border-white/15">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-miro-yellow">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>360°</span>
              </div>
              <p className="text-xs sm:text-sm font-medium mt-0.5 truncate">{activeScene.label[language]}</p>
            </div>
          )}

          {/* Top-right Touch-friendly Controls */}
          <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleZoom(-20)}
              aria-label={t.multimedia.zoomOut}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-miro-ink/75 backdrop-blur-md text-gallery-white border border-white/20 hover:bg-miro-ink transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(20)}
              aria-label={t.multimedia.zoomIn}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-miro-ink/75 backdrop-blur-md text-gallery-white border border-white/20 hover:bg-miro-ink transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              aria-label={t.multimedia.fullscreen}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-miro-ink/75 backdrop-blur-md text-gallery-white border border-white/20 hover:bg-miro-ink transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-gallery-line bg-gallery-plinth shadow-gallery">
          <iframe
            title="The Gallery Condos CloudPano Virtual Tour 360"
            src={CLOUDPANO_TOUR_URL}
            className="w-full h-[380px] sm:h-[480px] lg:h-[540px] border-0"
            allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}

      {/* Scene Selector Strip */}
      {viewerMode === 'native' && TOUR_360_SCENES.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-miro-muted px-1">
            <span className="font-semibold uppercase tracking-wider text-miro-charcoal">
              {t.multimedia.scenesLabel}
            </span>
            <span>{t.multimedia.tourHint}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {TOUR_360_SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all min-h-[56px] ${
                    isActive
                      ? 'bg-gallery-white border-miro-ink shadow-plaque'
                      : 'bg-gallery-plinth/70 border-gallery-line hover:border-miro-ink/50'
                  }`}
                  aria-pressed={isActive}
                >
                  <img
                    src={scene.thumbnail}
                    alt={scene.label[language]}
                    className="w-14 h-10 rounded-lg object-cover shrink-0 border border-gallery-line"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-miro-ink truncate">
                      {scene.label[language]}
                    </p>
                    <p className="text-[11px] text-miro-muted truncate">{scene.subtitle[language]}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
