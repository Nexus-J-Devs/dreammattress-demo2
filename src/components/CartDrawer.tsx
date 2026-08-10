import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag, Gift } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = appliedDiscount;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'SLEEP100' || promoCode.trim().toUpperCase() === 'DREAM100') {
      setAppliedDiscount(100);
      setPromoMessage('$100 Sleep Discount Applied! ✓');
    } else {
      setPromoMessage('Invalid code. Try code "SLEEP100"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-stone-200">
        
        {/* Header */}
        <div className="p-5 bg-stone-900 text-white flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-serif font-bold">Your Sleep Haven Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Gift Banner */}
        <div className="bg-amber-50 p-3 px-5 border-b border-amber-200 flex items-center space-x-2 text-xs font-medium text-amber-900">
          <Gift className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Free Gift Unlocked:</strong> 2x Luxury Organic Pillows ($150 Value) Included!
          </span>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="text-stone-800 font-serif font-bold text-base">Your cart is currently empty</p>
              <p className="text-stone-500 text-xs max-w-xs mx-auto">
                Explore our mattress collection or take the Sleep Quiz to find your tailored match.
              </p>
              <button
                onClick={onClose}
                className="mt-4 bg-stone-900 text-amber-300 font-bold px-5 py-2.5 rounded-xl text-xs"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            cart.map(item => (
              <div
                key={item.id}
                className="flex space-x-3 bg-stone-50 p-3.5 rounded-2xl border border-stone-200"
              >
                <img
                  src={item.image}
                  alt={item.mattressName}
                  className="w-20 h-20 object-cover rounded-xl border border-stone-200 shrink-0"
                  referrerPolicy="no-referrer"
                />

                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-serif font-bold text-stone-900 text-xs leading-snug">
                      {item.mattressName}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-stone-400 hover:text-red-600 p-1"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[11px] text-stone-500 font-medium">
                    Size: {item.size} • {item.firmnessLevel}
                  </p>

                  <div className="flex justify-between items-center pt-2">
                    {/* Quantity controls */}
                    <div className="flex items-center space-x-2 bg-white border border-stone-200 rounded-lg px-2 py-0.5 text-xs">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="text-stone-600 hover:text-stone-900"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-bold text-stone-900 px-1">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="text-stone-600 hover:text-stone-900"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-serif font-bold text-stone-900 text-sm">
                      ${item.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cart.length > 0 && (
          <div className="p-5 bg-stone-50 border-t border-stone-200 space-y-4">
            
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex space-x-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo Code (e.g. SLEEP100)"
                  className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-stone-300 rounded-xl uppercase font-medium"
                />
              </div>
              <button
                type="submit"
                className="bg-stone-900 text-white font-bold px-3 py-2 rounded-xl text-xs hover:bg-stone-800"
              >
                Apply
              </button>
            </form>

            {promoMessage && (
              <p className={`text-[11px] font-semibold ${appliedDiscount > 0 ? 'text-emerald-700' : 'text-stone-600'}`}>
                {promoMessage}
              </p>
            )}

            {/* Calculations */}
            <div className="space-y-1.5 text-xs text-stone-600 border-t border-stone-200 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">${subtotal}</span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Promo Discount</span>
                  <span>-${appliedDiscount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>White-Glove Shipping</span>
                <span className="font-bold text-emerald-700">FREE</span>
              </div>

              <div className="flex justify-between text-sm font-bold text-stone-900 border-t border-stone-200 pt-2">
                <span>Total</span>
                <span className="font-serif text-lg">${finalTotal}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={onProceedToCheckout}
              className="w-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex justify-center items-center space-x-2 text-[10px] text-stone-500 font-medium pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>Includes 100-Night Free In-Home Trial & 10-Yr Warranty</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
