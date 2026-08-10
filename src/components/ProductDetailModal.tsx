import React, { useState } from 'react';
import { X, Star, ShieldCheck, Truck, RefreshCw, ShoppingBag, Check, ThumbsUp, Sparkles, MessageSquarePlus } from 'lucide-react';
import { Mattress, MattressSize, Review } from '../types';
import { calculatePrice, INITIAL_REVIEWS, SIZE_OPTIONS } from '../data/mattresses';

interface ProductDetailModalProps {
  mattress: Mattress | null;
  onClose: () => void;
  onAddToCart: (mattress: Mattress, size: MattressSize) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  mattress,
  onClose,
  onAddToCart,
}) => {
  if (!mattress) return null;

  const [selectedSize, setSelectedSize] = useState<MattressSize>('Queen');
  const [activeTab, setActiveTab] = useState<'overview' | 'layers' | 'reviews'>('overview');
  const [reviewsList, setReviewsList] = useState<Review[]>(INITIAL_REVIEWS);
  const [isAdded, setIsAdded] = useState(false);

  // New review form state
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    rating: 5,
    title: '',
    comment: '',
    position: 'Side' as const
  });

  const productReviews = reviewsList.filter(r => r.mattressId === mattress.id);
  const currentPrice = calculatePrice(mattress.basePrice, selectedSize);
  const originalPrice = calculatePrice(mattress.originalPrice, selectedSize);

  const handleAddToCart = () => {
    onAddToCart(mattress, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.author || !newReview.comment) return;

    const created: Review = {
      id: `rev-${Date.now()}`,
      mattressId: mattress.id,
      author: newReview.author,
      rating: newReview.rating,
      date: 'Just now',
      verified: true,
      position: newReview.position,
      title: newReview.title || 'Great sleep experience',
      comment: newReview.comment,
      helpfulCount: 0
    };

    setReviewsList([created, ...reviewsList]);
    setShowWriteReview(false);
    setNewReview({ author: '', rating: 5, title: '', comment: '', position: 'Side' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-stone-900 text-stone-100 p-5 flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center space-x-2">
            <span className="bg-amber-400 text-stone-950 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              {mattress.badge || 'Sleep Haven'}
            </span>
            <h2 className="text-lg font-serif font-bold text-white truncate max-w-md">{mattress.name}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-8">
          
          {/* Top Section: Photo + Quick Purchase Box */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Gallery Image */}
            <div className="md:col-span-6 space-y-3">
              <div className="h-72 bg-stone-100 rounded-2xl overflow-hidden border border-stone-200 relative">
                <img
                  src={mattress.image}
                  alt={mattress.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {mattress.secondaryImages && mattress.secondaryImages.length > 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {mattress.secondaryImages.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`Detail layer ${idx}`}
                      className="h-20 w-full object-cover rounded-xl border border-stone-200"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Buying Box */}
            <div className="md:col-span-6 space-y-5">
              <div className="space-y-1">
                <div className="flex items-center space-x-1.5 text-amber-500 font-bold text-xs">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span className="text-stone-900 font-bold">{mattress.rating}</span>
                  <span className="text-stone-400">({mattress.reviewCount} verified reviews)</span>
                </div>
                <h1 className="text-2xl font-serif font-bold text-stone-900">{mattress.name}</h1>
                <p className="text-xs text-stone-500 font-light">{mattress.tagline}</p>
              </div>

              {/* Price Display */}
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex justify-between items-center">
                <div>
                  <span className="text-xs text-stone-500 block">Selected Size: <strong className="text-stone-900">{selectedSize}</strong></span>
                  <div className="flex items-baseline space-x-2 mt-0.5">
                    <span className="text-3xl font-serif font-bold text-stone-900">${currentPrice}</span>
                    <span className="text-sm text-stone-400 line-through">${originalPrice}</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md">
                  Includes Free Shipping
                </span>
              </div>

              {/* Size Selector Grid */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-700 block">Choose Mattress Size:</label>
                <div className="grid grid-cols-3 gap-2">
                  {SIZE_OPTIONS.map(s => (
                    <button
                      key={s.name}
                      onClick={() => setSelectedSize(s.name)}
                      className={`p-2 rounded-lg border text-left text-xs transition-all ${
                        selectedSize === s.name
                          ? 'border-amber-500 bg-amber-50/70 font-bold ring-2 ring-amber-400/20'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="block text-stone-900">{s.name}</span>
                      <span className="text-[10px] text-stone-500 font-normal">{s.dimensions}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart CTA */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold py-3.5 px-6 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 text-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isAdded ? 'Added to Cart! ✓' : 'Add to Cart — 100-Night Trial'}</span>
                </button>

                <div className="grid grid-cols-3 gap-2 text-[10px] text-stone-500 text-center font-medium">
                  <div className="p-2 bg-stone-50 rounded-lg">✓ 100-Night Risk-Free Trial</div>
                  <div className="p-2 bg-stone-50 rounded-lg">✓ Free Delivery & Setup</div>
                  <div className="p-2 bg-stone-50 rounded-lg">✓ {mattress.warrantyYears}-Yr Warranty</div>
                </div>
              </div>

            </div>

          </div>

          {/* Navigation Tabs (Overview, Layer Breakdown, Customer Reviews) */}
          <div className="border-b border-stone-200 flex space-x-6 text-sm font-medium">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-3 transition-colors ${
                activeTab === 'overview' ? 'border-b-2 border-amber-500 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Overview & Specifications
            </button>

            <button
              onClick={() => setActiveTab('layers')}
              className={`pb-3 transition-colors ${
                activeTab === 'layers' ? 'border-b-2 border-amber-500 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Layer Architecture
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 transition-colors flex items-center space-x-1.5 ${
                activeTab === 'reviews' ? 'border-b-2 border-amber-500 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              <span>Customer Reviews ({productReviews.length})</span>
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 text-xs text-stone-700">
              
              {/* Ratings Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-stone-50 p-4 rounded-xl border border-stone-200">
                <div>
                  <span className="text-stone-400 block text-[11px]">Firmness Rating</span>
                  <span className="text-sm font-bold text-stone-900">{mattress.firmnessLevel} ({mattress.firmnessRating}/10)</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px]">Cooling Tech</span>
                  <span className="text-sm font-bold text-amber-700">{mattress.coolingScore} / 5.0 Rating</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px]">Motion Isolation</span>
                  <span className="text-sm font-bold text-stone-900">{mattress.motionIsolation} / 5.0 Zero Partner Transfer</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[11px]">Profile Thickness</span>
                  <span className="text-sm font-bold text-stone-900">{mattress.heightInches} Inches</span>
                </div>
              </div>

              {/* Features List */}
              <div>
                <h4 className="font-serif font-bold text-stone-900 text-sm mb-3">Key Features & Innovations</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mattress.features.map((feat, i) => (
                    <div key={i} className="flex items-start space-x-2 bg-stone-50 p-3 rounded-lg border border-stone-200">
                      <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span className="font-medium text-stone-800">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: LAYERS */}
          {activeTab === 'layers' && (
            <div className="space-y-6 text-xs">
              <p className="text-stone-500">
                Engineered layer-by-layer for deep pressure relief, heat dispersal, and responsive alignment.
              </p>

              <div className="space-y-3">
                {mattress.layersDescription.map((layer, idx) => (
                  <div key={idx} className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-stone-900 text-amber-300 font-bold text-[10px] flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <h5 className="font-bold text-stone-900 text-xs">{layer.name}</h5>
                    </div>
                    <p className="text-stone-600 pl-7 text-[11px] leading-relaxed">{layer.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-6 text-xs">
              
              <div className="flex justify-between items-center border-b border-stone-200 pb-4">
                <div>
                  <h4 className="text-base font-serif font-bold text-stone-900">Verified Sleeper Reviews</h4>
                  <p className="text-stone-500 text-[11px]">Real feedback from confirmed purchasers.</p>
                </div>

                <button
                  onClick={() => setShowWriteReview(!showWriteReview)}
                  className="flex items-center space-x-1.5 bg-stone-900 hover:bg-stone-800 text-amber-300 font-semibold px-3 py-2 rounded-lg text-xs"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  <span>Write a Review</span>
                </button>
              </div>

              {/* Write Review Form */}
              {showWriteReview && (
                <form onSubmit={handleSubmitReview} className="bg-amber-50/80 border border-amber-200 p-4 rounded-xl space-y-3">
                  <h5 className="font-bold text-stone-900 text-xs">Share Your Experience</h5>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-stone-700 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={newReview.author}
                        onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                        placeholder="e.g. Jessica M."
                        className="w-full bg-white border border-stone-300 rounded-lg p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-stone-700 mb-1">Rating</label>
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
                        className="w-full bg-white border border-stone-300 rounded-lg p-2 text-xs"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                        <option value={3}>⭐⭐⭐ (3 Stars)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">Review Headline</label>
                    <input
                      type="text"
                      value={newReview.title}
                      onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                      placeholder="e.g. Best sleep in years!"
                      className="w-full bg-white border border-stone-300 rounded-lg p-2 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">Review Details</label>
                    <textarea
                      required
                      rows={3}
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      placeholder="How has your sleep quality improved?"
                      className="w-full bg-white border border-stone-300 rounded-lg p-2 text-xs"
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowWriteReview(false)}
                      className="px-3 py-1.5 text-stone-600 hover:text-stone-900"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-4 py-1.5 rounded-lg"
                    >
                      Post Review
                    </button>
                  </div>
                </form>
              )}

              {/* Reviews List */}
              <div className="space-y-4">
                {productReviews.length === 0 ? (
                  <p className="text-stone-400 text-center py-6">Be the first to review {mattress.name}!</p>
                ) : (
                  productReviews.map(rev => (
                    <div key={rev.id} className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-2">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-stone-900">{rev.author}</span>
                            {rev.verified && (
                              <span className="text-[10px] text-emerald-800 bg-emerald-100 font-semibold px-1.5 py-0.5 rounded">
                                Verified Sleeper
                              </span>
                            )}
                          </div>
                          <div className="flex text-amber-400">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                            ))}
                          </div>
                        </div>
                        <span className="text-[11px] text-stone-400">{rev.date}</span>
                      </div>

                      <h5 className="font-bold text-stone-900 text-xs">{rev.title}</h5>
                      <p className="text-stone-600 text-xs leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
