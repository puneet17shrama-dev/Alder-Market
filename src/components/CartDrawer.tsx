import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { FREE_DELIVERY_THRESHOLD, useCart } from '../context/CartContext';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  onBrowseProducts: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

export function CartDrawer({ onBrowseProducts }: CartDrawerProps) {
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    amountToFreeDelivery,
    total,
    isOpen,
    lastOrder,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    placeOrder,
    dismissOrderConfirmation,
  } = useCart();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [deliveryWindow, setDeliveryWindow] = useState('Today, 2:00 – 4:00 PM');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (lastOrder) {
      setStep('confirmed');
    } else if (items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [lastOrder, items.length, step]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const progressPercent = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setFormError('Please complete all delivery contact and address fields.');
      return;
    }
    setFormError('');
    placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      deliveryWindow,
    });
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      dismissOrderConfirmation();
      setStep('cart');
    }
    closeCart();
  };

  const handleBrowse = () => {
    handleClose();
    onBrowseProducts();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart items"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-600 hover:bg-zinc-100"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-lg font-semibold text-zinc-900">
              {step === 'cart' && (
                <span>
                  Your Cart <span className="text-zinc-500 tabular-nums">({totalItems})</span>
                </span>
              )}
              {step === 'checkout' && 'Delivery Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping cart"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-600 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-emerald-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Cart Contents */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="border-b border-zinc-200 bg-stone-50 px-6 py-3.5">
                <p className="text-xs font-medium text-zinc-700 tabular-nums">
                  {amountToFreeDelivery > 0
                    ? `Add $${amountToFreeDelivery.toFixed(2)} more for free local delivery`
                    : 'Unlocked free same-day local delivery'}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
                  <div
                    className="h-full bg-emerald-900 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-stone-100 text-zinc-500">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-zinc-900">
                    Your market bag is empty
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm text-zinc-500">
                    Browse seasonal produce, morning-baked sourdough, and small-batch pantry goods.
                  </p>
                  <button
                    type="button"
                    onClick={handleBrowse}
                    className="mt-6 min-h-11 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-950"
                  >
                    Browse Market Goods
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-zinc-200">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-stone-100">
                        <ProductVisual visual={product.visual} className="h-full w-full" />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-zinc-900 leading-snug">
                              {product.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-zinc-500">
                              {product.unit} · ${product.price.toFixed(2)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name} from cart`}
                            className="flex h-8 w-8 items-center justify-center rounded text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex h-9 items-center rounded-lg border border-zinc-200 bg-stone-50">
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="flex h-9 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-l-lg"
                            >
                              <Minus className="h-3 w-3" aria-hidden="true" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-semibold text-zinc-900 tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="flex h-9 w-8 items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-r-lg"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-zinc-900 tabular-nums">
                            ${(product.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-zinc-200 bg-stone-50 px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Local Delivery</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-zinc-200 pt-2.5 text-base font-semibold text-zinc-900">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full min-h-11 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                  >
                    Proceed to Checkout
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full py-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-800"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* Step 2: Delivery Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col overflow-hidden">
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              <p className="text-xs leading-relaxed text-zinc-500">
                Pay upon delivery or via curbside pickup. Your order will be hand-packed from today&apos;s harvest.
              </p>

              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-zinc-700">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Clara Bennett"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-zinc-700">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(415) 555-0194"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-800 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-xs font-medium text-zinc-700">
                  Street Address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="428 Linden Street, Apt 3B"
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-postal" className="block text-xs font-medium text-zinc-700">
                    Postal Code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="94102"
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-800 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-window" className="block text-xs font-medium text-zinc-700">
                    Delivery Window
                  </label>
                  <select
                    id="checkout-window"
                    value={deliveryWindow}
                    onChange={(e) => setDeliveryWindow(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm text-zinc-900 focus:border-emerald-800 focus:outline-none"
                  >
                    <option value="Today, 2:00 – 4:00 PM">Today, 2–4 PM</option>
                    <option value="Today, 5:00 – 7:00 PM">Today, 5–7 PM</option>
                    <option value="Tomorrow, 8:00 – 10:00 AM">Tomorrow, 8–10 AM</option>
                  </select>
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-4">
                <p className="text-xs font-medium text-zinc-700">Order Summary ({totalItems} items)</p>
                <div className="mt-2 space-y-1.5 text-xs text-zinc-600">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between gap-2">
                      <span className="truncate">
                        {quantity}× {product.name}
                      </span>
                      <span className="shrink-0 tabular-nums">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-200 bg-stone-50 px-6 py-5">
              <div className="mb-4 flex justify-between text-base font-semibold text-zinc-900">
                <span>Total Due</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="w-full min-h-11 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                Place Order · ${total.toFixed(2)}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmed Order Receipt */}
        {step === 'confirmed' && lastOrder && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-6">
            <div>
              <div className="flex items-center gap-3 text-emerald-900">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-emerald-900">
                    Order #{lastOrder.orderNumber} Confirmed
                  </p>
                  <h3 className="font-display text-xl font-semibold text-zinc-900">
                    Preparing Your Basket
                  </h3>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-y border-zinc-200 py-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">Recipient</span>
                  <span className="font-medium text-zinc-900 text-right">{lastOrder.customerName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">Address</span>
                  <span className="font-medium text-zinc-900 text-right">
                    {lastOrder.address}, {lastOrder.postalCode}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-500">Delivery Window</span>
                  <span className="font-medium text-zinc-900 text-right">
                    {lastOrder.deliveryWindow}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-zinc-700">Items Packed</p>
                <div className="mt-3 space-y-2 text-sm">
                  {lastOrder.items.map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between gap-2 text-zinc-700">
                      <span>
                        {quantity}× {product.name}
                      </span>
                      <span className="tabular-nums">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-zinc-200 pt-2 text-zinc-600">
                    <span>Delivery</span>
                    <span className="tabular-nums">
                      {lastOrder.deliveryFee === 0
                        ? 'Free'
                        : `$${lastOrder.deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 text-base font-semibold text-zinc-900">
                    <span>Total</span>
                    <span className="tabular-nums">${lastOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 w-full min-h-11 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-950"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
