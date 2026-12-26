import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { PageBanner, type PageRoute } from '../components/PageBanner';
import Reveal from '../components/Reveal';
import {
  CAPACITY_STATS,
  PROCESS_STEPS,
  TESTIMONIALS,
  WHY_CHOOSE_PILLARS,
} from '../data/packagingData';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <>
      <PageBanner
        breadcrumb="About Us"
        eyebrow="About SetuzPackaging"
        title="From concept to creation — built for lasting trust."
        description="Inspired by the strength and precision of a bridge, SetuzPackaging partners with food, pharma, FMCG, agriculture, and industrial brands for dependable end-to-end printing and packaging."
        onGoHome={() => onNavigate('/')}
        actionLabel="Explore Infrastructure"
        onAction={() => onNavigate('/infrastructure')}
      />

      {/* Heritage & Story */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/30 bg-[#003E53] p-6 text-white sm:p-10">
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 80% 15%, rgba(23,219,236,0.26), transparent 52%)',
                  }}
                />
                <div className="relative">
                  <BrandLogo size="xl" />
                  <h2 className="mt-6 font-display text-2xl font-bold text-white">
                    Setuz<span className="text-[#7CEBF5]">Packaging</span>
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#7CEBF5]">
                    From Concept to Creation
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-[#EDF5F7]/85">
                    Our name reflects our mission — bridging structural packaging
                    engineering with refined visual craft so every box, carton,
                    pouch, and label arrives safe, compliant, and shelf-ready.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/20 pt-5 text-xs text-[#7CEBF5]">
                    <span>ISO 9001 Quality Process</span>
                    <span aria-hidden="true">·</span>
                    <span>FSSAI Compliant</span>
                    <span aria-hidden="true">·</span>
                    <span>Pan-India Delivery</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-semibold tracking-wide text-[#003E53]">
                Why Choose Us
              </p>
              <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-[#0D2B36]">
                Four commitments behind every production run
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                  <Reveal key={pillar.id} delay={0.15 + idx * 0.12}>
                  <div className="border-t border-[#D1E0E4] pt-4">
                    <span className="font-display text-xs font-bold tabular-nums text-[#003E53]">
                      {pillar.number}
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0D2B36]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B6470]">
                      {pillar.description}
                    </p>
                  </div>
                  </Reveal>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scale Band */}
      <section className="border-y border-white/25 bg-[#2A4A56] py-12 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {CAPACITY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="border-white/15 px-3 py-4 odd:border-r odd:pl-0 even:pl-4 [&:nth-child(-n+2)]:border-b sm:px-6 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <p className="font-display text-2xl font-bold text-[#7CEBF5] tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-white">{stat.unit}</p>
              <p className="mt-0.5 text-xs text-[#DDF2F5]/80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-[#F4F8F9] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide text-[#003E53]">
              How We Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0D2B36]">
              From brief to dispatch in four stages
            </h2>
          </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.18, ease: 'easeOut' }}
                className="group flex flex-col pt-5"
              >
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.18 }}
                  className="mb-5 block h-0.5 origin-left bg-[#003E53]"
                />
                <span className="font-display text-3xl font-bold tabular-nums text-[#008B9E] transition-transform duration-300 group-hover:-translate-y-1">
                  {step.number}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0D2B36]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B6470]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-[#D1E0E4] bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#003E53]">
                Client Perspectives
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0D2B36] sm:text-3xl">
                Proven reliability across industries
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex w-fit items-center gap-2 rounded-md bg-[#003E53] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2A4A56]"
            >
              Work with us
              <ArrowRight className="h-4 w-4 text-[#7CEBF5]" />
            </button>
          </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.12}>
              <blockquote
                className="flex h-full flex-col justify-between rounded-xl border border-[#D1E0E4] bg-[#F4F8F9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-sm leading-relaxed text-[#0D2B36]">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-[#D1E0E4] pt-4">
                  <p className="font-display text-sm font-bold text-[#003E53]">
                    {item.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B6470]">
                    {item.role} · {item.company}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#003E53]">
                    {item.sector}
                  </p>
                </footer>
              </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}