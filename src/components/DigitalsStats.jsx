import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, CheckCircle2, Mail, Phone } from 'lucide-react';
import { modelData } from '../data/modelData';
import EditorialImage from './EditorialImage';

/**
 * Dedicated Digitals / Polaroids & Interactive Measurements Studio (Warm Parchment).
 * Sticky left specifications column with live CM / INCHES toggle + Comp Card modal CTA;
 * scrollable right column presenting unretouched natural-light casting digitals.
 */
export default function DigitalsStats({ onOpenCompCard, onSelectPhoto }) {
  const [unit, setUnit] = useState('cm');

  return (
    <section
      id="digitals"
      aria-labelledby="digitals-heading"
      className="bg-[#F4F1EA] px-5 py-24 text-[#141413] md:px-10 md:py-36"
    >
      <div id="stats-comp" className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Measurements & Agency Column */}
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#141413]/12 pb-6">
              <div>
                <p className="micro-label mb-2 text-[#52504B]">04 — CASTING DIGITALS &amp; SPECS</p>
                <h2
                  id="digitals-heading"
                  className="editorial-section-title font-light text-[#141413]"
                >
                  <span className="italic">Raw</span>{' '}
                  <span className="uppercase">Digitals</span>
                </h2>
              </div>

              {/* CM / INCHES animated unit switch */}
              <div
                role="group"
                aria-label="Measurement Unit Toggle"
                className="inline-flex items-center border border-[#141413]/20 bg-[#ECE7DC] p-1"
              >
                {['cm', 'imperial'].map((mode) => {
                  const active = unit === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setUnit(mode)}
                      className={`micro-label relative min-h-[38px] px-3.5 py-1.5 text-[10px] transition-colors ${
                        active ? 'text-[#F4F1EA]' : 'text-[#141413]/75 hover:text-[#141413]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="unit-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 bg-[#141413]"
                        />
                      )}
                      <span className="relative z-10">{mode === 'cm' ? 'CM / EU' : 'INCHES / US'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Structured Measurements Table */}
            <dl className="mt-6 divide-y divide-[#141413]/12 border-b border-[#141413]/12">
              {modelData.measurements.map((row) => (
                <div key={row.id} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="micro-label text-[10px] text-[#52504B]">{row.label}</dt>
                  <dd className="text-right font-sans text-sm font-medium tracking-wide text-[#141413] tabular-nums">
                    {unit === 'cm' ? row.cm : row.imperial}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Comp Card CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenCompCard}
                className="micro-label inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-[#141413] px-6 py-3.5 text-[#F4F1EA] transition-colors hover:bg-[#2a2926]"
              >
                <Download className="h-4 w-4 text-[#C8B69E]" aria-hidden="true" />
                <span>Preview &amp; Download Comp Card</span>
              </button>
            </div>

            {/* Representation Contacts */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#141413]/12 pt-8 sm:grid-cols-2">
              <div>
                <p className="micro-label text-[10px] text-[#52504B]">
                  {modelData.representation.motherAgency.label}
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-[#141413]">
                  {modelData.representation.motherAgency.name}
                </p>
                <p className="mt-0.5 text-xs text-[#52504B]">
                  {modelData.representation.motherAgency.cities}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#141413]/85">
                  <Phone className="h-3 w-3 text-[#141413]/60" aria-hidden="true" />
                  <span>{modelData.representation.motherAgency.phone}</span>
                </p>
              </div>

              <div>
                <p className="micro-label text-[10px] text-[#52504B]">
                  {modelData.representation.international.label}
                </p>
                <p className="mt-1.5 font-serif text-xl font-medium text-[#141413]">
                  {modelData.representation.international.name}
                </p>
                <p className="mt-0.5 text-xs text-[#52504B]">
                  {modelData.representation.international.cities}
                </p>
                <a
                  href={`mailto:${modelData.representation.directEmail}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#141413] underline decoration-[#141413]/30 underline-offset-4 hover:decoration-[#141413]"
                >
                  <Mail className="h-3 w-3" aria-hidden="true" />
                  <span>{modelData.representation.directEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Scrollable Unretouched Polaroids Grid */}
          <div className="lg:col-span-7">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#141413]/12 pb-6">
              <div className="flex items-center gap-2 text-xs text-[#141413]/85">
                <CheckCircle2 className="h-4 w-4 text-[#141413]" aria-hidden="true" />
                <span>Unretouched daylight casting digitals — zero beauty filters</span>
              </div>
              <span className="micro-label border border-[#141413]/20 px-3 py-1 text-[10px] text-[#141413]">
                {modelData.digitalsUpdatedAt}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
              {modelData.digitals.map((polaroid) => (
                <article key={polaroid.id} className="group">
                  <button
                    type="button"
                    data-cursor="INSPECT"
                    onClick={() =>
                      onSelectPhoto?.({
                        id: polaroid.id,
                        title: `${polaroid.code} — ${polaroid.title}`,
                        category: 'Editorial',
                        client: 'Casting Digitals (Unretouched)',
                        photographer: 'Natural Studio Polaroid',
                        stylist: 'Minimal Casting Kit',
                        location: 'Mumbai / Milan',
                        year: 'Nov 2026',
                        image: polaroid.image,
                        objectPosition: polaroid.objectPosition,
                      })
                    }
                    className="block w-full overflow-hidden border border-[#141413]/15 bg-[#E7E1D4] text-left"
                  >
                    <EditorialImage
                      src={polaroid.image}
                      alt={`${polaroid.code} ${polaroid.title}`}
                      objectPosition={polaroid.objectPosition}
                      theme="parchment"
                      className="aspect-[3/4] w-full"
                    />
                  </button>
                  <div className="mt-3 flex items-baseline justify-between border-b border-[#141413]/12 pb-2.5">
                    <span className="micro-label text-[10px] text-[#141413]">{polaroid.code}</span>
                    <span className="micro-label text-[10px] text-[#52504B]">
                      {modelData.digitalsUpdatedAt}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#52504B]">{polaroid.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
