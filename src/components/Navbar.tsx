import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { PageRoute } from './PageBanner';

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/about', label: 'About' },
  { route: '/products', label: 'Products' },
  { route: '/clients' as PageRoute, label: 'Clients' },
  { route: '/contact', label: 'Contact' },
];

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleGo = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${scrolled ? 'shadow-md' : 'shadow-sm'}`}>
      <div className="mx-auto grid h-16 lg:h-20 max-w-[1440px] grid-cols-[1fr_auto] items-center gap-6 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        <a href="#/" onClick={(e) => { e.preventDefault(); handleGo('/'); }} className="inline-flex shrink-0 items-center gap-3 justify-self-start whitespace-nowrap">
          <BrandLogo size="sm" variant="blue-on-white" />
          <span className="font-display text-2xl font-bold tracking-tight text-[#003E53] lg:text-[28px]">
            Setuz<span className="text-[#00B8CC]"> Packaging</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 justify-self-center lg:flex xl:gap-11">
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a key={link.route} href={`#${link.route}`} aria-current={isActive ? 'page' : undefined}
                onClick={(e) => { e.preventDefault(); handleGo(link.route); }}
                className={`group relative shrink-0 whitespace-nowrap py-2 text-base transition-colors ${isActive ? 'font-semibold text-[#003E53]' : 'font-medium text-[#334155] hover:text-[#003E53]'}`}>
                {link.label}
                <span className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#17DBEC] transition-transform duration-200 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <button type="button" onClick={() => handleGo('/contact')}
            className="hidden whitespace-nowrap rounded-md bg-[#003E53] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2A4A56] sm:inline-flex">
            Get a Quote
          </button>
          <button type="button" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle navigation menu" aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#003E53] hover:bg-[#F4F8F9] lg:hidden">
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E0ECEF] bg-white px-5 py-3 shadow-lg lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <a key={link.route} href={`#${link.route}`}
                  onClick={(e) => { e.preventDefault(); handleGo(link.route); }}
                  className={`flex min-h-12 items-center justify-between border-b border-[#E0ECEF] text-base font-medium ${isActive ? 'font-semibold text-[#003E53]' : 'text-[#0D2B36]'}`}>
                  <span>{link.label}</span>
                  {isActive && <span className="h-1.5 w-6 rounded-full bg-[#17DBEC]" />}
                </a>
              );
            })}
            <button type="button" onClick={() => handleGo('/contact')}
              className="mt-4 flex min-h-12 w-full items-center justify-center rounded-md bg-[#003E53] px-5 py-3 text-sm font-semibold text-white">
              Get a Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}