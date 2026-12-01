import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { modelData } from '../data/modelData';

/**
 * Minimalist editorial footer with monumental wordmark signature and smooth back-to-top.
 */
export default function Footer({ onNavigate, onOpenCompCard }) {
  return (
    <footer className="border-t border-white/12 bg-[#09090B] px-5 pt-16 pb-10 text-[#F4F1EA] md:px-10 md:pt-24 md:pb-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="micro-label text-[#C8B69E]">{modelData.identity.statusPill}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A8A29E]">
              Worldwide editorial, beauty, runway, and commercial representation coordinated through{' '}
              {modelData.representation.motherAgency.name} and{' '}
              {modelData.representation.international.name}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="micro-label mb-4 text-[10px] text-[#A8A29E]">NAVIGATION</p>
            <ul className="space-y-2.5">
              {[
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Lookbook Spread', href: '#lookbook' },
                { label: 'Digitals & Stats', href: '#digitals' },
                { label: 'Selected Credits', href: '#credits' },
                { label: 'Direct Booking', href: '#booking' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(link.href);
                    }}
                    className="micro-label text-[11px] text-[#F4F1EA]/80 transition-colors hover:text-[#C8B69E]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenCompCard}
                  className="micro-label text-[11px] text-[#C8B69E] underline decoration-[#C8B69E]/40 underline-offset-4 hover:decoration-[#C8B69E]"
                >
                  Digital Z-Card PDF
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="micro-label mb-4 text-[10px] text-[#A8A29E]">CHANNELS</p>
            <ul className="space-y-3">
              {modelData.representation.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="group flex items-center justify-between border-b border-white/10 pb-2 text-sm text-[#F4F1EA]/85 transition-colors hover:text-[#C8B69E]"
                  >
                    <span>
                      <span className="micro-label mr-3 text-[10px] text-[#A8A29E]">
                        {item.label}
                      </span>
                      {item.handle}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Monumental Wordmark Close */}
        <div className="pt-10 pb-8">
          <p className="font-serif text-[clamp(3.2rem,13.5vw,13rem)] font-light leading-[0.82] tracking-[-0.04em] text-[#F4F1EA] uppercase select-none">
            {modelData.identity.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <p className="micro-label text-[10px] text-[#A8A29E]">
            © 2026 {modelData.identity.name} • TALENT ARCHIVE
          </p>

          <button
            type="button"
            onClick={() => onNavigate?.('#hero')}
            className="micro-label inline-flex min-h-[40px] items-center gap-2 border border-white/20 px-4 py-2 text-[10px] text-[#F4F1EA] transition-colors hover:border-[#C8B69E] hover:text-[#C8B69E]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
