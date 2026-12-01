/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header, type ActivePage } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductsView } from './components/ProductsView';
import { CartProvider } from './context/CartContext';
import type { Product } from './data/products';

function StorefrontShell() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavigate = useCallback((page: ActivePage, sectionId?: string) => {
    setActivePage(page);

    if (page === 'home' && sectionId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-zinc-900">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <div className="flex-1">
        {activePage === 'home' ? (
          <HomeView
            onGoToProducts={() => handleNavigate('products')}
            onSelectProduct={setSelectedProduct}
          />
        ) : (
          <ProductsView onSelectProduct={setSelectedProduct} />
        )}
      </div>

      <Footer onNavigate={handleNavigate} />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <CartDrawer onBrowseProducts={() => handleNavigate('products')} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <StorefrontShell />
    </CartProvider>
  );
}
