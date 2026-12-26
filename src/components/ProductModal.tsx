import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProductItem } from '../data/packagingData';
import { PackagingDiagram } from './PackagingDiagram';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onQuoteProduct: (productTitle: string) => void;
}

export function ProductModal({ product, onClose, onQuoteProduct }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#002D3C]/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-[#D1E0E4] bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product specification"
          className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#2A4A56]/90 text-[#7CEBF5] transition-colors hover:bg-[#003E53] sm:right-4 sm:top-4"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto">
          {product.image ? (
            <div
              className={`relative aspect-[16/9] w-full overflow-hidden border-b border-[#E0ECEF] ${
                product.imageBg ?? 'bg-[#2A4A56]'
              }`}
            >
              <img
                src={product.image}
                alt={product.title}
                referrerPolicy="no-referrer"
                className={`h-full w-full ${
                  product.modalImageFit === 'contain'
                    ? 'object-contain p-4'
                    : `object-cover ${
                        product.modalImagePosition ??
                        product.imagePosition ??
                        'object-center'
                      }`
                }`}
              />
              {product.modalImageFit !== 'contain' && (
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#002D3C]/55 via-transparent to-transparent" />
              )}
            </div>
          ) : (
            <PackagingDiagram variant={product.diagram ?? 'eflute'} />
          )}

          <div className="p-5 sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-[#003E53]">
              {product.categoryLabel}
              <span className="mx-2 text-[#ACC3C9]" aria-hidden="true">·</span>
              MOQ {product.moq}
              <span className="mx-2 text-[#ACC3C9]" aria-hidden="true">·</span>
              Lead time {product.leadTime}
            </p>

            <h3
              id="product-modal-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0D2B36] sm:text-3xl"
            >
              {product.title}
            </h3>

            <p className="mt-3 text-[15px] leading-relaxed text-[#4B6470]">
              {product.description}
            </p>

            {/* Technical Specs Table */}
            <div className="mt-6 border-t border-[#D1E0E4]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 border-b border-[#D1E0E4] py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-sm text-[#4B6470]">{spec.label}</span>
                  <span className="text-sm font-semibold text-[#0D2B36] tabular-nums">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-sm font-bold text-[#003E53]">
                  Print & Finish Options
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#4B6470]">
                  {product.finishes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#008B9E]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-[#003E53]">
                  Common Applications
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#4B6470]">
                  {product.applications.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#003E53]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-[#D1E0E4] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#4B6470]">
                Physical sample mockups & CAD dielines available on request.
              </p>
              <button
                type="button"
                onClick={() => onQuoteProduct(product.title)}
                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#003E53] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2A4A56] sm:w-auto"
              >
                Quote This Product
                <ArrowRight className="h-4 w-4 text-[#7CEBF5]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
