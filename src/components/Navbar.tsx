import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

function NaturalTreeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3c-2 0-3.7 1.3-4.2 3.1a3.8 3.8 0 0 0-4.1 3.8c0 2.2 1.8 4 4 4.1.6.9 1.6 1.5 2.8 1.5h3c1.2 0 2.2-.6 2.8-1.5 2.2-.1 4-1.9 4-4.1a3.8 3.8 0 0 0-4.1-3.8C15.7 4.3 14 3 12 3Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 20.5V10m0 4.2-2.6-2.5m2.6 1 2.4-2.3M7.5 20.5h9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface NavbarProps {
  config: SiteConfig;
  cartCount: number;
  onOpenCart: () => void;
  promoDismissed: boolean;
  onDismissPromo: () => void;
}

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Shop', href: '#shop' },
  { label: 'Why SONALUME', href: '#why-sonalume' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  config,
  cartCount,
  onOpenCart,
  promoDismissed,
  onDismissPromo,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40">
      {config.promoBanner.enabled && !promoDismissed && (
        <div className="bg-[#261D17] text-[#FAF6F0] px-4 py-1.5 text-xs flex items-center justify-center relative">
          <div className="flex items-center gap-2 pr-6 truncate">
            <span className="truncate">{config.promoBanner.text}</span>
            <span aria-hidden="true" className="text-[#E5A95E]">·</span>
            <a
              href={config.promoBanner.linkHref}
              className="underline underline-offset-2 text-[#E5A95E] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {config.promoBanner.linkLabel}
            </a>
          </div>
          <button
            type="button"
            onClick={onDismissPromo}
            aria-label="Dismiss promotional banner"
            className="absolute right-3 p-1 text-[#FAF6F0]/70 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#E3D7C7]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-element Brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#261D17] whitespace-nowrap shrink-0"
          >
            {config.brand.name}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C4738]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#261D17] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Minimalist botanical SDG button + Bag action + mobile menu */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#sustainability"
              aria-label="View SONALUME Sustainable Development Goals"
              title="Sustainability & SDGs"
              className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:px-3.5 rounded-full bg-[#ECEFE6] text-[#2E3D2F] border border-[#C3CCBA] hover:bg-[#E1E6D8] hover:border-[#A9B59F] text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0"
            >
              <NaturalTreeIcon className="w-[18px] h-[18px] shrink-0" />
              <span className="hidden sm:inline">SDGs</span>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className="inline-flex items-center gap-2 h-9 px-3.5 sm:px-4 rounded-full bg-[#261D17] text-[#FAF6F0] text-xs font-medium hover:bg-[#3B2E25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bag</span>
              <span className="tabular-nums">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[#261D17] hover:bg-[#EFE7DC] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E3D7C7] bg-[#FAF6F0] px-4 py-4 space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-medium text-[#261D17] hover:bg-[#EFE7DC] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#sustainability"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-sm font-medium text-[#2E3D2F] bg-[#ECEFE6] border border-[#C3CCBA] hover:bg-[#E1E6D8] transition-colors"
            >
              <NaturalTreeIcon className="w-[18px] h-[18px] shrink-0" />
              <span>Sustainability & SDGs</span>
            </a>
          </nav>
        )}
      </header>
    </div>
  );
}
