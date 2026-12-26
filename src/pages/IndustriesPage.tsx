import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PageBanner, type PageRoute } from '../components/PageBanner';
import Reveal from '../components/Reveal';
import { INDUSTRIES } from '../data/packagingData';

interface IndustriesPageProps {
  initialIndustryId?: string;
  onNavigate: (route: PageRoute) => void;
}

export function IndustriesPage({
  initialIndustryId,
  onNavigate,
}: IndustriesPageProps) {
  const [activeId, setActiveId] = useState(
    initialIndustryId || INDUSTRIES[0].id
  );

  useEffect(() => {
    if (initialIndustryId) {
      setActiveId(initialIndustryId);
    }
  }, [initialIndustryId]);

  const activeIndustry =
    INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0];

  const inspectIndustry = (id: string) => {
    setActiveId(id);
    document
      .getElementById('sector-explorer')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageBanner
        breadcrumb="Industries"
        eyebrow="Industries We Serve"
        title="Sector-specific packaging engineered for compliance."
        description="Dedicated print, barrier, security, and transit solutions tailored for Food & Beverages, Pharmaceuticals, FMCG, Agriculture, and heavy Industrial sectors."
        onGoHome={() => onNavigate('/')}
        actionLabel="Discuss Your Sector"
        onAction={() => onNavigate('/contact')}
      />

      {/* Interactive Sector Explorer */}
      <section id="sector-explorer" className="bg-[#003E53] py-14 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              role="tablist"
              aria-label="Industries served"
              className="flex flex-col divide-y divide-white/20 border-y border-white/20 lg:col-span-4"
            >
              {INDUSTRIES.map((industry, idx) => {
                const active = industry.id === activeIndustry.id;
                return (
                  <button
                    key={industry.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveId(industry.id)}
                    className={`group relative flex min-h-14 items-center justify-between px-4 py-4 text-left transition-colors duration-150 ${
                      active
                        ? 'text-[#7CEBF5]'
                        : 'text-[#EDF5F7]/80 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="industry-active"
                        className="absolute inset-0 bg-[#2A4A56]"
                        transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                      />
                    )}
                    <span className="relative flex items-center gap-3.5">
                      <span className="font-display text-xs font-semibold tabular-nums text-[#7CEBF5]/75">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-base font-bold">
                        {industry.name}
                      </span>
                    </span>
                    <ArrowRight
                      className={`relative h-4 w-4 shrink-0 transition-transform duration-200 ${
                        active
                          ? 'translate-x-0.5 text-[#7CEBF5]'
                          : 'text-[#7CEBF5]/35 group-hover:translate-x-0.5 group-hover:text-[#7CEBF5]'
                      }`}
                    />
                  </button>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/25 bg-[#2A4A56] p-5 sm:p-10 lg:col-span-8"
            >
              <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex flex-1 flex-col justify-between"
              >
              <div>
                <p className="text-xs font-medium text-[#7CEBF5]">
                  {activeIndustry.compliance}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {activeIndustry.name}
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#EDF5F7]/85">
                  {activeIndustry.summary}
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {activeIndustry.solutions.map((sol, idx) => (
                    <motion.div
                      key={sol}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.1 + idx * 0.08 }}
                      className="flex items-start gap-2.5 border-t border-white/15 pt-3 text-sm leading-relaxed text-[#EDF5F7]/90"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7CEBF5]" />
                      <span>{sol}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-6 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-8">
                  {activeIndustry.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-xs text-[#DDF2F5]/75">{m.label}</p>
                      <p className="mt-0.5 font-display text-base font-bold text-[#7CEBF5] tabular-nums">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap min-h-11 w-full rounded-md bg-[#17DBEC] px-5 py-2.5 text-sm font-semibold text-[#003E53] transition-all hover:-translate-y-0.5 hover:bg-[#7CEBF5] sm:w-auto"
                >
                  Enquire for {activeIndustry.name.split(' ')[0]}
                </button>
              </div>
              </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* All Sectors Quick Comparison Grid */}
      <section className="bg-[#F4F8F9] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0D2B36] sm:text-3xl">
            All industries at a glance
          </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, idx) => (
              <Reveal key={ind.id} delay={idx * 0.08}>
              <div
                className="flex h-full flex-col justify-between rounded-xl border border-[#D1E0E4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#008B9E]/60 hover:shadow-md"
              >
                <div>
                  <p className="text-xs font-medium text-[#003E53]">
                    {ind.compliance}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#0D2B36]">
                    {ind.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B6470]">
                    {ind.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => inspectIndustry(ind.id)}
                  className="group mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#003E53] hover:text-[#003E53]"
                >
                  Inspect specifications
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}