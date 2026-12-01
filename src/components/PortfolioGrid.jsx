import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { modelData } from '../data/modelData';
import EditorialImage from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

/**
 * Curated Portfolio with animated category filter tabs and Full-Screen Lightbox trigger.
 */
export default function PortfolioGrid({ onSelectPhoto }) {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 380);
    return () => clearTimeout(id);
  }, [activeCategory]);

  const filtered =
    activeCategory === 'All'
      ? modelData.portfolioItems
      : modelData.portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="bg-[#09090B] px-5 py-20 text-[#F4F1EA] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section header + category filter tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="micro-label mb-3 text-[#C8B69E]">01 — CURATED ARCHIVE</p>
            <h2 id="portfolio-heading" className="editorial-section-title font-light text-[#F4F1EA]">
              <span className="italic text-[#C8B69E]">Selected</span>{' '}
              <span className="uppercase">Editorials</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio Categories"
            className="flex flex-wrap items-center gap-2 sm:gap-5"
          >
            {modelData.categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`micro-label relative min-h-[44px] px-3 py-2 transition-colors ${
                    isActive ? 'text-[#C8B69E]' : 'text-[#F4F1EA]/60 hover:text-[#F4F1EA]'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute right-2 bottom-1 left-2 h-[1px] bg-[#C8B69E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical rhythmic editorial gallery */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              // Vary grid spans for editorial rhythm instead of boxy uniformity
              const spanClass =
                idx % 5 === 0
                  ? 'lg:col-span-5'
                  : idx % 5 === 1
                    ? 'lg:col-span-4'
                    : idx % 5 === 2
                      ? 'lg:col-span-3'
                      : idx % 5 === 3
                        ? 'lg:col-span-6'
                        : 'lg:col-span-6';

              const aspectClass =
                item.aspect === 'landscape' && activeCategory !== 'All'
                  ? 'aspect-[4/3]'
                  : idx % 5 === 3
                    ? 'aspect-[4/3]'
                    : 'aspect-[3/4]';

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col ${spanClass}`}
                >
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => onSelectPhoto(item, filtered)}
                    className="relative block w-full overflow-hidden border border-white/10 text-left focus-visible:outline-[#C8B69E]"
                  >
                    <EditorialImage
                      src={item.image}
                      alt={`${item.title} — ${item.client} by ${item.photographer}`}
                      objectPosition={item.objectPosition}
                      className={`w-full ${aspectClass}`}
                    />
                    {/* Hover credit overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/40 to-transparent p-5 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
                      <div>
                        <p className="micro-label text-[10px] text-[#C8B69E]">
                          {item.client} • {item.year}
                        </p>
                        <p className="mt-1 font-serif text-xl font-light text-[#F4F1EA]">
                          {item.title}
                        </p>
                      </div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#09090B]/60 text-[#F4F1EA]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <div className="mt-3.5 flex items-baseline justify-between gap-3 border-b border-white/10 pb-3">
                    <div>
                      <h3 className="font-serif text-2xl font-light tracking-tight text-[#F4F1EA]">
                        {item.title}
                      </h3>
                      <p className="micro-label mt-1 text-[10px] text-[#A8A29E]">
                        {item.client} — Ph. {item.photographer}
                      </p>
                    </div>
                    <span className="micro-label text-[10px] text-[#C8B69E]">
                      {item.category}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
