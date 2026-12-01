import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { modelData } from '../data/modelData';
import EditorialImage from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

/**
 * Asymmetric 2D Parallax Lookbook (Warm Gallery Parchment Shift).
 * Left and right columns travel at contrasting vertical parallax speeds while
 * inner images gently scrub inside overflow-hidden frames.
 */
export default function ParallaxLookbook({ onSelectPhoto }) {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 24 },
          {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { y: -18 },
          {
            y: 64,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      const frames = sectionRef.current.querySelectorAll('.lookbook-parallax-inner');
      frames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { yPercent: -5, scale: 1.09 },
          {
            yPercent: 5,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  const renderPlate = (plate, indexOffset) => (
    <article key={plate.id} className="group">
      <button
        type="button"
        data-cursor="EXPLORE"
        onClick={() =>
          onSelectPhoto?.({
            id: plate.id,
            title: plate.title,
            category: 'Editorial',
            client: plate.publication,
            photographer: plate.photographer,
            stylist: 'House Editorial Desk',
            location: 'Milan / Paris',
            year: plate.year,
            image: plate.image,
            objectPosition: plate.objectPosition,
          })
        }
        className="relative block w-full overflow-hidden border border-[#141413]/12 bg-[#E7E1D4] text-left"
      >
        <div className={`w-full overflow-hidden ${plate.ratio}`}>
          <div className="lookbook-parallax-inner h-full w-full will-change-transform">
            <EditorialImage
              src={plate.image}
              alt={`${plate.title} — ${plate.publication}`}
              objectPosition={plate.objectPosition}
              theme="parchment"
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Clean bottom-edge editorial hover reveal */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between border-t border-[#141413]/12 bg-[#F4F1EA]/92 px-5 py-4 backdrop-blur-sm transition-all duration-300 md:translate-y-full md:group-hover:translate-y-0">
          <div>
            <p className="micro-label text-[10px] text-[#52504B]">
              {plate.publication} • {plate.year}
            </p>
            <h3 className="mt-1 font-serif text-xl font-normal text-[#141413] md:text-2xl">
              {plate.title}
            </h3>
          </div>
          <span className="micro-label text-[10px] text-[#141413]/75">
            Ph. {plate.photographer}
          </span>
        </div>
      </button>

      <div className="mt-3 flex items-baseline justify-between border-b border-[#141413]/12 pb-3">
        <span className="micro-label text-[10px] text-[#52504B]">
          PLATE {String(indexOffset).padStart(2, '0')} — {plate.publication}
        </span>
        <span className="font-serif text-base italic text-[#141413]/80">{plate.year}</span>
      </div>
    </article>
  );

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      aria-labelledby="lookbook-heading"
      className="bg-[#F4F1EA] px-5 py-24 text-[#141413] md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Magazine spread header */}
        <div className="grid grid-cols-1 gap-8 border-b border-[#141413]/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="micro-label mb-3 text-[#52504B]">02 — SEASONAL LOOKBOOK SPREAD</p>
            <h2 id="lookbook-heading" className="editorial-section-title font-light text-[#141413]">
              <span className="uppercase">Form,</span>{' '}
              <span className="italic">Shadow</span>{' '}
              <span className="uppercase">&amp; Silhouette</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-md text-base leading-relaxed text-[#141413]/80">
              An asymmetrical print dialogue contrasting tailored drapery, architectural volume, and
              disciplined monochrome lighting across Milan and Paris studio sittings.
            </p>
          </div>
        </div>

        {/* Staggered asymmetric 2-column spread */}
        <div className="mt-16 grid grid-cols-1 items-start gap-y-16 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
          <div ref={leftColRef} className="space-y-16 md:col-span-6 lg:col-span-5 lg:col-start-1">
            {modelData.lookbookLeftColumn.map((plate, i) => renderPlate(plate, i * 2 + 1))}
          </div>

          <div
            ref={rightColRef}
            className="space-y-16 md:col-span-6 md:pt-24 lg:col-span-5 lg:col-start-8 lg:pt-32"
          >
            {modelData.lookbookRightColumn.map((plate, i) => renderPlate(plate, i * 2 + 2))}
          </div>
        </div>
      </div>
    </section>
  );
}
