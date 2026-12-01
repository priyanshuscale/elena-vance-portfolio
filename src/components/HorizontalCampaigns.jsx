import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { modelData } from '../data/modelData';
import EditorialImage from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal Scroll-Pinned Campaign Showcase on desktop (>= 768px)
 * degrading cleanly into a native horizontal snap-scroll strip on mobile.
 */
export default function HorizontalCampaigns({ onSelectPhoto }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current;
      const getScrollWidth = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -getScrollWidth(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${getScrollWidth()}`,
          invalidateOnRefresh: true,
        },
      });

      const offsets = sectionRef.current.querySelectorAll('.campaign-text-parallax');
      offsets.forEach((el) => {
        gsap.fromTo(
          el,
          { x: 40 },
          {
            x: -40,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('.campaign-slide'),
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="campaigns"
      ref={sectionRef}
      aria-labelledby="campaigns-heading"
      className="relative overflow-hidden bg-[#09090B] py-20 text-[#F4F1EA] md:flex md:min-h-[100svh] md:flex-col md:justify-center md:py-16"
    >
      <div className="mx-auto mb-10 flex w-full max-w-[1440px] flex-col justify-between gap-4 px-5 md:mb-10 md:flex-row md:items-end md:px-10">
        <div>
          <p className="micro-label mb-3 text-[#C8B69E]">03 — SIGNATURE CAMPAIGNS</p>
          <h2 id="campaigns-heading" className="editorial-section-title font-light text-[#F4F1EA]">
            <span className="italic text-[#C8B69E]">Global</span>{' '}
            <span className="uppercase">Campaigns</span>
          </h2>
        </div>

        <div className="flex items-center gap-3 text-[#A8A29E]">
          <span className="micro-label hidden md:inline">Scroll to advance archive</span>
          <span className="micro-label inline md:hidden">Swipe to explore</span>
          <ArrowRight className="h-4 w-4 text-[#C8B69E]" aria-hidden="true" />
        </div>
      </div>

      {/* Track: horizontal snap carousel on mobile, pinned horizontal strip on desktop */}
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 md:w-max md:snap-none md:gap-14 md:overflow-visible md:px-10 md:pb-0"
      >
        {modelData.signatureCampaigns.map((camp) => (
          <article
            key={camp.index}
            className="campaign-slide group relative flex w-[84vw] shrink-0 snap-start flex-col justify-between border border-white/12 bg-[#0e0e11] p-5 md:w-[68vw] md:flex-row md:items-center md:gap-10 md:p-8 lg:w-[56vw]"
          >
            {/* Oversized editorial background index */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-5 font-serif text-[5.5rem] leading-none font-light text-white/[0.05] select-none md:top-4 md:right-8 md:text-[9rem]"
            >
              {camp.index}
            </span>

            <button
              type="button"
              data-cursor="VIEW"
              onClick={() =>
                onSelectPhoto?.({
                  id: `camp-${camp.index}`,
                  title: camp.title,
                  category: 'Campaigns',
                  client: camp.brand,
                  photographer: camp.creativeDirector,
                  stylist: 'House Atelier',
                  location: camp.location,
                  year: '2026',
                  image: camp.image,
                  objectPosition: camp.objectPosition,
                })
              }
              className="relative aspect-[3/4] w-full shrink-0 overflow-hidden border border-white/10 md:w-[46%]"
            >
              <EditorialImage
                src={camp.image}
                alt={`${camp.brand} — ${camp.title}`}
                objectPosition={camp.objectPosition}
                priority
                className="h-full w-full"
              />
            </button>

            <div className="campaign-text-parallax relative z-10 mt-6 flex flex-col justify-between md:mt-0 md:w-[54%]">
              <div>
                <div className="flex items-center gap-3">
                  <span className="micro-label text-[#C8B69E]">{camp.index}</span>
                  <span className="h-[1px] w-8 bg-white/20" aria-hidden="true" />
                  <span className="micro-label text-white/60">{camp.season}</span>
                </div>

                <p className="micro-label mt-5 text-[#C8B69E]">{camp.brand}</p>
                <h3 className="mt-2 font-serif text-3xl font-light leading-tight text-[#F4F1EA] md:text-5xl">
                  {camp.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#F4F1EA]/75 md:text-base">
                  {camp.summary}
                </p>
              </div>

              <div className="mt-8 border-t border-white/12 pt-4">
                <p className="micro-label text-[10px] text-[#A8A29E]">{camp.location}</p>
                <p className="mt-1 text-xs text-[#F4F1EA]/80">{camp.creativeDirector}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
