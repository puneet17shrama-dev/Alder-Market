import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  deliveryWindow: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  placedAt: string;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  amountToFreeDelivery: number;
  total: number;
  isOpen: boolean;
  lastOrder: OrderConfirmation | null;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  placeOrder: (details: {
    customerName: string;
    phone: string;
    address: string;
    postalCode: string;
    deliveryWindow: string;
  }) => OrderConfirmation;
  dismissOrderConfirmation: () => void;
  getItemQuantity: (productId: string) => number;
}

const STORAGE_KEY = 'alder_market_cart_v1';
export const FREE_DELIVERY_THRESHOLD = 50;
export const STANDARD_DELIVERY_FEE = 5.95;

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        Boolean(entry?.product?.id) &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isOpen, setIsOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }, [items]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const deliveryFee = useMemo(() => {
    if (items.length === 0) return 0;
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  }, [items.length, subtotal]);

  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const total = subtotal + deliveryFee;

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = (product: Product, quantity = 1) => {
    if (quantity <= 0) return;
    setLastOrder(null);
    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.product.id === product.id);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const getItemQuantity = (productId: string) => {
    return items.find((i) => i.product.id === productId)?.quantity ?? 0;
  };

  const placeOrder = (details: {
    customerName: string;
    phone: string;
    address: string;
    postalCode: string;
    deliveryWindow: string;
  }): OrderConfirmation => {
    const orderNumber = `AM-${Math.floor(1000 + Math.random() * 9000)}`;
    const confirmation: OrderConfirmation = {
      orderNumber,
      customerName: details.customerName,
      phone: details.phone,
      address: details.address,
      postalCode: details.postalCode,
      deliveryWindow: details.deliveryWindow,
      items: items.map((item) => ({ ...item })),
      subtotal,
      deliveryFee,
      total,
      placedAt: new Date().toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };
    setLastOrder(confirmation);
    setItems([]);
    return confirmation;
  };

  const dismissOrderConfirmation = () => {
    setLastOrder(null);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        deliveryFee,
        amountToFreeDelivery,
        total,
        isOpen,
        lastOrder,
        openCart,
        closeCart,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        placeOrder,
        dismissOrderConfirmation,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
