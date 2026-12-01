import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { addItem, openCart, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const existingQty = getItemQuantity(product.id);

  const handleAddAndOpen = () => {
    addItem(product, quantity);
    onClose();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/95 text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-800"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="aspect-[4/3] w-full bg-stone-100 md:aspect-auto md:h-full">
          <ProductVisual visual={product.visual} className="h-full w-full" />
        </div>

        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.origin}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-emerald-900">{product.availability}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-2xl font-semibold leading-tight text-zinc-900"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-xl font-semibold text-zinc-900 tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-sm text-zinc-500">{product.unit}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              {product.description}
            </p>

            <div className="mt-5 border-t border-zinc-200 pt-4">
              <p className="text-xs font-medium text-zinc-800">Storage & Care</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                {product.storageNote}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-zinc-200 pt-5">
            {existingQty > 0 && (
              <p className="mb-3 text-xs font-medium text-emerald-900 tabular-nums">
                Currently {existingQty} in your cart
              </p>
            )}

            <div className="flex items-center gap-3">
              <div className="inline-flex min-h-11 items-center rounded-lg border border-zinc-200 bg-stone-50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-10 items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-l-lg"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-9 text-center text-sm font-semibold text-zinc-900 tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-11 w-10 items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-r-lg"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddAndOpen}
                className="flex-1 min-h-11 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                Add to Cart · ${(product.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
