import { modelData } from '../data/modelData';

/**
 * Infinite smooth typographic ticker highlighting global publications and fashion houses.
 */
export default function PressMarquee() {
  const items = [...modelData.pressMarquee, ...modelData.pressMarquee];

  return (
    <section
      aria-label="Featured Publications and Clients"
      className="marquee-wrapper overflow-hidden border-y border-white/12 bg-[#09090B] py-5 md:py-6"
    >
      <div className="animate-marquee flex items-center">
        {items.map((item, index) => (
          <div key={`${item.name}-${index}`} className="flex items-center">
            <span
              className={`px-7 text-xl tracking-[0.14em] text-[#F4F1EA]/65 transition-colors hover:text-[#C8B69E] md:px-10 md:text-2xl ${
                item.style === 'serif'
                  ? 'font-serif font-normal italic'
                  : 'font-sans text-sm font-medium tracking-[0.28em] md:text-base'
              }`}
            >
              {item.name}
            </span>
            <span aria-hidden="true" className="text-xs text-[#C8B69E]/45">
              •
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
