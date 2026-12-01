import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, PRODUCTS, type Product } from '../data/products';
import { ProductCard } from './ProductCard';

interface HomeViewProps {
  onGoToProducts: () => void;
  onSelectProduct: (product: Product) => void;
}

export function HomeView({ onGoToProducts, onSelectProduct }: HomeViewProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <main>
      {/* Section 1: Editorial Storefront Hero */}
      <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-emerald-900">
              Morning Harvest · Daily Local Delivery
            </p>
            <h1 className="mt-3 max-w-xl font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-zinc-900 [text-wrap:balance]">
              Seasonal groceries, harvested close to home.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-600">
              Direct-farm produce, 36-hour naturally leavened sourdough, and single-origin pantry
              staples delivered to your kitchen the same day they arrive on our counter.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onGoToProducts}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-emerald-900 px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                <span>Shop All Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#seasonal"
                className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900 whitespace-nowrap shrink-0"
              >
                Explore This Week&apos;s Harvest
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-zinc-200 pt-5 text-xs text-zinc-500">
              <span>Zero plastic produce wrap</span>
              <span aria-hidden="true">·</span>
              <span>Picked within 24 hours</span>
              <span aria-hidden="true">·</span>
              <span>Free delivery over $50</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-stone-100 lg:h-full lg:aspect-auto">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Market Metrics Strip below Hero split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-zinc-200 py-6 md:grid-cols-4">
          <div>
            <p className="text-xl font-semibold text-zinc-900 tabular-nums">18 Farms</p>
            <p className="mt-1 text-xs text-zinc-500">Within 90 miles of our store</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-zinc-900 tabular-nums">7:00 AM</p>
            <p className="mt-1 text-xs text-zinc-500">Daily sourdough bake schedule</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-zinc-900 tabular-nums">$50.00</p>
            <p className="mt-1 text-xs text-zinc-500">Free same-day neighborhood delivery</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-zinc-900 tabular-nums">100%</p>
            <p className="mt-1 text-xs text-zinc-500">Certified organic seasonal produce</p>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Seasonal Collection */}
      <section id="seasonal" className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-emerald-900">Seasonal Counter</p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-zinc-900">
              Featured This Week
            </h2>
          </div>

          <button
            type="button"
            onClick={onGoToProducts}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-emerald-900 whitespace-nowrap shrink-0 transition-colors hover:text-emerald-950"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
          ))}
        </div>
      </section>

      {/* Section 3: Sourcing & Craftsmanship */}
      <section id="sourcing" className="border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-emerald-900">Our Sourcing Standard</p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-zinc-900 [text-wrap:balance]">
                Shorter supply lines, fuller flavor on the table.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">
                Every morning at 5:30 AM, our buyers receive crates straight from partner orchards,
                creameries, and grain mills. By skipping regional distribution warehouses, produce
                keeps its crispness and growers keep a fair share of every dollar.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-zinc-200 pt-8 sm:grid-cols-3 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <div>
                <p className="text-sm font-semibold text-zinc-900">01. Field-Cut Produce</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Heirloom vegetables and tree fruit are picked at peak ripeness rather than early
                  for long-haul shipping.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">02. Returnable Glass</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Whole milk, cold-pressed citrus juices, and pantry oils arrive in recyclable or
                  returnable glass bottles.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">03. Cold-Chain Care</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  Insulated canvas totes keep dairy, baked loaves, and greens at ideal cellar
                  temperatures until doorstep drop-off.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
