import { ArrowRight, Gift } from 'lucide-react';

interface CorporateGiftingBandProps {
  onEnquire: (productTitle: string) => void;
}

export function CorporateGiftingBand({ onEnquire }: CorporateGiftingBandProps) {
  return (
    <section className="border-t border-[#D1E0E4] bg-[#F4F8F9] py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-white/35 bg-[#2A4A56] text-white lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#7CEBF5] sm:text-sm">
              <Gift className="h-4 w-4 shrink-0 text-[#7CEBF5]" />
              <span>Corporate Gifting Division</span>
            </div>

            <h2 className="text-balance mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Bespoke rigid boxes &amp; festive gifting campaigns
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EDF5F7]/85 sm:mt-4 sm:text-[15px]">
              We execute 18+ corporate gifting packaging campaigns every month —
              custom Kappa-board magnetic boxes, foil-stamped sleeves, velvet or
              molded-pulp inserts, and consolidated kit packing built to elevate
              client and employee unboxing.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/20 pt-5 sm:mt-7 sm:gap-6 sm:pt-6">
              <div>
                <p className="font-display text-lg font-bold text-[#7CEBF5] tabular-nums sm:text-2xl">
                  18+
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#DDF2F5]/80 sm:text-xs">Campaigns / mo</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#7CEBF5] tabular-nums sm:text-2xl">
                  300
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#DDF2F5]/80 sm:text-xs">Min. set MOQ</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#7CEBF5] tabular-nums sm:text-2xl">
                  10–14
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#DDF2F5]/80 sm:text-xs">Days lead time</p>
              </div>
            </div>

            <div className="mt-7 sm:mt-8">
              <button
                type="button"
                onClick={() => onEnquire('Custom Rigid & Corporate Gift Boxes')}
                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#17DBEC] px-6 py-3 text-sm font-semibold text-[#003E53] transition-colors hover:bg-[#7CEBF5] sm:w-auto"
              >
                Plan a Gifting Campaign
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-[#002D3C] lg:col-span-5">
            <div className="flex flex-1 items-center justify-center p-5 sm:p-8">
              <div className="w-full overflow-hidden rounded-xl border border-white/25 bg-[#003E53]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2A4A56]">
                  <img
                    src="/assets/aistudio/img5_60f48980.jpg"
                    alt="Bespoke rigid corporate gift boxes with insulated bottles, mugs, bamboo notebooks, and custom foam inserts"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="border-t border-white/20 bg-[#2A4A56] px-4 py-3.5 sm:px-5 sm:py-4">
                  <p className="text-xs font-medium text-[#7CEBF5]">
                    Signature Specification
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                    1.5–3 mm Virgin Greyboard · Metallic Cyan Foil · EVA / Pulp Insert
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
