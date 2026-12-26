import { useState } from 'react';
import { motion } from 'motion/react';
import { Package, ShieldCheck } from 'lucide-react';
import { PageBanner, type PageRoute } from '../components/PageBanner';
import Reveal from '../components/Reveal';
import { CAPACITY_STATS, MACHINES } from '../data/packagingData';

const QA_CHECKS = [
  {
    title: 'Color Calibration',
    detail: 'Spectrophotometer Delta-E < 1.5 verification against approved Pantone master proofs.',
  },
  {
    title: 'Board Strength Testing',
    detail: 'Burst-Factor (BF), Edge Crush (ECT), and GSM verification on corrugated lots.',
  },
  {
    title: 'Ink & Barrier Safety',
    detail: 'Low-migration FSSAI-compliant inks and OTR/WVTR checks on flexible food films.',
  },
  {
    title: 'HMI Batch Traceability',
    detail: 'Closed-loop web alignment and digital registration logs across every automated run.',
  },
];

interface InfrastructurePageProps {
  onNavigate: (route: PageRoute) => void;
}

export function InfrastructurePage({ onNavigate }: InfrastructurePageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      <PageBanner
        breadcrumb="Infrastructure"
        eyebrow="Our Scale & Machinery"
        title="Automated lines engineered for volume & precision."
        description="Powered by dual 6-color printing presses, RK & Multitec lines, online rotary punching at 60 mtrs/min, hologram transfer systems, and closed-loop HMI controls."
        onGoHome={() => onNavigate('/')}
        actionLabel="Schedule Plant Discussion"
        onAction={() => onNavigate('/contact')}
      />

      {/* Scale KPI Strip */}
      <section className="border-b border-white/25 bg-[#003E53] py-10 text-white">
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

      {/* Facility Photo & Machine Schedule */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex flex-col lg:col-span-6"
            >
              <div className="group relative min-h-[220px] sm:min-h-[320px] flex-1 overflow-hidden rounded-xl bg-[#2A4A56]">
                {!imgFailed ? (
                  <motion.img
                    src="/src/assets/images/facility_teal_press_1798046778416.jpg"
                    alt="SetuzPackaging automated 6-color flexographic and offset printing floor"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    initial={{ scale: 1.12 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-10 text-center text-[#7CEBF5]">
                    <Package className="h-12 w-12" />
                    <p className="mt-3 font-display text-lg font-bold">
                      Automated Production Floor
                    </p>
                  </div>
                )}
              </div>
              <p className="mt-3 text-xs text-[#4B6470]">
                Clean epoxy manufacturing floor with automated 6-color flexo/offset press line and raw board staging.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-sm font-semibold tracking-wide text-[#003E53]">
                Equipment Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0D2B36]">
                Machinery powering our output
              </h2>
              <div className="mt-8 border-t border-[#D1E0E4]">
                {MACHINES.map((machine, idx) => (
                  <motion.div
                    key={machine.id}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.1 }}
                    className="border-b border-[#D1E0E4] py-4 transition-colors hover:bg-[#F4F8F9]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#0D2B36]">
                        {machine.name}
                      </h3>
                      <span className="text-xs font-semibold tabular-nums text-[#003E53]">
                        {machine.spec}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#4B6470]">{machine.benefit}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="border-t border-[#D1E0E4] bg-[#F4F8F9] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide text-[#003E53]">
              Quality Assurance
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0D2B36]">
              Verified prior to every dispatch
            </h2>
          </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {QA_CHECKS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.12}>
              <div
                className="group h-full rounded-xl border border-[#D1E0E4] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#008B9E]/60 hover:shadow-md"
              >
                <ShieldCheck className="h-5 w-5 text-[#003E53] transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 font-display text-base font-bold text-[#0D2B36]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B6470]">
                  {item.detail}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}