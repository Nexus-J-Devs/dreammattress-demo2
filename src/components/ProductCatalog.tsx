import React, { useState } from 'react';
import { Filter, SlidersHorizontal, Scale, Star, ShieldCheck, Sparkles, ShoppingBag, Eye, Check } from 'lucide-react';
import { FilterState, Mattress, MattressSize } from '../types';
import { MATTRESSES, calculatePrice, SIZE_OPTIONS } from '../data/mattresses';

interface ProductCatalogProps {
  onAddToCart: (mattress: Mattress, size: MattressSize) => void;
  onSelectMattressDetails: (mattress: Mattress) => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onOpenQuiz: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onAddToCart,
  onSelectMattressDetails,
  compareIds,
  onToggleCompare,
  onOpenQuiz,
}) => {
  const [filters, setFilters] = useState<FilterState>({
    size: 'Queen',
    firmness: 'all',
    material: 'all',
    minPrice: 0,
    maxPrice: 2500,
    idealForPain: false,
    coolingOnly: false,
    sortBy: 'featured',
  });

  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Filter logic
  const filteredMattresses = MATTRESSES.filter(m => {
    const currentPrice = calculatePrice(m.basePrice, filters.size);
    if (currentPrice < filters.minPrice || currentPrice > filters.maxPrice) return false;
    if (filters.firmness !== 'all' && m.firmnessLevel !== filters.firmness) return false;
    if (filters.material !== 'all' && m.primaryMaterial !== filters.material) return false;
    if (filters.idealForPain && !m.idealForBackPain) return false;
    if (filters.coolingOnly && m.coolingScore < 4.8) return false;
    return true;
  }).sort((a, b) => {
    const priceA = calculatePrice(a.basePrice, filters.size);
    const priceB = calculatePrice(b.basePrice, filters.size);
    if (filters.sortBy === 'price-asc') return priceA - priceB;
    if (filters.sortBy === 'price-desc') return priceB - priceA;
    if (filters.sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured default
  });

  const handleAddClick = (mattress: Mattress) => {
    onAddToCart(mattress, filters.size);
    setAddedIds(prev => ({ ...prev, [mattress.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [mattress.id]: false }));
    }, 2000);
  };

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block mb-1">
            Handcrafted Sleep Engineering
          </span>
          <h2 className="text-3xl font-serif font-bold text-stone-900">
            Find Your Dream Mattress
          </h2>
          <p className="text-xs text-stone-500 mt-1 max-w-xl">
            All models include our 100-Night Risk-Free In-Home Trial, 10-Year Full Warranty, and zero-contact delivery.
          </p>
        </div>

        {/* Quiz Callout banner */}
        <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl flex items-center space-x-3 text-xs">
          <div className="w-8 h-8 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <p className="font-bold text-stone-900">Not sure which feel you need?</p>
            <p className="text-stone-600 text-[11px]">Take our 60-second sleep preference quiz.</p>
          </div>
          <button
            onClick={onOpenQuiz}
            className="bg-stone-900 hover:bg-stone-800 text-amber-300 font-bold px-3 py-1.5 rounded-lg text-[11px] shrink-0"
          >
            Start Quiz
          </button>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-stone-900 text-stone-100 p-4 md:p-5 rounded-2xl shadow-md space-y-4">
        
        {/* Top Filters Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-800 pb-4">
          
          {/* Size Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            <span className="text-xs font-semibold text-stone-400 mr-1 shrink-0">Size:</span>
            {SIZE_OPTIONS.map(s => (
              <button
                key={s.name}
                onClick={() => setFilters(f => ({ ...f, size: s.name }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 ${
                  filters.size === s.name
                    ? 'bg-amber-400 text-stone-950 font-bold shadow-xs'
                    : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>

          {/* Sort By */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-stone-400">Sort By:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => setFilters(f => ({ ...f, sortBy: e.target.value as any }))}
              className="bg-stone-800 text-white border border-stone-700 px-3 py-1.5 rounded-lg text-xs font-medium"
            >
              <option value="featured">Most Popular</option>
              <option value="rating">Highest Customer Rating</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

        </div>

        {/* Secondary Filter Dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
          
          {/* Firmness */}
          <div>
            <label className="text-stone-400 text-[11px] block mb-1">Firmness Feel</label>
            <select
              value={filters.firmness}
              onChange={(e) => setFilters(f => ({ ...f, firmness: e.target.value }))}
              className="w-full bg-stone-800 text-stone-200 border border-stone-700 px-2.5 py-1.5 rounded-lg text-xs"
            >
              <option value="all">All Firmness Levels</option>
              <option value="Soft">Soft (Plush)</option>
              <option value="Medium Soft">Medium Soft</option>
              <option value="Medium">Medium</option>
              <option value="Medium Firm">Medium Firm</option>
              <option value="Firm">Firm</option>
            </select>
          </div>

          {/* Material */}
          <div>
            <label className="text-stone-400 text-[11px] block mb-1">Core Material</label>
            <select
              value={filters.material}
              onChange={(e) => setFilters(f => ({ ...f, material: e.target.value }))}
              className="w-full bg-stone-800 text-stone-200 border border-stone-700 px-2.5 py-1.5 rounded-lg text-xs"
            >
              <option value="all">All Materials</option>
              <option value="Hybrid Coil">Hybrid Coil & Foam</option>
              <option value="Memory Foam">Contouring Memory Foam</option>
              <option value="Natural Latex">100% Organic Latex</option>
              <option value="Gel Foam">Phase-Change Gel</option>
            </select>
          </div>

          {/* Max Price */}
          <div>
            <label className="text-stone-400 text-[11px] block mb-1">Max Price: ${filters.maxPrice}</label>
            <input
              type="range"
              min="800"
              max="2500"
              step="100"
              value={filters.maxPrice}
              onChange={(e) => setFilters(f => ({ ...f, maxPrice: Number(e.target.value) }))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Pain Checkbox */}
          <div className="flex items-end pb-1">
            <label className="flex items-center space-x-2 text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.idealForPain}
                onChange={(e) => setFilters(f => ({ ...f, idealForPain: e.target.checked }))}
                className="w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <span>Lumbar/Back Pain Relief</span>
            </label>
          </div>

          {/* Cooling Checkbox */}
          <div className="flex items-end pb-1">
            <label className="flex items-center space-x-2 text-stone-300 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.coolingOnly}
                onChange={(e) => setFilters(f => ({ ...f, coolingOnly: e.target.checked }))}
                className="w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <span>Ultra Cooling Only</span>
            </label>
          </div>

          {/* Reset Filters */}
          <div className="flex items-end pb-1">
            <button
              onClick={() => setFilters({
                size: 'Queen',
                firmness: 'all',
                material: 'all',
                minPrice: 0,
                maxPrice: 2500,
                idealForPain: false,
                coolingOnly: false,
                sortBy: 'featured'
              })}
              className="text-stone-400 hover:text-white underline text-[11px]"
            >
              Reset Filters
            </button>
          </div>

        </div>

      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMattresses.map(mattress => {
          const currentPrice = calculatePrice(mattress.basePrice, filters.size);
          const originalPrice = calculatePrice(mattress.originalPrice, filters.size);
          const isComparing = compareIds.includes(mattress.id);

          return (
            <div
              key={mattress.id}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              
              {/* Product Image Container */}
              <div className="relative h-60 bg-stone-100 overflow-hidden">
                <img
                  src={mattress.image}
                  alt={mattress.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Badge */}
                {mattress.badge && (
                  <span className="absolute top-3 left-3 bg-stone-900/90 text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-xs border border-stone-800">
                    {mattress.badge}
                  </span>
                )}

                {/* Compare Checkbox Button */}
                <button
                  onClick={() => onToggleCompare(mattress.id)}
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center space-x-1 transition-all ${
                    isComparing
                      ? 'bg-amber-400 text-stone-950 shadow-md ring-2 ring-amber-300'
                      : 'bg-stone-900/70 hover:bg-stone-900 text-white backdrop-blur-xs'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{isComparing ? 'Compared ✓' : '+ Compare'}</span>
                </button>

                {/* Firmness Tag */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-bold text-stone-800 border border-stone-200 shadow-2xs">
                  {mattress.firmnessLevel} ({mattress.firmnessRating}/10)
                </div>
              </div>

              {/* Product Body Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-1.5 text-amber-500 text-xs font-bold">
                    <Star className="w-4 h-4 fill-amber-400" />
                    <span className="text-stone-900 font-bold">{mattress.rating}</span>
                    <span className="text-stone-400 font-normal">({mattress.reviewCount} reviews)</span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-stone-900 group-hover:text-amber-700 transition-colors">
                    {mattress.name}
                  </h3>

                  <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed font-light">
                    {mattress.tagline}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="space-y-1.5 text-xs text-stone-600 border-t border-b border-stone-100 py-3">
                  {mattress.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Price & Action */}
                <div className="pt-2 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-xs text-stone-400 block font-medium">{filters.size} Size</span>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold text-stone-900 font-serif">
                          ${currentPrice}
                        </span>
                        <span className="text-xs text-stone-400 line-through">
                          ${originalPrice}
                        </span>
                      </div>
                    </div>

                    <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                      Save ${originalPrice - currentPrice}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleAddClick(mattress)}
                      className="bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold py-2.5 px-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1.5 shadow-xs"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{addedIds[mattress.id] ? 'Added! ✓' : 'Add to Cart'}</span>
                    </button>

                    <button
                      onClick={() => onSelectMattressDetails(mattress)}
                      className="bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold py-2.5 px-3 rounded-xl text-xs transition-all flex items-center justify-center space-x-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Specs</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
};
