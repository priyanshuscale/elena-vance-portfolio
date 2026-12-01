import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X, Mail, MapPin } from 'lucide-react';
import { modelData } from '../data/modelData';

/**
 * Interactive 2-Sided Digital Comp Card (Z-Card) Modal with @media print PDF export.
 */
export default function CompCardModal({ open, onClose }) {
  const closeRef = useRef(null);
  const [unit, setUnit] = useState('cm');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="comp-card-print-root"
          role="dialog"
          aria-modal="true"
          aria-label="Digital Comp Card Preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
          className="fixed inset-0 z-[105] overflow-y-auto bg-[#09090B]/92 px-4 py-8 backdrop-blur-lg md:px-10 md:py-12"
        >
          <div className="mx-auto max-w-5xl">
            {/* Modal toolbar (hidden on print) */}
            <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 text-[#F4F1EA]">
              <div>
                <p className="micro-label text-[#C8B69E]">DIGITAL Z-CARD • PRINT READY</p>
                <p className="mt-1 font-serif text-2xl font-light">
                  {modelData.identity.name} — Composite Sheet
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex border border-white/20 p-1">
                  <button
                    type="button"
                    onClick={() => setUnit('cm')}
                    className={`micro-label px-3 py-1.5 text-[10px] ${
                      unit === 'cm' ? 'bg-[#C8B69E] text-[#09090B]' : 'text-white/75'
                    }`}
                  >
                    CM / EU
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnit('imperial')}
                    className={`micro-label px-3 py-1.5 text-[10px] ${
                      unit === 'imperial' ? 'bg-[#C8B69E] text-[#09090B]' : 'text-white/75'
                    }`}
                  >
                    IN / US
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="micro-label inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C8B69E] px-5 py-2.5 text-[#09090B] transition-colors hover:bg-[#dacab4]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Download / Print PDF</span>
                </button>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close Comp Card Modal"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[#F4F1EA] hover:border-[#C8B69E] hover:text-[#C8B69E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 2-Sided Luxury Editorial Comp Card Sheet */}
            <div
              id="comp-card-print-sheet"
              className="grid grid-cols-1 gap-8 bg-[#F4F1EA] p-6 text-[#141413] shadow-2xl md:grid-cols-2 md:p-10"
            >
              {/* SIDE A: FRONT COVER */}
              <div className="flex flex-col justify-between border border-[#141413]/15 p-5">
                <div className="mb-4 flex items-baseline justify-between border-b border-[#141413]/15 pb-3">
                  <span className="micro-label text-[10px] text-[#52504B]">FRONT • COMPOSITE</span>
                  <span className="micro-label text-[10px] text-[#52504B]">
                    {modelData.digitalsUpdatedAt}
                  </span>
                </div>

                <div className="aspect-[3/4] w-full overflow-hidden bg-[#141413]">
                  <img
                    src={modelData.identity.heroPortrait}
                    alt={`${modelData.identity.name} Cover Plate`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-5 flex items-end justify-between border-t border-[#141413]/15 pt-4">
                  <div>
                    <h3 className="font-serif text-4xl font-normal tracking-[-0.02em] text-[#141413]">
                      {modelData.identity.name}
                    </h3>
                    <p className="micro-label mt-1 text-[10px] text-[#52504B]">
                      {modelData.identity.role}
                    </p>
                  </div>
                  <span className="micro-label text-[10px] text-[#141413]">
                    {modelData.representation.motherAgency.name}
                  </span>
                </div>
              </div>

              {/* SIDE B: BACK GRID + STATS + REPRESENTATION */}
              <div className="print-break-before flex flex-col justify-between border border-[#141413]/15 p-5">
                <div>
                  <div className="mb-4 flex items-baseline justify-between border-b border-[#141413]/15 pb-3">
                    <span className="micro-label text-[10px] text-[#52504B]">
                      VERSO • TEARSHEETS &amp; STATS
                    </span>
                    <span className="micro-label text-[10px] text-[#52504B]">
                      MUMBAI • MILAN • DUBAI
                    </span>
                  </div>

                  {/* 4-Photo Back Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {modelData.compCardBackPhotos.map((photo) => (
                      <div key={photo.caption} className="overflow-hidden border border-[#141413]/12">
                        <div className="aspect-[3/4] overflow-hidden bg-[#E7E1D4]">
                          <img
                            src={photo.image}
                            alt={photo.caption}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <p className="micro-label bg-[#ECE7DC] px-2 py-1.5 text-[9px] text-[#141413]">
                          {photo.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compact Spec Grid */}
                <div className="mt-5 border-t border-[#141413]/15 pt-4">
                  <div className="grid grid-cols-3 gap-x-4 gap-y-2.5 border-b border-[#141413]/12 pb-4">
                    {modelData.measurements.slice(0, 9).map((spec) => (
                      <div key={spec.id}>
                        <p className="micro-label text-[9px] text-[#52504B]">{spec.label}</p>
                        <p className="mt-0.5 text-xs font-medium text-[#141413]">
                          {unit === 'cm' ? spec.cm : spec.imperial}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Representation & Direct Contact */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#141413]">
                    <div>
                      <p className="font-serif text-base font-medium">
                        {modelData.representation.motherAgency.name} /{' '}
                        {modelData.representation.international.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#52504B]">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        <span>Mumbai • Milan • Paris • Dubai</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="inline-flex items-center gap-1.5 font-medium">
                        <Mail className="h-3 w-3" aria-hidden="true" />
                        <span>{modelData.representation.directEmail}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#52504B]">
                        {modelData.representation.motherAgency.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
