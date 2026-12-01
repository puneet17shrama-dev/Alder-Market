import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

export type ActivePage = 'home' | 'products';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: ActivePage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-stone-50/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xl font-semibold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
        >
          Alder Market
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 ${
              activePage === 'home'
                ? 'text-zinc-900 underline decoration-emerald-800 decoration-2 underline-offset-6'
                : ''
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('products')}
            className={`whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 ${
              activePage === 'products'
                ? 'text-zinc-900 underline decoration-emerald-800 decoration-2 underline-offset-6'
                : ''
            }`}
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'seasonal')}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
          >
            Seasonal
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'sourcing')}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
          >
            Sourcing
          </button>
        </nav>

        {/* Zone 3: 1 primary action (with mobile menu button strictly for <md viewports) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping cart with ${totalItems} items`}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Cart</span>
            <span className="tabular-nums">({totalItems})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 md:hidden hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-zinc-200 bg-stone-50 px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3 text-sm font-medium text-zinc-700">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="py-1.5 text-left hover:text-zinc-900"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('products')}
              className="py-1.5 text-left hover:text-zinc-900"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'seasonal')}
              className="py-1.5 text-left hover:text-zinc-900"
            >
              Seasonal
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'sourcing')}
              className="py-1.5 text-left hover:text-zinc-900"
            >
              Sourcing
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
