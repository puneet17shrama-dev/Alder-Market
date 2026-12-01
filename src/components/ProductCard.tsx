import { Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const qtyInCart = getItemQuantity(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`View details for ${product.name}`}
        className="block aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-800"
      >
        <ProductVisual visual={product.visual} className="h-full w-full" />
      </button>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.origin}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="mt-1.5 block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            <h3 className="text-base font-semibold leading-snug text-zinc-900 group-hover:text-emerald-900">
              {product.name}
            </h3>
          </button>

          <p className="mt-1 text-xs text-zinc-500">{product.unit}</p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-zinc-900 tabular-nums">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {qtyInCart === 0 ? (
            <button
              type="button"
              onClick={() => addItem(product, 1)}
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            >
              Add to Cart
            </button>
          ) : (
            <div className="inline-flex min-h-10 items-center rounded-lg border border-zinc-200 bg-stone-50">
              <button
                type="button"
                onClick={() => updateQuantity(product.id, qtyInCart - 1)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="flex h-10 w-10 items-center justify-center text-zinc-700 transition-colors hover:bg-zinc-100 rounded-l-lg focus-visible:outline-2 focus-visible:outline-emerald-800"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span
                aria-label={`${qtyInCart} in cart`}
                className="min-w-8 text-center text-xs font-semibold text-zinc-900 tabular-nums"
              >
                {qtyInCart}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(product.id, qtyInCart + 1)}
                aria-label={`Increase quantity of ${product.name}`}
                className="flex h-10 w-10 items-center justify-center text-zinc-700 transition-colors hover:bg-zinc-100 rounded-r-lg focus-visible:outline-2 focus-visible:outline-emerald-800"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
