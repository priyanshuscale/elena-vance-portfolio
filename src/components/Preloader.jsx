import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { modelData } from '../data/modelData';

/**
 * Fast 1.05s obsidian preloader curtain with smooth 0–100 editorial counter.
 */
export default function Preloader({ onComplete }) {
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) {
      onCompleteRef.current?.();
      return;
    }

    const duration = 620;
    const start = performance.now();
    let rafId;
    let doneTimeout;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Expo ease-out progression for crisp editorial tempo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimeout = setTimeout(() => {
          setVisible(false);
          onCompleteRef.current?.();
        }, 60);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(doneTimeout);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          data-preloader="true"
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#09090B] px-6 py-8 text-[#F4F1EA] md:px-12 md:py-10"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="micro-label text-[#C8B69E]">{modelData.identity.statusPill}</span>
            <span className="micro-label text-white/50">ATELIER BOOK</span>
          </div>

          <div className="my-auto overflow-hidden">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[clamp(2.8rem,9vw,8rem)] font-light tracking-[-0.03em] leading-none text-[#F4F1EA]"
            >
              {modelData.identity.name}
            </motion.p>
            <p className="mt-3 font-serif text-lg italic text-[#C8B69E] md:text-2xl">
              {modelData.identity.tagline}
            </p>
          </div>

          <div className="flex items-end justify-between border-t border-white/10 pt-4">
            <span className="micro-label text-white/50">LOADING ARCHIVE</span>
            <span className="font-serif text-4xl font-light tabular-nums text-[#F4F1EA] md:text-6xl">
              {String(count).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
