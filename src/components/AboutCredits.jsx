import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { modelData } from '../data/modelData';
import EditorialImage from './EditorialImage';

/**
 * Agency-standard third-person editorial biography + interactive Selected Credits Table
 * with anchored hover thumbnail preview on desktop.
 */
export default function AboutCredits({ onNavigate }) {
  const [hoveredCredit, setHoveredCredit] = useState(null);

  return (
    <section
      id="credits"
      aria-labelledby="about-credits-heading"
      className="border-t border-white/12 bg-[#09090B] px-5 py-24 text-[#F4F1EA] md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Editorial Biography Split */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-white/12">
              <EditorialImage
                src={modelData.identity.aboutPortrait}
                alt={modelData.identity.aboutPortraitAlt}
                objectPosition="50% 15%"
                className="aspect-[3/4] w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8">
            <p className="micro-label mb-3 text-[#C8B69E]">05 — PROFILE &amp; CAREER HIGHLIGHTS</p>
            <h2
              id="about-credits-heading"
              className="editorial-section-title font-light text-[#F4F1EA]"
            >
              <span className="italic text-[#C8B69E]">Editorial</span>{' '}
              <span className="uppercase">Discipline</span>
            </h2>

            <p className="mt-8 max-w-2xl font-serif text-2xl font-light leading-snug text-[#F4F1EA] md:text-3xl">
              {modelData.identity.bioLead}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A8A29E]">
              {modelData.identity.bioBody}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-white/12 pt-8">
              <div>
                <p className="font-serif text-4xl font-light text-[#C8B69E]">24+</p>
                <p className="micro-label mt-1 text-[10px] text-[#A8A29E]">International Covers &amp; Spreads</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-light text-[#C8B69E]">3 Hubs</p>
                <p className="micro-label mt-1 text-[10px] text-[#A8A29E]">Mumbai • Milan • Dubai</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-light text-[#C8B69E]">48H</p>
                <p className="micro-label mt-1 text-[10px] text-[#A8A29E]">Global Fly-Out Readiness</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Selected Credits Table with Hover Preview */}
        <div className="relative mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="micro-label mb-2 text-[#C8B69E]">SELECTED CREDITS &amp; PRESS</p>
              <h3 className="font-serif text-3xl font-light text-[#F4F1EA] md:text-5xl">
                Recent <span className="italic text-[#C8B69E]">Client Roster</span>
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.('#booking')}
              className="micro-label inline-flex items-center gap-2 text-[#C8B69E] underline decoration-[#C8B69E]/40 underline-offset-4 hover:decoration-[#C8B69E]"
            >
              <span>Request Full Tearsheet Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {/* Header row */}
              <div className="hidden grid-cols-12 border-b border-white/15 pb-3 text-[#A8A29E] sm:grid">
                <span className="micro-label col-span-2 text-[10px]">Year</span>
                <span className="micro-label col-span-4 text-[10px]">Brand / Publication</span>
                <span className="micro-label col-span-4 text-[10px]">Category</span>
                <span className="micro-label col-span-2 text-right text-[10px]">Location</span>
              </div>

              <ul
                className="divide-y divide-white/12 border-b border-white/12"
                onMouseLeave={() => setHoveredCredit(null)}
              >
                {modelData.credits.map((row) => {
                  const isActive = hoveredCredit?.brand === row.brand;
                  return (
                    <li
                      key={`${row.brand}-${row.year}`}
                      onMouseEnter={() => setHoveredCredit(row)}
                      onFocus={() => setHoveredCredit(row)}
                      tabIndex={0}
                      className={`group grid cursor-pointer grid-cols-1 gap-1 py-4 transition-opacity duration-200 sm:grid-cols-12 sm:items-center sm:gap-4 ${
                        hoveredCredit && !isActive ? 'opacity-45' : 'opacity-100'
                      }`}
                    >
                      <span className="micro-label text-[11px] text-[#C8B69E] sm:col-span-2">
                        {row.year}
                      </span>
                      <span className="font-serif text-2xl font-light text-[#F4F1EA] transition-colors group-hover:text-[#C8B69E] sm:col-span-4">
                        {row.brand}
                      </span>
                      <span className="text-sm text-[#A8A29E] sm:col-span-4">{row.category}</span>
                      <span className="micro-label text-[10px] text-[#F4F1EA]/70 sm:col-span-2 sm:text-right">
                        {row.location}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Anchored desktop preview plate */}
            <div className="hidden lg:col-span-4 lg:flex lg:items-center lg:justify-end">
              <div className="relative aspect-[3/4] w-full max-w-[300px] overflow-hidden border border-white/15 bg-[#121216]">
                <AnimatePresence mode="wait">
                  {hoveredCredit ? (
                    <motion.div
                      key={hoveredCredit.brand}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="relative h-full w-full"
                    >
                      <img
                        src={hoveredCredit.preview}
                        alt={`${hoveredCredit.brand} preview`}
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/50 to-transparent p-4">
                        <p className="micro-label text-[10px] text-[#C8B69E]">
                          {hoveredCredit.year} • {hoveredCredit.location}
                        </p>
                        <p className="mt-1 font-serif text-xl text-[#F4F1EA]">
                          {hoveredCredit.brand}
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                      <p className="micro-label text-[10px] text-[#C8B69E]">HOVER ANY CREDIT</p>
                      <p className="mt-2 font-serif text-xl italic text-white/55">
                        Tearsheet frame preview appears here
                      </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
