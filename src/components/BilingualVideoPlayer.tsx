import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ExternalLink,
  Film,
  Globe,
  Loader2,
  Maximize2,
  Play,
  PlayCircle,
  RotateCcw,
  Volume2,
  X,
} from 'lucide-react';
import { PROPERTY_VIDEOS } from '../config/propertyMedia';
import { useLanguage } from '../i18n/LanguageContext';

type FullscreenVideoElement = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

export const BilingualVideoPlayer: React.FC = () => {
  const { language, t } = useLanguage();
  const [forceSpanishFallback, setForceSpanishFallback] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [hasError, setHasError] = useState(false);

  const modalContainerRef = useRef<HTMLDivElement | null>(null);
  const modalVideoRef = useRef<FullscreenVideoElement | null>(null);

  useEffect(() => {
    setForceSpanishFallback(false);
  }, [language]);

  const activeConfig = PROPERTY_VIDEOS[language];
  const spanishConfig = PROPERTY_VIDEOS.es;
  const shouldPlaySpanishFallback =
    !activeConfig.available && forceSpanishFallback && spanishConfig.available;
  const videoToRender = shouldPlaySpanishFallback ? spanishConfig : activeConfig;

  const closeModal = useCallback(() => {
    const videoEl = modalVideoRef.current;
    if (videoEl) {
      videoEl.pause();
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {
        // Ignore fullscreen exit errors
      });
    }
    setModalOpen(false);
    setAutoplayBlocked(false);
    setIsBuffering(false);
    setHasError(false);
  }, []);

  // Lock body scroll & close on Escape while modal is open
  useEffect(() => {
    if (!modalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalOpen, closeModal]);

  // Start playback with audio immediately when the React modal opens
  useEffect(() => {
    if (!modalOpen) return;

    const videoEl = modalVideoRef.current;
    if (!videoEl) return;

    setAutoplayBlocked(false);
    setHasError(false);
    setIsBuffering(true);
    videoEl.defaultMuted = false;
    videoEl.muted = false;
    videoEl.volume = 1;

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setAutoplayBlocked(false);
          setIsBuffering(false);
        })
        .catch(() => {
          setAutoplayBlocked(true);
          setIsBuffering(false);
        });
    }
  }, [modalOpen, videoToRender.src]);

  const handleManualPlayWithAudio = () => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    setHasError(false);
    setAutoplayBlocked(false);
    videoEl.defaultMuted = false;
    videoEl.muted = false;
    videoEl.volume = 1;
    videoEl
      .play()
      .then(() => {
        setAutoplayBlocked(false);
        setIsBuffering(false);
      })
      .catch(() => {
        setAutoplayBlocked(true);
      });
  };

  const handleRetryLoad = () => {
    const videoEl = modalVideoRef.current;
    if (!videoEl) return;
    setHasError(false);
    setAutoplayBlocked(false);
    setIsBuffering(true);
    videoEl.defaultMuted = false;
    videoEl.muted = false;
    videoEl.volume = 1;
    videoEl.load();
    videoEl.play().catch(() => {
      setIsBuffering(false);
      setAutoplayBlocked(true);
    });
  };

  const handleNativeFullscreen = () => {
    const videoEl = modalVideoRef.current;
    const containerEl = modalContainerRef.current;

    if (videoEl && typeof videoEl.requestFullscreen === 'function') {
      videoEl.requestFullscreen().catch(() => {
        containerEl?.requestFullscreen?.().catch(() => {});
      });
    } else if (videoEl && typeof videoEl.webkitEnterFullscreen === 'function') {
      videoEl.webkitEnterFullscreen();
    } else if (containerEl && typeof containerEl.requestFullscreen === 'function') {
      containerEl.requestFullscreen().catch(() => {});
    }
  };

  const modalContent = (
    <AnimatePresence>
      {modalOpen && videoToRender.available && (
        <motion.div
          ref={modalContainerRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeModal}
          className="fixed inset-0 z-[60] bg-miro-ink/95 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={videoToRender.label[language]}
        >
          {/* Top Modal Controls */}
          <div
            className="flex items-center justify-between gap-3 text-gallery-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-miro-red shrink-0" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase truncate">
                {videoToRender.label[language]}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleNativeFullscreen}
                aria-label={t.multimedia.videoNativeFullscreen}
                className="min-w-[44px] min-h-[44px] inline-flex items-center gap-2 px-3.5 rounded-full bg-white/10 text-gallery-white text-xs font-medium hover:bg-white/20 transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline">{t.multimedia.videoNativeFullscreen}</span>
              </button>

              <button
                type="button"
                onClick={closeModal}
                aria-label={t.multimedia.videoModalClose}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-miro-red text-white hover:brightness-110 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Centered Fullscreen Video Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-6xl max-h-[82vh] aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
              <video
                ref={modalVideoRef}
                key={videoToRender.src}
                src={videoToRender.src}
                poster={videoToRender.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                onLoadStart={() => {
                  setIsBuffering(true);
                  setHasError(false);
                }}
                onWaiting={() => setIsBuffering(true)}
                onLoadedData={() => setIsBuffering(false)}
                onCanPlay={() => setIsBuffering(false)}
                onPlaying={() => {
                  setIsBuffering(false);
                  setAutoplayBlocked(false);
                  setHasError(false);
                }}
                onError={() => {
                  setIsBuffering(false);
                  setHasError(true);
                }}
                className="w-full h-full object-contain bg-black"
              />

              {isBuffering && !hasError && !autoplayBlocked && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40">
                  <Loader2 className="w-8 h-8 text-gallery-white animate-spin" />
                  <span className="text-xs font-medium text-gallery-white/90 tracking-wide">
                    {t.multimedia.videoLoading}
                  </span>
                </div>
              )}

              {autoplayBlocked && !hasError && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                  <button
                    type="button"
                    onClick={handleManualPlayWithAudio}
                    className="inline-flex items-center gap-2.5 min-h-[52px] px-6 rounded-full bg-miro-red text-white text-sm font-semibold tracking-wider uppercase shadow-gallery hover:brightness-110 transition-all"
                  >
                    <Volume2 className="w-5 h-5" />
                    <span>{t.multimedia.videoPlayCta}</span>
                  </button>
                </div>
              )}

              {hasError && (
                <div className="absolute inset-0 flex items-center justify-center bg-miro-ink/90 p-5 text-center">
                  <div className="max-w-md space-y-3 text-gallery-white">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-miro-red/20 text-miro-red mx-auto">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                    <h4 className="font-serif text-2xl">{t.multimedia.videoErrorTitle}</h4>
                    <p className="text-xs sm:text-sm text-gallery-line/85">
                      {t.multimedia.videoErrorBody}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleRetryLoad}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-miro-red text-white text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition-all"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>{t.multimedia.videoRetry}</span>
                      </button>
                      <a
                        href={videoToRender.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-white/25 bg-white/10 text-gallery-white text-xs font-semibold uppercase tracking-wider hover:bg-white/20 transition-colors"
                      >
                        <span>{t.multimedia.videoOpenDirect}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Caption */}
          <p
            className="text-center text-xs sm:text-sm text-gallery-ivory/85 pb-1"
            onClick={(e) => e.stopPropagation()}
          >
            {videoToRender.description[language]}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );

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

      {/* Clickable Video Preview Card -> Opens Fullscreen React Modal with Audio */}
      {videoToRender.available ? (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label={t.multimedia.videoPlayCta}
          className="group relative block w-full text-left rounded-2xl overflow-hidden border border-gallery-line bg-miro-ink shadow-gallery aspect-video focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-miro-blue"
        >
          <img
            src={videoToRender.poster}
            alt={videoToRender.label[language]}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Subtle Gallery Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-miro-ink/75 via-miro-ink/20 to-miro-ink/25 transition-opacity duration-300 group-hover:opacity-95" />

          {/* Top-left Metadata Pill (hidden on tiny mobile posters to keep Play button unobstructed) */}
          <div className="hidden sm:inline-flex absolute top-5 left-5 items-center gap-2 px-3.5 py-1.5 rounded-full bg-miro-ink/75 backdrop-blur-md text-gallery-white border border-white/15 text-[11px] font-medium tracking-wide">
            <Volume2 className="w-3.5 h-3.5 text-miro-yellow shrink-0" />
            <span>{t.multimedia.videoDurationBadge}</span>
          </div>

          {/* Center Play Button + Fullscreen Audio CTA */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
            <span className="inline-flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gallery-ivory text-miro-ink shadow-gallery border border-white/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-miro-red group-hover:text-white">
              <Play className="w-6 h-6 sm:w-8 sm:h-8 fill-current ml-0.5" />
            </span>

            <span className="mt-3 sm:mt-4 inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-miro-ink/80 backdrop-blur-md text-gallery-white border border-white/20 text-xs sm:text-sm font-semibold tracking-wide">
              <Maximize2 className="w-3.5 h-3.5 text-miro-yellow shrink-0" />
              <span>{t.multimedia.videoPlayCta}</span>
            </span>
          </div>
        </button>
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

      {typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null}
    </div>
  );
};
