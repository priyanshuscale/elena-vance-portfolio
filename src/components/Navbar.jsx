import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { modelData } from '../data/modelData';

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Digitals', href: '#digitals' },
  { label: 'Stats & Comp Card', href: '#stats-comp' },
  { label: 'Press', href: '#credits' },
];

/**
 * Fixed minimal glassmorphism top navigation bar + full-screen mobile menu.
 */
export default function Navbar({ onNavigate, onOpenCompCard }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-white/12 bg-[#09090B]/75 backdrop-blur-md'
            : 'border-b border-white/8 bg-[#09090B]/35 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-10">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="font-serif text-xl tracking-[0.06em] text-[#F4F1EA] uppercase transition-colors hover:text-[#C8B69E] md:text-2xl"
          >
            {modelData.identity.name}
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="micro-label relative text-[#F4F1EA]/85 transition-colors hover:text-[#C8B69E]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCompCard}
              className="micro-label hidden border border-white/20 px-4 py-2 text-[#F4F1EA]/90 transition-colors hover:border-[#C8B69E] hover:text-[#C8B69E] xl:inline-flex"
            >
              Z-Card
            </button>
            <a
              href="#booking"
              onClick={(e) => handleLinkClick(e, '#booking')}
              className="micro-label hidden items-center gap-2 rounded-full bg-[#C8B69E] px-5 py-2.5 text-[#09090B] transition-transform duration-150 hover:bg-[#d8c8b3] active:scale-[0.97] md:inline-flex"
            >
              <span>Book Talent</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#F4F1EA] transition-colors hover:border-[#C8B69E] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#09090B] px-6 pt-24 pb-10 text-[#F4F1EA] lg:hidden"
          >
            <div className="border-t border-white/12 pt-6">
              <p className="micro-label mb-6 text-[#C8B69E]">{modelData.identity.statusPill}</p>
              <nav aria-label="Mobile Navigation Links" className="flex flex-col gap-5">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="group flex items-baseline justify-between border-b border-white/10 pb-4"
                  >
                    <span className="font-serif text-4xl font-light tracking-tight text-[#F4F1EA] transition-colors group-hover:text-[#C8B69E]">
                      {item.label}
                    </span>
                    <span className="micro-label text-white/40">0{idx + 1}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCompCard?.();
                  }}
                  className="micro-label min-h-[44px] border border-white/25 px-4 py-3 text-center text-[#F4F1EA]"
                >
                  Comp Card PDF
                </button>
                <a
                  href="#booking"
                  onClick={(e) => handleLinkClick(e, '#booking')}
                  className="micro-label flex min-h-[44px] items-center justify-center rounded-full bg-[#C8B69E] px-4 py-3 text-center text-[#09090B]"
                >
                  Book Talent
                </a>
              </div>
              <p className="micro-label text-center text-white/50">
                {modelData.representation.directEmail}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
