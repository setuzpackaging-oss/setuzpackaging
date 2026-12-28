import { useCallback, useEffect, useState } from 'react';
import { BrandLogo } from './components/BrandLogo';
import { Navbar } from './components/Navbar';
import type { PageRoute } from './components/PageBanner';
import { ProductModal } from './components/ProductModal';
import { PRODUCTS, type ProductItem } from './data/packagingData';
import { AboutPage } from './pages/AboutPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { InfrastructurePage } from './pages/InfrastructurePage';
import { ProductsPage } from './pages/ProductsPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/products',
  '/infrastructure',
  '/industries',
  '/clients',
  '/contact',
];

function parseHashRoute(): PageRoute {
  const fromPath = window.location.pathname.replace(/\/+$/, '');
  const fromHash = window.location.hash.replace(/^#/, '');
  const raw = fromPath || fromHash || '/';
  const cleaned = raw.startsWith('/') ? raw : `/${raw}`;
  return VALID_ROUTES.includes(cleaned as PageRoute)
    ? (cleaned as PageRoute)
    : '/';
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  '/': 'SetuzPackaging - From Concept to Creation',
  '/about': 'About Us - SetuzPackaging',
  '/products': 'Products & Solutions - SetuzPackaging',
  '/infrastructure': 'Infrastructure & Machinery - SetuzPackaging',
  '/industries': 'Industries We Serve - SetuzPackaging',
  '/clients': 'Our Clients - SetuzPackaging',
  '/contact': 'Contact & Quote - SetuzPackaging',
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute());
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quoteProductTitle, setQuoteProductTitle] = useState<string>(PRODUCTS[0].title);
  const [selectedIndustryId, setSelectedIndustryId] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const navigate = useCallback(
    (
      nextRoute: PageRoute,
      options?: { industryId?: string; quoteProduct?: string }
    ) => {
      if (options?.industryId) {
        setSelectedIndustryId(options.industryId);
      }
      if (options?.quoteProduct) {
        setQuoteProductTitle(options.quoteProduct);
      }
      setSelectedProduct(null);
      if (window.location.pathname !== nextRoute) {
        window.history.pushState(null, '', nextRoute);
      }
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  return (
    <div id="top" className="flex min-h-screen flex-col bg-[#F4F8F9] text-[#0D2B36]">
      <Navbar currentRoute={route} onNavigate={(r) => navigate(r)} />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            onNavigate={navigate}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        )}
        {route === '/about' && <AboutPage onNavigate={(r) => navigate(r)} />}
        {route === '/products' && (
          <ProductsPage
            onNavigate={navigate}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        )}
        {route === '/infrastructure' && (
          <InfrastructurePage onNavigate={(r) => navigate(r)} />
        )}
        {route === '/industries' && (
          <IndustriesPage
            initialIndustryId={selectedIndustryId}
            onNavigate={(r) => navigate(r)}
          />
        )}
        {route === '/clients' && (
          <ClientsPage onNavigate={(r) => navigate(r)} />
        )}
        {route === '/contact' && (
          <ContactPage
            selectedProduct={quoteProductTitle}
            onNavigate={(r) => navigate(r)}
          />
        )}
      </main>

      <footer className="border-t border-white/25 bg-[#002D3C] text-[#DDF2F5]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="flex items-center gap-3 text-left"
              >
                <BrandLogo size="md" />
                <p className="font-display text-lg font-bold text-white">
                  Setuz<span className="text-[#7CEBF5]">Packaging</span>
                </p>
              </button>
              <p className="mt-4 text-sm leading-relaxed text-[#DDF2F5]/80">
                End-to-end B2B printing and packaging solutions blending structural
                safety, precision finishing, and shelf appeal.
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-[#7CEBF5]">
                Pages
              </h3>
              <ul className="mt-4 space-y-1.5 text-sm sm:space-y-2.5">
                <li>
                  <button type="button" onClick={() => navigate('/')} className="transition-colors hover:text-white">
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/about')} className="transition-colors hover:text-white">
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/products')} className="transition-colors hover:text-white">
                    Products
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/clients')} className="transition-colors hover:text-white">
                    Clients
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/contact')} className="transition-colors hover:text-white">
                    Contact & Quote
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-[#7CEBF5]">
                Packaging Lines
              </h3>
              <ul className="mt-4 space-y-1.5 text-sm sm:space-y-2.5">
                {PRODUCTS.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(p)}
                      className="text-left transition-colors hover:text-white"
                    >
                      {p.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-[#7CEBF5]">
                Contact Desk
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#DDF2F5]/85">
                <li>
                  <a href="mailto:sales@setuzpackaging.com" className="transition-colors hover:text-white">
                    sales@setuzpackaging.com
                  </a>
                </li>
                <li>
                  <a href="tel:+918956002727" className="tabular-nums transition-colors hover:text-white">
                    +91 89560 02727
                  </a>
                </li>
                <li>Industrial Packaging Park, Maharashtra, India</li>
                <li className="pt-1 text-xs text-[#7CEBF5]/80">
                  ISO 9001 · FSSAI Food-Grade · Pan-India Dispatch
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#DDF2F5]/65 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} SetuzPackaging. All rights reserved.</p>
            <p>From Concept to Creation</p>
          </div>
        </div>
      </footer>
      <a
        href="https://wa.me/918956002727?text=Hi%20SetuzPackaging,%20I%20want%20a%20packaging%20quote"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
        </svg>
      </a>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onQuoteProduct={(title) => navigate('/contact', { quoteProduct: title })}
      />
    </div>
  );
}