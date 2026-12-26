import { motion } from 'motion/react';
import { ArrowRight, Headset, Lock, ShieldCheck, Truck } from 'lucide-react';
import { PageBanner, type PageRoute } from '../components/PageBanner';
import Reveal from '../components/Reveal';

const CLIENTS = [
  'Unlocking Soon', 'Unlocking Soon', 'Unlocking Soon', 'Unlocking Soon',
  'Unlocking Soon', 'Unlocking Soon', 'Unlocking Soon', 'Unlocking Soon',
  'Unlocking Soon', 'Unlocking Soon', 'Unlocking Soon', 'Unlocking Soon',
];

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Proven Quality',
    text: 'Consistent print quality, strong board grades and strict checking on every batch we dispatch.',
  },
  {
    icon: Truck,
    title: 'Scalable Capacity',
    text: 'From small trial runs to large monthly volumes, our lines scale with your demand.',
  },
  {
    icon: Headset,
    title: 'Dedicated Support',
    text: 'One point of contact for design, sampling, production updates and dispatch.',
  },
];

function LogoRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <motion.div
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
        className="flex w-max gap-4 pr-4"
      >
        {doubled.map((name, i) => (
          <div
            key={i}
            className="flex h-28 w-56 shrink-0 items-center justify-center rounded-lg border border-[#E0ECEF] bg-white px-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <span className="flex flex-col items-center gap-2">
              <Lock className="h-5 w-5 text-[#17DBEC]" />
              <span className="font-display text-base font-bold tracking-wide text-[#94A3B8]">
                {name}
              </span>
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

interface ClientsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ClientsPage({ onNavigate }: ClientsPageProps) {
  return (
    <div>
      <PageBanner
        breadcrumb="Clients"
        eyebrow="Trusted Partnerships"
        title="Our Clients"
        description="Brands across pharma, food, FMCG and e-commerce trust SetuzPackaging for boxes that protect their product and sell on the shelf."
        onGoHome={() => onNavigate('/')}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-[#003E53] lg:text-4xl">
            Our Valued Partners
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#475569]">
            We are proud to work with growing brands that value quality packaging.
          </p>
        </div>
        </Reveal>

        <Reveal delay={0.15}>
        <div className="mt-10 space-y-4">
          <LogoRow items={CLIENTS.slice(0, 6)} />
          <LogoRow items={CLIENTS.slice(6)} reverse />
        </div>
        </Reveal>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <h2 className="text-center font-display text-3xl font-bold text-[#003E53] lg:text-4xl">
            Why Brands Choose Setuz
          </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REASONS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.12}>
              <div
                className="group h-full rounded-lg border border-[#E0ECEF] bg-[#F4F8F9] p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#003E53] text-[#17DBEC] transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#003E53]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {item.text}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#003E53] py-14 text-center text-white lg:py-16">
        <Reveal>
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="font-display text-3xl font-bold lg:text-4xl">
            Join Our Growing Client Family
          </h2>
          <p className="mt-3 text-base text-[#DDF2F5]/85">
            Tell us about your product and we will suggest the right box, board and print finish.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="group mt-7 inline-flex items-center gap-2 rounded-md bg-[#17DBEC] px-7 py-3.5 text-sm font-semibold text-[#003E53] transition-all hover:-translate-y-0.5 hover:bg-[#7CEBF5]"
          >
            Start a Conversation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
        </Reveal>
      </section>
    </div>
  );
}