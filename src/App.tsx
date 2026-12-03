import React from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GallerySection } from './components/GallerySection';
import { VideoSection } from './components/VideoSection';
import { Tour360Section } from './components/Tour360Section';
import { StudioFeatures } from './components/StudioFeatures';
import { AmenitiesSection } from './components/AmenitiesSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const handleExploreTour = () => {
    const el = document.getElementById('tour-360');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-gallery-ivory text-miro-ink">
        <Navbar />
        <main className="flex-1">
          <Hero onExploreTour={handleExploreTour} />
          <GallerySection />
          <VideoSection />
          <Tour360Section />
          <StudioFeatures />
          <AmenitiesSection />
          <LocationSection />
          <ContactSection />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </LanguageProvider>
  );
};

export default App;
