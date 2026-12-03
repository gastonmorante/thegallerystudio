import React, { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GallerySection } from './components/GallerySection';
import { StudioFeatures } from './components/StudioFeatures';
import { AmenitiesSection } from './components/AmenitiesSection';
import { MultimediaSection, MultimediaTab } from './components/MultimediaSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [multimediaTab, setMultimediaTab] = useState<MultimediaTab>('tour');

  const handleExploreTour = () => {
    setMultimediaTab('tour');
    const el = document.getElementById('multimedia');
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
          <StudioFeatures />
          <AmenitiesSection />
          <MultimediaSection activeTab={multimediaTab} onTabChange={setMultimediaTab} />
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
