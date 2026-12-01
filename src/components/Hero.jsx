import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { modelData } from '../data/modelData';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-bleed editorial Hero with GSAP ScrollTrigger depth scrub,
 * masked line-by-line typography reveal, live availability badge,
 * quick stats strip, and dual booking/portfolio actions.
 */
export default function Hero({ onNavigate, onOpenCompCard }) {
  const sectionRef = useRef(null);
  const mediaWrapRef = useRef(null);
  const contentRef = useRef(null);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current || !mediaWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(mediaWrapRef.current, {
        yPercent: 14,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -10,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Elena Vance Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#09090B] pt-24 pb-8 md:pt-28 md:pb-12"
    >
      {/* Full-bleed parallax portrait layer */}
      <div
        ref={mediaWrapRef}
        className="pointer-events-none absolute inset-0 origin-top will-change-transform"
      >
        {!imgLoaded && <div className="skeleton-dark absolute inset-0" aria-hidden="true" />}
        <img
          src={modelData.identity.heroPortrait}
          alt={modelData.identity.heroPortraitAlt}
          fetchPriority="high"
          decoding="async"
          onLoad={() => setImgLoaded(true)}
          style={{ objectPosition: modelData.identity.heroObjectPosition }}
          className={`h-full w-full object-cover object-top transition-opacity duration-700 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* High-craft editorial scrims protecting typography contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/45 to-[#09090B]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-[#09090B]/25 to-transparent"
        />
      </div>

      {/* Hero foreground composition */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 md:px-10"
      >
        {/* Top live availability pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 md:pt-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#09090B]/65 px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8B69E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8B69E]" />
            </span>
            <span className="micro-label text-[10px] tracking-[0.2em] text-[#F4F1EA] sm:text-[11px]">
              {modelData.identity.statusPill}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenCompCard}
            className="micro-label hidden items-center gap-2 border border-white/20 bg-[#09090B]/55 px-4 py-2 text-[#F4F1EA]/90 backdrop-blur-md transition-colors hover:border-[#C8B69E] hover:text-[#C8B69E] md:inline-flex"
          >
            <FileText className="h-3.5 w-3.5 text-[#C8B69E]" aria-hidden="true" />
            <span>Preview Z-Card</span>
          </button>
        </div>

        {/* Bottom editorial headline & conversion dock */}
        <div className="mt-auto pt-16">
          <div className="max-w-4xl">
            <p className="micro-label mb-4 text-[#C8B69E]">
              {modelData.identity.role} • {modelData.representation.motherAgency.name}
            </p>

            <h1 className="editorial-hero-title font-light text-[#F4F1EA]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '80%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.45,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block uppercase"
                >
                  {modelData.identity.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '80%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.54,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block font-light italic text-[#C8B69E]"
                >
                  {modelData.identity.lastName}
                  <span className="ml-3 not-italic text-[0.42em] tracking-[0.04em] text-[#F4F1EA]/70 align-middle">
                    / BOOK 26
                  </span>
                </motion.span>
              </span>
            </h1>

            <p className="mt-4 max-w-xl font-serif text-xl font-light italic tracking-wide text-[#F4F1EA]/90 md:mt-5 md:text-2xl">
              {modelData.identity.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#portfolio"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#portfolio');
                }}
                className="micro-label inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#C8B69E] px-7 py-3 text-[#09090B] transition-all duration-200 hover:bg-[#dacab4] active:scale-[0.98]"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#booking');
                }}
                className="micro-label inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-white/25 bg-[#09090B]/50 px-7 py-3 text-[#F4F1EA] backdrop-blur-md transition-colors duration-200 hover:border-[#C8B69E] hover:text-[#C8B69E]"
              >
                <span>Direct Booking</span>
              </a>
            </div>
          </div>

          {/* Bottom quick measurements strip & scroll cue */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/15 pt-5 md:mt-12 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {modelData.quickStrip.map((spec, idx) => (
                <span key={spec} className="micro-label flex items-center gap-4 text-[#F4F1EA]/85">
                  <span>{spec}</span>
                  {idx < modelData.quickStrip.length - 1 && (
                    <span aria-hidden="true" className="text-[#C8B69E]/60">
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate?.('#portfolio')}
              className="micro-label inline-flex items-center gap-2 self-start text-[#C8B69E] transition-opacity hover:opacity-80 md:self-auto"
            >
              <span>Scroll to Explore</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
