import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { CorporateGiftingBand } from '../components/CorporateGiftingBand';
import { PageBanner, type PageRoute } from '../components/PageBanner';
import { PackagingDiagram } from '../components/PackagingDiagram';
import Reveal from '../components/Reveal';
import {
  FAQS,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/packagingData';

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'printing', label: 'Printing' },
  { id: 'materials', label: 'Materials' },
  { id: 'marketing', label: 'Marketing' },
];

interface ProductsPageProps {
  onNavigate: (route: PageRoute, options?: { quoteProduct?: string }) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function ProductsPage({ onNavigate, onSelectProduct }: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredProducts =
    activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageBanner
        breadcrumb="Products"
        eyebrow="What We Offer"
        title="Eight complete packaging & print lines."
        description="Browse corrugated shipping boxes, mono cartons, flexible barrier pouches, rotary labels, e-fluted cartons, packaging consumables, marketing materials, and rigid gift boxes."
        onGoHome={() => onNavigate('/')}
        actionLabel="Request Custom Quote"
        onAction={() => onNavigate('/contact')}
      />

      <section className="bg-[#F4F8F9] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter packaging products"
              className="flex flex-wrap items-center gap-2.5"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`relative min-h-10 shrink-0 whitespace-nowrap rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-150 ${
                      active
                        ? 'border-[#003E53] text-white shadow-sm'
                        : 'border-[#D1E0E4] bg-white text-[#003E53] hover:border-[#008B9E] hover:text-[#008B9E]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="category-pill"
                        className="absolute inset-0 rounded-full bg-[#003E53]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-[#4B6470]">
              Showing{' '}
              <span className="font-semibold text-[#0D2B36] tabular-nums">
                {filteredProducts.length}
              </span>{' '}
              {filteredProducts.length === 1 ? 'solution' : 'solutions'} — tap any card for specs.
            </p>
          </div>
          </Reveal>

          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: 'easeOut' }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#D1E0E4] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#008B9E]/75 hover:shadow-lg"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="flex flex-1 flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#008B9E]"
                >
                  {product.image ? (
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#E0ECEF] ${
                        product.imageBg ?? 'bg-[#2A4A56]'
                      }`}
                    >
                      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.06]">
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
                  ) : (
                    <PackagingDiagram variant={product.diagram ?? 'eflute'} />
                  )}

                  <div className="flex flex-1 flex-col px-5 pt-5 pb-4 sm:px-6 sm:pt-6">
                    <p className="text-xs font-bold tracking-[0.08em] text-[#00B8CC] uppercase">
                      {product.categoryLabel}
                    </p>

                    <h2 className="mt-2 font-display text-lg font-bold tracking-tight text-[#003E53] transition-colors group-hover:text-[#008B9E]">
                      {product.title}
                    </h2>

                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B6470]">
                      {product.shortDesc}
                    </p>
                  </div>
                </button>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', { quoteProduct: product.title })
                    }
                    className="min-h-11 w-full rounded-lg bg-[#003E53] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#2A4A56] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#008B9E] focus-visible:ring-offset-2"
                  >
                    Request Quote
                  </button>
                </div>
              </motion.article>
            ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Reveal>
      <CorporateGiftingBand
        onEnquire={(title) => onNavigate('/contact', { quoteProduct: title })}
      />
      </Reveal>

      {/* Ordering FAQ */}
      <section className="border-t border-[#D1E0E4] bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="text-center">
            <p className="text-sm font-semibold tracking-wide text-[#003E53]">
              Ordering Questions
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0D2B36] sm:text-3xl">
              MOQs, proofing & turnaround
            </h2>
          </div>
          </Reveal>

          <Reveal delay={0.1}>
          <div className="mt-10 border-t border-[#D1E0E4]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-[#D1E0E4]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-[#0D2B36]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#003E53] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-8 text-[15px] leading-relaxed text-[#4B6470]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}