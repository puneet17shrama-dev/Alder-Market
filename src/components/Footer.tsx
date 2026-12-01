import type { ActivePage } from './Header';

interface FooterProps {
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 bg-stone-50">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="font-display text-lg font-semibold text-zinc-900">Alder Market</p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-500">
              412 Alder Street · Open Daily 7:30 AM – 8:30 PM
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-medium text-zinc-600">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-zinc-900"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="hover:text-zinc-900"
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'seasonal')}
              className="hover:text-zinc-900"
            >
              Seasonal Harvest
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'sourcing')}
              className="hover:text-zinc-900"
            >
              Local Sourcing
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© 2026 Alder Market Provisions. All rights reserved.</p>
          <p>Same-day neighborhood delivery on orders placed before 4:00 PM.</p>
        </div>
      </div>
    </footer>
  );
}
