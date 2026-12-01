import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PressMarquee from './components/PressMarquee';
import PortfolioGrid from './components/PortfolioGrid';
import ParallaxLookbook from './components/ParallaxLookbook';
import HorizontalCampaigns from './components/HorizontalCampaigns';
import DigitalsStats from './components/DigitalsStats';
import AboutCredits from './components/AboutCredits';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import CompCardModal from './components/CompCardModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [lightboxState, setLightboxState] = useState({ item: null, list: [] });
  const [compCardOpen, setCompCardOpen] = useState(false);
  const [bookingShootHint, setBookingShootHint] = useState('');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectPhoto = useCallback((item, list) => {
    setLightboxState({
      item,
      list: list && list.length > 0 ? list : [item],
    });
  }, []);

  const handleBookSimilar = useCallback(
    (category) => {
      setLightboxState({ item: null, list: [] });
      setBookingShootHint(category);
      setTimeout(() => handleNavigate('#booking'), 150);
    },
    [handleNavigate]
  );

  return (
    <>
      <div className="editorial-grain" aria-hidden="true" />
      <CustomCursor />

      <div id="app-shell" className="relative min-h-screen bg-[#09090B] text-[#F4F1EA]">
        <Preloader />

        <Navbar
          onNavigate={handleNavigate}
          onOpenCompCard={() => setCompCardOpen(true)}
        />

        <main>
          <Hero
            onNavigate={handleNavigate}
            onOpenCompCard={() => setCompCardOpen(true)}
          />

          <PressMarquee />

          <PortfolioGrid onSelectPhoto={handleSelectPhoto} />

          <ParallaxLookbook onSelectPhoto={handleSelectPhoto} />

          <HorizontalCampaigns onSelectPhoto={handleSelectPhoto} />

          <DigitalsStats
            onOpenCompCard={() => setCompCardOpen(true)}
            onSelectPhoto={handleSelectPhoto}
          />

          <AboutCredits onNavigate={handleNavigate} />

          <BookingSection preselectedType={bookingShootHint} />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenCompCard={() => setCompCardOpen(true)}
        />
      </div>

      <Lightbox
        item={lightboxState.item}
        list={lightboxState.list}
        onClose={() => setLightboxState({ item: null, list: [] })}
        onNavigateItem={(next) => setLightboxState((prev) => ({ ...prev, item: next }))}
        onBookSimilar={handleBookSimilar}
      />

      <CompCardModal open={compCardOpen} onClose={() => setCompCardOpen(false)} />
    </>
  );
}
