import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { MobileQuickBar } from './components/MobileQuickBar';
import { ScrollProgress } from './components/ScrollProgress';
import { Custom404Page } from './components/Custom404Page';
import { HeroSection } from './sections/HeroSection';
import { StorySection } from './sections/StorySection';
import { MenuSection } from './sections/MenuSection';
import { ExperiencesSection } from './sections/ExperiencesSection';
import { GallerySection } from './sections/GallerySection';
import { FoundersSection } from './sections/FoundersSection';
import { ReservationSection } from './sections/ReservationSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';

function isKnownRoute(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0 });
  };

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        {!isKnownRoute(pathname) ? (
          <Custom404Page onReturnHome={handleReturnHome} />
        ) : (
          <div className="min-h-screen bg-[#151715] text-[#F5F0E7] overflow-x-clip">
            <LoadingScreen />
            <ScrollProgress />
            <Navbar />

            <main>
              <HeroSection />
              <StorySection />
              <MenuSection />
              <ExperiencesSection />
              <GallerySection />
              <FoundersSection />
              <ReservationSection />
              <ContactSection />
            </main>

            <Footer />
            <MobileQuickBar />
          </div>
        )}
      </MotionConfig>
    </LanguageProvider>
  );
}
