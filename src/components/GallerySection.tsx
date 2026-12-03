import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AMENITIES_GALLERY, INTERIOR_GALLERY } from '../config/propertyMedia';
import { useLanguage } from '../i18n/LanguageContext';
import { MiroSectionDivider } from './MiroArt';

type GalleryCategory = 'interior' | 'amenities';

export const GallerySection: React.FC = () => {
  const { language, t } = useLanguage();
  const [category, setCategory] = useState<GalleryCategory>('interior');
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const photos = category === 'interior' ? INTERIOR_GALLERY : AMENITIES_GALLERY;
  const activePhoto = photos[index] || photos[0];

  const handleCategoryChange = (nextCategory: GalleryCategory) => {
    setCategory(nextCategory);
    setIndex(0);
  };

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setZoom(1);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % photos.length);
    setZoom(1);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 42) {
      goNext();
    } else if (distance < -42) {
      goPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setZoom(1);
      } else if (e.key === 'ArrowRight') {
        setIndex((prev) => (prev + 1) % photos.length);
        setZoom(1);
      } else if (e.key === 'ArrowLeft') {
        setIndex((prev) => (prev - 1 + photos.length) % photos.length);
        setZoom(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, photos.length]);

  const miroDotColor = (idx: number) => {
    const mod = idx % 3;
    if (mod === 0) return 'bg-miro-red';
    if (mod === 1) return 'bg-miro-blue';
    return 'bg-miro-yellow';
  };

  return (
    <section id="galeria" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-10 bg-gallery-white border-t border-gallery-line">
      <div className="max-w-7xl mx-auto">
        {/* Header + Category Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-miro-yellow" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-miro-muted">
                {t.gallery.eyebrow}
              </span>
            </div>
            <h2
              className="font-serif text-miro-ink leading-[1.06] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.35rem)' }}
            >
              {t.gallery.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-miro-charcoal leading-relaxed">
              {t.gallery.subtitle}
            </p>
            <MiroSectionDivider accent="yellow" className="mt-6" />
          </div>

          {/* Interactive Tabs */}
          <div
            className="inline-flex self-start lg:self-end p-1 rounded-full bg-gallery-white border border-gallery-line shadow-sm"
            role="tablist"
            aria-label={t.gallery.eyebrow}
          >
            <button
              type="button"
              role="tab"
              aria-selected={category === 'interior'}
              onClick={() => handleCategoryChange('interior')}
              className={`relative min-h-[44px] px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                category === 'interior'
                  ? 'text-gallery-white'
                  : 'text-miro-charcoal hover:text-miro-ink'
              }`}
            >
              {category === 'interior' && (
                <motion.span
                  layoutId="gallery-tab-pill"
                  className="absolute inset-0 rounded-full bg-miro-ink"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {t.gallery.tabInterior} ({INTERIOR_GALLERY.length})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={category === 'amenities'}
              onClick={() => handleCategoryChange('amenities')}
              className={`relative min-h-[44px] px-5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                category === 'amenities'
                  ? 'text-gallery-white'
                  : 'text-miro-charcoal hover:text-miro-ink'
              }`}
            >
              {category === 'amenities' && (
                <motion.span
                  layoutId="gallery-tab-pill"
                  className="absolute inset-0 rounded-full bg-miro-ink"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {t.gallery.tabAmenities} ({AMENITIES_GALLERY.length})
              </span>
            </button>
          </div>
        </div>

        {/* Main Touch-Swipe Carousel Frame */}
        {activePhoto && (
          <div className="bg-gallery-ivory rounded-3xl border border-gallery-line p-3 sm:p-5 shadow-gallery">
            <div
              className="relative overflow-hidden rounded-2xl bg-gallery-plinth aspect-[16/10] sm:aspect-[16/9] select-none touch-pan-y"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src1600}
                  srcSet={`${activePhoto.src800} 800w, ${activePhoto.src1600} 1600w`}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  alt={activePhoto.caption[language]}
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0.35, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => {
                    setZoom(1);
                    setLightboxOpen(true);
                  }}
                  className="w-full h-full object-cover cursor-zoom-in"
                />
              </AnimatePresence>

              {/* Desktop / Touch Prev & Next Arrows */}
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.gallery.previous}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-gallery-white/90 backdrop-blur-md text-miro-ink border border-gallery-line shadow-plaque hover:bg-miro-ink hover:text-gallery-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label={t.gallery.next}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-gallery-white/90 backdrop-blur-md text-miro-ink border border-gallery-line shadow-plaque hover:bg-miro-ink hover:text-gallery-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Fullscreen Lightbox Trigger */}
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setLightboxOpen(true);
                }}
                aria-label={t.gallery.openLightbox}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 min-w-[44px] min-h-[44px] inline-flex items-center gap-2 px-3.5 rounded-full bg-miro-ink/80 backdrop-blur-md text-gallery-white text-xs font-medium hover:bg-miro-ink transition-colors"
              >
                <Expand className="w-4 h-4" />
                <span className="hidden sm:inline">{t.gallery.openLightbox}</span>
              </button>

              {/* Index Plaque */}
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-3 py-1 rounded-full bg-miro-ink/80 backdrop-blur-md text-gallery-white text-xs font-mono tracking-widest">
                {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </div>
            </div>

            {/* Caption + Miró Dot Indicators */}
            <div className="mt-4 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm sm:text-base font-medium text-miro-ink">
                  {activePhoto.caption[language]}
                </p>
                <p className="text-[11px] text-miro-muted mt-0.5">{t.gallery.swipeHint}</p>
              </div>

              {/* Minimalist Miró Dot Indicators */}
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Slide indicators">
                {photos.map((p, idx) => {
                  const active = idx === index;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setIndex(idx)}
                      aria-label={`${idx + 1} / ${photos.length}`}
                      className="p-1.5 inline-flex items-center justify-center"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          active ? `w-6 ${miroDotColor(idx)}` : 'w-2 bg-gallery-line hover:bg-miro-muted'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Horizontal Thumbnail Strip */}
            <div className="mt-4 pt-3 border-t border-gallery-line flex items-center gap-2.5 overflow-x-auto gallery-strip pb-1">
              {photos.map((photo, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                      active
                        ? 'border-miro-ink opacity-100 scale-[1.02]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                    aria-label={photo.caption[language]}
                  >
                    <img
                      src={photo.src800}
                      alt={photo.caption[language]}
                      loading="lazy"
                      decoding="async"
                      className="w-20 h-14 sm:w-24 sm:h-16 object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal with Zoom */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-miro-ink/95 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption[language]}
          >
            {/* Top Lightbox Controls */}
            <div className="flex items-center justify-between gap-3 text-gallery-white">
              <div className="text-xs font-mono tracking-widest text-gallery-line">
                {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                  aria-label={t.gallery.zoomOut}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono w-12 text-center">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                  aria-label={t.gallery.zoomIn}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label={t.gallery.resetZoom}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    setZoom(1);
                  }}
                  aria-label={t.gallery.closeLightbox}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-miro-red text-white hover:brightness-110 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Stage */}
            <div
              className="relative flex-1 flex items-center justify-center overflow-auto my-3"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <img
                src={activePhoto.src1600}
                alt={activePhoto.caption[language]}
                style={{ transform: `scale(${zoom})` }}
                className="max-h-[78vh] max-w-full object-contain rounded-xl transition-transform duration-200 select-none"
              />

              <button
                type="button"
                onClick={goPrev}
                aria-label={t.gallery.previous}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label={t.gallery.next}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Caption */}
            <p className="text-center text-sm text-gallery-ivory/90 pb-2">
              {activePhoto.caption[language]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
