import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SundayBrewSection } from './components/SundayBrewSection';
import { CafeStrategySection } from './components/CafeStrategySection';
import { LittleCrumbSection } from './components/LittleCrumbSection';
import { ServicesSection } from './components/ServicesSection';
import { MediaClubSection } from './components/MediaClubSection';
import { About } from './components/About';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ImageLightbox } from './components/ImageLightbox';

export default function App() {
  const [lightboxItem, setLightboxItem] = useState(null);
  const [prefilledPackage, setPrefilledPackage] = useState('');

  const handleSelectPackage = (pkgName) => {
    setPrefilledPackage(pkgName);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBF7EE] text-[#1C1210]">
      <Navbar />

      <main>
        {/* Cafe-First Hierarchy */}
        <Hero />
        <SundayBrewSection onOpenLightbox={setLightboxItem} />
        <CafeStrategySection />
        <LittleCrumbSection onOpenLightbox={setLightboxItem} />
        <ServicesSection onSelectPackage={handleSelectPackage} />
        <MediaClubSection onOpenLightbox={setLightboxItem} />
        <About />
        <ContactSection prefilledPackage={prefilledPackage} />
      </main>

      <Footer />
      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
