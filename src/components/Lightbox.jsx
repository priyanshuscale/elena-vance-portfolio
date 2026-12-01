import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';

/**
 * Full-screen editorial lightbox with keyboard navigation (ArrowLeft, ArrowRight, Escape),
 * photo counter (04 / 12), shoot credits, and direct "Book for Similar Shoot" CTA.
 */
export default function Lightbox({ item, list, onClose, onNavigateItem, onBookSimilar }) {
  const closeBtnRef = useRef(null);

  const currentIndex = item ? list.findIndex((entry) => entry.id === item.id) : -1;
  const total = list.length;

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowRight' && total > 1) {
        const next = list[(currentIndex + 1) % total];
        onNavigateItem?.(next);
      }
      if (e.key === 'ArrowLeft' && total > 1) {
        const prev = list[(currentIndex - 1 + total) % total];
        onNavigateItem?.(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, list, currentIndex, total, onClose, onNavigateItem]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox preview: ${item.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090B]/95 p-5 text-[#F4F1EA] backdrop-blur-lg md:p-10"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
        >
          {/* Top controls */}
          <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-white/12 pb-4">
            <div className="flex items-center gap-4">
              <span className="micro-label text-[#C8B69E]">
                {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="micro-label hidden text-white/55 sm:inline">{item.category}</span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="micro-label inline-flex min-h-[44px] items-center gap-2 border border-white/20 px-4 py-2 text-[#F4F1EA] transition-colors hover:border-[#C8B69E] hover:text-[#C8B69E]"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Center layout: Portrait & Credits */}
          <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 items-center gap-8 py-6 lg:grid-cols-12">
            <div className="relative flex h-[48vh] items-center justify-center lg:col-span-7 lg:h-[70vh]">
              <motion.img
                key={item.id}
                src={item.image}
                alt={`${item.title} — ${item.client}`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{ objectPosition: item.objectPosition || '50% 18%' }}
                className="max-h-full w-auto max-w-full border border-white/12 object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:pl-6">
              <div>
                <p className="micro-label mb-3 text-[#C8B69E]">{item.client}</p>
                <h3 className="font-serif text-4xl font-light leading-none text-[#F4F1EA] md:text-5xl">
                  {item.title}
                </h3>

                <dl className="mt-8 divide-y divide-white/12 border-y border-white/12">
                  <div className="flex justify-between py-3">
                    <dt className="micro-label text-white/55">Client / Publication</dt>
                    <dd className="text-sm text-[#F4F1EA]">{item.client}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="micro-label text-white/55">Photographer</dt>
                    <dd className="text-sm text-[#F4F1EA]">{item.photographer}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="micro-label text-white/55">Stylist</dt>
                    <dd className="text-sm text-[#F4F1EA]">{item.stylist}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="micro-label text-white/55">Location</dt>
                    <dd className="text-sm text-[#F4F1EA]">
                      {item.location}, {item.year}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onBookSimilar?.(item.category)}
                  className="micro-label inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C8B69E] px-6 py-3 text-[#09090B] transition-colors hover:bg-[#dacab4]"
                >
                  <span>Book for Similar Shoot</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous portfolio photo"
                    onClick={() =>
                      onNavigateItem?.(list[(currentIndex - 1 + total) % total])
                    }
                    className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#F4F1EA] transition-colors hover:border-[#C8B69E] hover:text-[#C8B69E]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next portfolio photo"
                    onClick={() => onNavigateItem?.(list[(currentIndex + 1) % total])}
                    className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#F4F1EA] transition-colors hover:border-[#C8B69E] hover:text-[#C8B69E]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
