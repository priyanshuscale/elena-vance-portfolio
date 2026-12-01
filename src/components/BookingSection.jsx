import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowUpRight, RotateCcw } from 'lucide-react';
import { modelData } from '../data/modelData';

/**
 * Direct Booking & Casting Inquiry Conversion Engine.
 * Client-side interactive state producing a luxury booking reference receipt.
 */
export default function BookingSection({ preselectedType }) {
  const [shootType, setShootType] = useState(modelData.shootTypes[0]);
  const [form, setForm] = useState({
    brandName: '',
    email: '',
    dates: '',
    city: '',
    usage: '',
    brief: '',
  });
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (!preselectedType) return;
    const match = modelData.shootTypes.find((type) =>
      type.toLowerCase().includes(preselectedType.toLowerCase())
    );
    if (match) setShootType(match);
  }, [preselectedType]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.brandName.trim() || !form.email.trim() || !form.dates.trim()) {
      setError('Please provide Brand / Agency Name, Contact Email, and Preferred Shoot Dates.');
      return;
    }

    const code = `EV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      reference: code,
      shootType,
      ...form,
      city: form.city.trim() || 'To be confirmed',
      usage: form.usage.trim() || 'Standard Digital & Print',
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    });
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="border-t border-white/12 bg-[#09090B] px-5 py-24 text-[#F4F1EA] md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative & Direct Desk */}
          <div className="lg:col-span-5">
            <p className="micro-label mb-3 text-[#C8B69E]">06 — CASTING &amp; BOOKINGS DESK</p>
            <h2 id="booking-heading" className="editorial-section-title font-light text-[#F4F1EA]">
              <span className="italic text-[#C8B69E]">Reserve</span>{' '}
              <span className="uppercase">Call Sheet</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-relaxed text-[#A8A29E]">
              Replace scattered DMs with a structured booking desk. Casting directors, creative
              producers, and luxury houses receive same-day availability holds and rate cards.
            </p>

            <div className="mt-10 space-y-6 border-t border-white/12 pt-8">
              <div>
                <p className="micro-label text-[10px] text-[#C8B69E]">DIRECT BOOKINGS DESK</p>
                <a
                  href={`mailto:${modelData.representation.directEmail}`}
                  className="mt-1.5 inline-block font-serif text-2xl font-light text-[#F4F1EA] underline decoration-white/20 underline-offset-4 hover:text-[#C8B69E]"
                >
                  {modelData.representation.directEmail}
                </a>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="micro-label text-[10px] text-[#A8A29E]">MUMBAI / MILAN</p>
                  <p className="mt-1 text-sm text-[#F4F1EA]">
                    {modelData.representation.motherAgency.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A8A29E]">
                    {modelData.representation.motherAgency.agent}
                  </p>
                </div>
                <div>
                  <p className="micro-label text-[10px] text-[#A8A29E]">DUBAI / PARIS</p>
                  <p className="mt-1 text-sm text-[#F4F1EA]">
                    {modelData.representation.international.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A8A29E]">
                    {modelData.representation.international.agent}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Booking Form or Confirmation Receipt */}
          <div className="lg:col-span-7">
            {receipt ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-[#C8B69E]/45 bg-[#101014] p-6 md:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8B69E] text-[#09090B]">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="micro-label text-[10px] text-[#C8B69E]">
                        BOOKING HOLD RECEIVED
                      </p>
                      <h3 className="font-serif text-3xl font-light text-[#F4F1EA]">
                        Call Sheet Logged
                      </h3>
                    </div>
                  </div>
                  <span className="micro-label border border-[#C8B69E]/40 px-3 py-1.5 text-[#C8B69E]">
                    REF #{receipt.reference}
                  </span>
                </div>

                <dl className="mt-6 divide-y divide-white/10">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="micro-label text-[10px] text-[#A8A29E]">Commission Type</dt>
                    <dd className="text-sm text-[#F4F1EA]">{receipt.shootType}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="micro-label text-[10px] text-[#A8A29E]">Brand / Agency</dt>
                    <dd className="text-sm text-[#F4F1EA]">{receipt.brandName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="micro-label text-[10px] text-[#A8A29E]">Dates &amp; City</dt>
                    <dd className="text-sm text-[#F4F1EA]">
                      {receipt.dates} — {receipt.city}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="micro-label text-[10px] text-[#A8A29E]">Usage Rights</dt>
                    <dd className="text-sm text-[#F4F1EA]">{receipt.usage}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="micro-label text-[10px] text-[#A8A29E]">Contact Email</dt>
                    <dd className="text-sm text-[#F4F1EA]">{receipt.email}</dd>
                  </div>
                  {receipt.brief && (
                    <div className="py-3">
                      <dt className="micro-label text-[10px] text-[#A8A29E]">Creative Notes</dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-[#F4F1EA]/85">
                        {receipt.brief}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                  <p className="text-xs text-[#A8A29E]">
                    Confirmation logged on {receipt.submittedAt}. Representation desk responds within
                    4 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="micro-label inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 text-[#F4F1EA] hover:border-[#C8B69E] hover:text-[#C8B69E]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>New Booking Inquiry</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-white/12 bg-[#0d0d10] p-6 md:p-10"
              >
                {/* Shoot Type Selector Pills */}
                <div>
                  <span className="micro-label block text-[10px] text-[#C8B69E]">
                    01 / SELECT COMMISSION TYPE
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {modelData.shootTypes.map((type) => {
                      const active = shootType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setShootType(type)}
                          className={`micro-label min-h-[42px] rounded-full border px-4 py-2 text-[10px] transition-colors ${
                            active
                              ? 'border-[#C8B69E] bg-[#C8B69E] text-[#09090B]'
                              : 'border-white/18 text-[#F4F1EA]/80 hover:border-[#C8B69E]/60'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Form Inputs */}
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="brandName"
                      className="micro-label block text-[10px] text-[#A8A29E]"
                    >
                      Brand / Production House *
                    </label>
                    <input
                      id="brandName"
                      type="text"
                      required
                      value={form.brandName}
                      onChange={(e) => handleChange('brandName', e.target.value)}
                      placeholder="e.g. Atelier Noir / Vogue Studio"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-white/30 focus:border-[#C8B69E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="micro-label block text-[10px] text-[#A8A29E]">
                      Producer / Casting Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="casting@maison.com"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-white/30 focus:border-[#C8B69E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="dates" className="micro-label block text-[10px] text-[#A8A29E]">
                      Project Dates *
                    </label>
                    <input
                      id="dates"
                      type="text"
                      required
                      value={form.dates}
                      onChange={(e) => handleChange('dates', e.target.value)}
                      placeholder="e.g. 14–16 Dec 2026"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-white/30 focus:border-[#C8B69E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="city" className="micro-label block text-[10px] text-[#A8A29E]">
                      Shoot City
                    </label>
                    <input
                      id="city"
                      type="text"
                      value={form.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder="Milan / Mumbai / Dubai"
                      className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-white/30 focus:border-[#C8B69E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="usage" className="micro-label block text-[10px] text-[#A8A29E]">
                    Usage Rights &amp; Term
                  </label>
                  <input
                    id="usage"
                    type="text"
                    value={form.usage}
                    onChange={(e) => handleChange('usage', e.target.value)}
                    placeholder="e.g. Global Digital + Print • 12 Months"
                    className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-white/30 focus:border-[#C8B69E] focus:outline-none"
                  />
                </div>

                <div className="mt-6">
                  <label htmlFor="brief" className="micro-label block text-[10px] text-[#A8A29E]">
                    Creative Brief &amp; Wardrobe Notes
                  </label>
                  <textarea
                    id="brief"
                    rows={3}
                    value={form.brief}
                    onChange={(e) => handleChange('brief', e.target.value)}
                    placeholder="Share concept direction, call time expectations, or travel requirements..."
                    className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F4F1EA] placeholder:text-white/30 focus:border-[#C8B69E] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="mt-4 text-xs text-[#E8A39A]">
                    {error}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <span className="micro-label text-[10px] text-[#A8A29E]">
                    Direct Option Hold — Zero Middleman Delay
                  </span>
                  <button
                    type="submit"
                    className="micro-label inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#C8B69E] px-8 py-3 text-[#09090B] transition-colors hover:bg-[#dacab4] active:scale-[0.98]"
                  >
                    <span>Submit Booking Request</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
