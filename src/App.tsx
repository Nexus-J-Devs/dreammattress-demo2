import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { SleepQuizModal } from './components/SleepQuizModal';
import { ComparisonTool } from './components/ComparisonTool';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { TrustGuarantees } from './components/TrustGuarantees';
import { ReviewsSection } from './components/ReviewsSection';
import { ShowroomContact } from './components/ShowroomContact';
import { Footer } from './components/Footer';

import { CartItem, Mattress, MattressSize } from './types';
import { MATTRESSES, calculatePrice } from './data/mattresses';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('catalog');
  
  // Modals
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [selectedDetails, setSelectedDetails] = useState<Mattress | null>(null);

  // Compare IDs
  const [compareIds, setCompareIds] = useState<string[]>(['haven-cloud-hybrid', 'luxe-contour-memory']);

  // Cart
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('dreamhaven_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    // Default starter item for a rich preview
    const starter = MATTRESSES[0];
    return [{
      id: 'cart-init-1',
      mattressId: starter.id,
      mattressName: starter.name,
      size: 'Queen',
      price: calculatePrice(starter.basePrice, 'Queen'),
      image: starter.image,
      firmnessLevel: starter.firmnessLevel,
      quantity: 1
    }];
  });

  useEffect(() => {
    try {
      localStorage.setItem('dreamhaven_cart', JSON.stringify(cart));
    } catch (e) {
      // ignore
    }
  }, [cart]);

  // Cart Handlers
  const handleAddToCart = (mattress: Mattress, size: MattressSize) => {
    const price = calculatePrice(mattress.basePrice, size);
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.mattressId === mattress.id && item.size === size);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            mattressId: mattress.id,
            mattressName: mattress.name,
            size,
            price,
            image: mattress.image,
            firmnessLevel: mattress.firmnessLevel,
            quantity: 1
          }
        ];
      }
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, quantity: newQty } : item));
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Compare Handlers
  const handleToggleCompare = (id: string) => {
    setCompareIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(i => i !== id);
      } else {
        if (prev.length >= 3) {
          return [prev[1], prev[2], id];
        }
        return [...prev, id];
      }
    });
  };

  const handleRemoveFromCompare = (id: string) => {
    setCompareIds(prev => prev.filter(i => i !== id));
  };

  const handleAddToCompare = (id: string) => {
    if (!compareIds.includes(id)) {
      if (compareIds.length >= 3) {
        setCompareIds([compareIds[1], compareIds[2], id]);
      } else {
        setCompareIds([...compareIds, id]);
      }
    }
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-amber-400 selection:text-stone-950">
      
      {/* Header */}
      <Header
        cartCount={totalCartCount}
        compareCount={compareIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Hero Section */}
      <Hero
        onOpenQuiz={() => setIsQuizOpen(true)}
        onExploreCatalog={() => {
          setActiveTab('catalog');
          document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Views based on Active Tab or Full Scrolling Page */}
      <main className="space-y-12 py-6">
        {/* Product Catalog Section */}
        <ProductCatalog
          onAddToCart={handleAddToCart}
          onSelectMattressDetails={(mattress) => setSelectedDetails(mattress)}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />

        {/* Risk-Free Trial & Guarantees */}
        <TrustGuarantees />

        {/* Customer Reviews Section */}
        <ReviewsSection />

        {/* Showroom Location & Contact */}
        <ShowroomContact />
      </main>

      {/* Footer */}
      <Footer
        onOpenQuiz={() => setIsQuizOpen(true)}
        setActiveTab={setActiveTab}
      />

      {/* Modals & Drawers */}
      <SleepQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onAddToCart={handleAddToCart}
        onSelectMattressDetails={(mattress) => {
          setIsQuizOpen(false);
          setSelectedDetails(mattress);
        }}
      />

      <ComparisonTool
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        selectedIds={compareIds}
        onRemoveFromCompare={handleRemoveFromCompare}
        onAddToCompare={handleAddToCompare}
        onAddToCart={handleAddToCart}
      />

      <ProductDetailModal
        mattress={selectedDetails}
        onClose={() => setSelectedDetails(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
