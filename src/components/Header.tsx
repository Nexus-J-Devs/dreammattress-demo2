import React from 'react';
import { Phone, Mail, ShoppingBag, Scale, Sparkles, ShieldCheck, Moon } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  compareCount: number;
  onOpenCart: () => void;
  onOpenCompare: () => void;
  onOpenQuiz: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  compareCount,
  onOpenCart,
  onOpenCompare,
  onOpenQuiz,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs border-b border-stone-200">
      {/* Top Banner */}
      <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-6 text-stone-300">
            <a
              href="tel:+15550129943"
              className="flex items-center hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
              <span className="font-medium">+1 (555) 012-9943</span>
            </a>
            <a
              href="mailto:hello@dreamhaven.example"
              className="hidden md:flex items-center hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 mr-1.5 text-amber-400" />
              <span>hello@dreamhaven.example</span>
            </a>
          </div>

          <div className="flex items-center space-x-4 text-xs font-medium">
            <span className="flex items-center text-amber-300">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-amber-400" />
              100-Night Risk-Free Trial
            </span>
            <span className="hidden sm:inline text-stone-500">•</span>
            <span className="hidden sm:inline text-stone-300">Free Shipping & Returns</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('catalog')}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Moon className="w-5 h-5 fill-amber-400/20" />
          </div>
          <div>
            <span className="text-xl font-serif font-bold text-stone-900 tracking-tight block leading-none">
              Dream Haven
            </span>
            <span className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold block mt-0.5">
              Mattresses & Bedding
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-stone-700">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`transition-colors ${
              activeTab === 'catalog' ? 'text-stone-950 font-semibold underline underline-offset-8 decoration-amber-500' : 'hover:text-stone-950'
            }`}
          >
            Mattress Catalog
          </button>

          <button
            onClick={onOpenQuiz}
            className="flex items-center space-x-1.5 text-amber-800 bg-amber-50 border border-amber-200/80 hover:bg-amber-100/80 px-3 py-1.5 rounded-full transition-all text-xs font-semibold shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
            <span>Find My Mattress Quiz</span>
          </button>

          <button
            onClick={() => setActiveTab('guarantees')}
            className={`transition-colors ${
              activeTab === 'guarantees' ? 'text-stone-950 font-semibold underline underline-offset-8 decoration-amber-500' : 'hover:text-stone-950'
            }`}
          >
            100-Night Trial & Warranty
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`transition-colors ${
              activeTab === 'reviews' ? 'text-stone-950 font-semibold underline underline-offset-8 decoration-amber-500' : 'hover:text-stone-950'
            }`}
          >
            Customer Reviews
          </button>

          <button
            onClick={() => setActiveTab('contact')}
            className={`transition-colors ${
              activeTab === 'contact' ? 'text-stone-950 font-semibold underline underline-offset-8 decoration-amber-500' : 'hover:text-stone-950'
            }`}
          >
            Showroom & Contact
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          {/* Comparison Tool Button */}
          <button
            onClick={onOpenCompare}
            className="relative flex items-center space-x-1.5 text-stone-700 hover:text-stone-950 bg-stone-100 hover:bg-stone-200 px-3 py-2 rounded-lg text-xs font-medium transition-colors"
            title="Compare Mattresses Side-by-Side"
          >
            <Scale className="w-4 h-4 text-stone-600" />
            <span className="hidden sm:inline">Compare</span>
            {compareCount > 0 && (
              <span className="w-5 h-5 bg-amber-500 text-stone-950 font-bold rounded-full text-[11px] flex items-center justify-center">
                {compareCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center space-x-2 bg-stone-900 text-white hover:bg-stone-800 px-4 py-2 rounded-lg text-xs font-medium transition-all shadow-xs"
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 bg-amber-400 text-stone-950 text-[11px] font-bold rounded-md">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
