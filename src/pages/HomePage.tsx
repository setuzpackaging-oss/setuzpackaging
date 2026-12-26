import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { CorporateGiftingBand } from '../components/CorporateGiftingBand';
import type { PageRoute } from '../components/PageBanner';
import Reveal from '../components/Reveal';
import {
  CAPACITY_STATS,
  HERO_SLIDES,
  INDUSTRIES,
  PRODUCTS,
  TESTIMONIALS,
  type ProductItem,
} from '../data/packagingData';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: { industryId?: string; quoteProduct?: string }) => void;
  onSelectProduct: (product: ProductItem) => void;
}

const SLIDE_ROUTES: Record<string, PageRoute> = {
  '#contact': '/contact',
  '#products': '/products',
  '#infrastructure': '/infrastructure',
};

export function HomePage({ onNavigate, onSelectProduct }: HomePageProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (heroPaused) return;
    const timer = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroPaused]);

  const activeSlide = HERO_SLIDES[heroIndex];
  const featuredProducts = PRODUCTS.filter((p) => p.image).slice(0, 4);

  return (
    <>
      {/* 1. HERO CAROUSEL */}
      <section
        className="relative overflow-hidden bg-[#2A4A56] text-white"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        aria-label="Featured packaging highlights"
      >
        {!failedSlides[activeSlide.id] ? (
          <motion.img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.headline}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedSlides((prev) => ({ ...prev, [activeSlide.id]: true }))
            }
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center]"
          />
        ) : (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 40%, #3D6B77 0%, #2A4A56 55%, #002D3C 100%)',
            }}
          />
        )}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,62,83,0.92) 0%, rgba(61,107,119,0.78) 46%, rgba(61,107,119,0.20) 78%, rgba(0,45,60,0.16) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #17DBEC 1px, transparent 1px), linear-gradient(to bottom, #17DBEC 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-14 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8 lg:pb-24 lg:pt-28">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#17DBEC] sm:text-sm">
              <span>{activeSlide.eyebrow}</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-[#E0ECEF]">SetuzPackaging</span>
            </div>

            <h1
              className="text-balance mt-4 font-display font-bold leading-[1.12] tracking-tight text-white sm:mt-5 sm:leading-[1.08]"
              style={{ fontSize: 'clamp(2.75rem, 11vw, 3.65rem)' }}     >
              <span className="block text-[#17DBEC]">Setuz</span>
              <span className="block">The Group of Manufacturers</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#EDF5F7]/90 sm:mt-6 sm:text-lg">
              {activeSlide.subcopy}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={() =>
                  onNavigate(SLIDE_ROUTES[activeSlide.target] ?? '/contact')
                }
                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#17DBEC] px-7 py-3.5 text-sm font-semibold text-[#003E53] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7CEBF5] sm:w-auto"
              >
                {activeSlide.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/products')}
                className="inline-flex min-h-11 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[#17DBEC]/70 px-1 py-2 text-sm font-medium text-white transition-colors hover:border-[#17DBEC] hover:text-[#17DBEC]"
              >
                Explore all solutions
              </button>
            </div>
          </motion.div>

          <div className="mt-9 flex items-center justify-between gap-4 sm:mt-12">
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === heroIndex;
                return (
                  <button
                    key={slide.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
                    onClick={() => setHeroIndex(idx)}
                    className={`py-2`}
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-9 bg-[#17DBEC] sm:w-10'
                          : 'w-4 bg-[#EDF5F7]/35 hover:bg-[#EDF5F7]/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setHeroIndex(
                    (i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                aria-label="Previous slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#002D3C]/55 text-[#7CEBF5] transition-all hover:scale-105 hover:border-white hover:bg-[#003E53]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#002D3C]/55 text-[#7CEBF5] transition-all hover:scale-105 hover:border-white hover:bg-[#003E53]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. OUR SCALE BAR */}
        <div className="relative border-t border-white/20 bg-[#002D3C]/92 backdrop-blur-sm">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
            {CAPACITY_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className={`px-3 py-5 sm:px-6 lg:py-7 ${
                  idx % 2 === 0 ? 'border-r border-white/15 pl-0 sm:pl-0' : 'lg:border-r lg:border-white/15'
                } ${idx < 2 ? 'border-b border-white/15 lg:border-b-0' : ''} ${
                  idx === 3 ? 'lg:border-r-0' : ''
                }`}
              >
                <p className="font-display text-xl font-bold tracking-tight text-[#7CEBF5] tabular-nums sm:text-2xl lg:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-white">{stat.unit}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#7CEBF5]/80 sm:text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW */}
      <Reveal>
      <section className="border-b border-[#D1E0E4] bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-white/30 bg-[#003E53] p-6 text-white sm:flex-row sm:items-center sm:gap-5 sm:p-8 lg:col-span-5">
            <BrandLogo size="xl" />
            <div>
              <p className="font-display text-2xl font-bold tracking-tight text-white">
                Setuz<span className="text-[#7CEBF5]">Packaging</span>
              </p>
              <p className="mt-1 text-sm text-[#7CEBF5]">From Concept to Creation</p>
              <p className="mt-3 text-xs text-[#EDF5F7]/80">
                ISO 9001 Process · FSSAI Compliant · Pan-India Dispatch
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold tracking-wide text-[#003E53]">
              Who We Are
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-[#0D2B36] sm:text-4xl">
              End-to-end B2B printing & packaging under one roof
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4B6470]">
              From structural CAD dielines to dual automated 6-color production and
              pan-India dispatch, SetuzPackaging bridges product safety with refined
              brand presentation for growing and enterprise brands.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#003E53] transition-colors hover:text-[#003E53]"
            >
              Read our story & process
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
      </Reveal>

      {/* 4. FEATURED PRODUCTS PREVIEW */}
      <section className="bg-[#F4F8F9] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-[#003E53]">
                Featured Packaging
              </p>
              <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-[#0D2B36] sm:text-4xl">
                Signature lines built for industrial & retail brands
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/products')}
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#003E53] px-5 py-2.5 text-sm font-semibold text-[#003E53] transition-colors hover:bg-[#003E53] hover:text-white"
            >
              View all 8 categories
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.1}>
              <article
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#D1E0E4] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#008B9E]/75 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="flex h-full flex-col text-left"
                >
                  <div
                    className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#E0ECEF] ${
                      product.imageBg ?? 'bg-[#2A4A56]'
                    }`}
                  >
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                      <img
                        src={product.image}
                        alt={product.title}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${
                          product.imagePosition ?? 'object-center'
                        } ${product.cardImageClass ?? ''}`}
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-[#003E53]">
                      {product.categoryLabel}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0D2B36] group-hover:text-[#003E53]">
                      {product.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#4B6470]">
                      {product.shortDesc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#003E53]">
                      View specs
                      <ArrowRight className="h-3.5 w-3.5 text-[#008B9E]" />
                    </span>
                  </div>
                </button>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES PREVIEW */}
      <section className="bg-[#003E53] py-14 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold tracking-wide text-[#7CEBF5]">
                Industries We Serve
              </p>
              <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Six sectors engineered for compliance
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/industries')}
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#7CEBF5] hover:text-white"
            >
              Explore industry specs
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, idx) => {
              const images = [
                'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
                'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
              ];
              return (
                <Reveal key={ind.id} delay={idx * 0.1}>
                <button
                  type="button"
                  onClick={() => onNavigate('/industries', { industryId: ind.id })}
                  className="group relative flex min-h-[280px] w-full flex-col justify-end overflow-hidden rounded-xl border border-white/25 text-left transition-all duration-300 hover:-translate-y-1.5"
                >
                  <img
                    src={images[idx % images.length]}
                    alt={ind.name}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002D3C] via-[#002D3C]/55 to-transparent" />
                  <div className="relative p-5">
                    <ShieldCheck className="h-5 w-5 text-[#7CEBF5]" />
                    <h3 className="mt-3 font-display text-base font-bold text-white">
                      {ind.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EDF5F7]/85">
                      {ind.compliance}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#7CEBF5]">
                      Details
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CORPORATE GIFTING */}
      <Reveal>
      <CorporateGiftingBand
        onEnquire={(title) =>
          onNavigate('/contact', { quoteProduct: title })
        }
      />
      </Reveal>

      {/* 7. TESTIMONIALS & CONTACT CTA */}
      <section className="border-t border-[#D1E0E4] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide text-[#003E53]">
              Client Perspectives
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0D2B36] sm:text-3xl">
              Trusted by procurement & brand teams
            </h2>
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

          <Reveal>
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/30 bg-[#003E53] p-6 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight">
                Ready to start your packaging order?
              </h3>
              <p className="mt-1.5 text-sm text-[#EDF5F7]/85">
                Get CAD dielines, sample timelines, and competitive B2B pricing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#17DBEC] px-6 py-3 text-sm font-semibold text-[#003E53] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7CEBF5] sm:w-auto"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}