import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Magnetic desktop-only cursor ring that shifts into a translucent
 * "VIEW" / "EXPLORE" pill when hovering elements with data-cursor.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.36, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.36, ease: 'power3.out' });

    const onMove = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target.closest?.('[data-cursor]');
      setCursorLabel(target ? target.getAttribute('data-cursor') || 'VIEW' : '');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setCursorLabel('');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = Boolean(cursorLabel);

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[110]" aria-hidden="true">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C8B69E] transition-opacity duration-200 ${
          isExpanded ? 'h-1.5 w-1.5 opacity-0' : 'h-1.5 w-1.5 opacity-90'
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isExpanded
            ? 'h-16 w-16 border-[#C8B69E]/60 bg-[#09090B]/70 backdrop-blur-md'
            : 'h-8 w-8 border-[#C8B69E]/45 bg-transparent'
        } ${pressed ? 'scale-90' : 'scale-100'}`}
      >
        {isExpanded && (
          <span className="micro-label text-[9px] tracking-[0.22em] text-[#F4F1EA]">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
