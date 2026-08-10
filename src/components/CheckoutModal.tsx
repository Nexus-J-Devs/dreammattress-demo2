import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Truck, CreditCard, Lock, Sparkles, Printer } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onClearCart,
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    fullName: 'Alex Vance',
    email: 'alex.vance@example.com',
    phone: '+1 (555) 012-9943',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    state: 'CA',
    zip: '94107',
    whiteGloveSetup: true,
    paymentMethod: 'card' as 'card' | 'applepay' | 'financing'
  });

  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `DH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setStep('success');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center space-x-2">
            <Lock className="w-4 h-4 text-amber-400" />
            <h2 className="text-lg font-serif font-bold">Secure Dream Haven Checkout</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          
          {step === 'form' ? (
            <form onSubmit={handleSubmitOrder} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Left Column: Shipping & Payment */}
                <div className="md:col-span-7 space-y-5 text-xs">
                  
                  {/* Contact Info */}
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-stone-900 text-sm border-b border-stone-200 pb-2">
                      1. Contact Information
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-600 font-medium mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-600 font-medium mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-stone-600 font-medium mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5"
                      />
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-stone-900 text-sm border-b border-stone-200 pb-2">
                      2. Delivery Address
                    </h3>

                    <div>
                      <label className="block text-stone-600 font-medium mb-1">Street Address</label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-stone-600 font-medium mb-1">City</label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-600 font-medium mb-1">State</label>
                        <input
                          type="text"
                          required
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-600 font-medium mb-1">ZIP Code</label>
                        <input
                          type="text"
                          required
                          value={formData.zip}
                          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                          className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5"
                        />
                      </div>
                    </div>

                    {/* White glove checkbox */}
                    <label className="flex items-start space-x-2.5 p-3 bg-amber-50/60 border border-amber-200 rounded-xl cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.whiteGloveSetup}
                        onChange={(e) => setFormData({ ...formData, whiteGloveSetup: e.target.checked })}
                        className="w-4 h-4 accent-amber-500 rounded mt-0.5"
                      />
                      <div>
                        <span className="font-bold text-stone-900 block">Complimentary White-Glove In-Room Setup</span>
                        <span className="text-[11px] text-stone-600">Our team carries your mattress to your bedroom & removes old mattress packaging for free.</span>
                      </div>
                    </label>
                  </div>

                  {/* Payment */}
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-stone-900 text-sm border-b border-stone-200 pb-2">
                      3. Select Payment Option
                    </h3>

                    <div className="space-y-2">
                      {[
                        { id: 'card', name: 'Credit or Debit Card', desc: 'Instant 256-bit SSL encrypted checkout' },
                        { id: 'financing', name: '$0 Down 0% APR Financing', desc: 'Pay as low as $39/mo with Affirm or Klarna' },
                        { id: 'applepay', name: 'Express One-Click Pay', desc: 'Pay instantly with digital wallet' }
                      ].map(p => (
                        <label
                          key={p.id}
                          className={`flex items-start space-x-3 p-3 rounded-xl border cursor-pointer ${
                            formData.paymentMethod === p.id ? 'border-amber-500 bg-amber-50/50 font-semibold' : 'border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment"
                            checked={formData.paymentMethod === p.id}
                            onChange={() => setFormData({ ...formData, paymentMethod: p.id as any })}
                            className="mt-1 accent-amber-500"
                          />
                          <div>
                            <span className="text-stone-900 block">{p.name}</span>
                            <span className="text-[11px] text-stone-500 font-normal">{p.desc}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Column: Order Summary */}
                <div className="md:col-span-5 bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-4 text-xs h-fit">
                  <h3 className="font-serif font-bold text-stone-900 text-sm border-b border-stone-200 pb-2">
                    Order Summary ({cart.length} items)
                  </h3>

                  <div className="space-y-3 max-h-56 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center text-xs border-b border-stone-200/60 pb-2">
                        <div className="pr-2">
                          <span className="font-semibold text-stone-900 block truncate max-w-[170px]">
                            {item.mattressName}
                          </span>
                          <span className="text-[10px] text-stone-500">{item.size} • Qty {item.quantity}</span>
                        </div>
                        <span className="font-bold text-stone-900 font-serif">${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-stone-200 font-medium text-stone-700">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-stone-900">${subtotal}</span>
                    </div>
                    <div className="flex justify-between text-emerald-700">
                      <span>White-Glove Delivery</span>
                      <span>FREE</span>
                    </div>
                    <div className="flex justify-between text-emerald-700">
                      <span>100-Night Free Trial</span>
                      <span>Included</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-stone-900 border-t border-stone-200 pt-2">
                      <span>Total Due Today</span>
                      <span className="font-serif text-lg text-stone-950">${subtotal}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold py-3.5 rounded-xl transition-all shadow-md text-xs flex items-center justify-center space-x-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Place Order (Risk-Free Trial)</span>
                  </button>

                  <p className="text-[10px] text-stone-500 text-center leading-relaxed">
                    By placing your order, you agree to our 100-Night Risk-Free Trial terms. Free return pickup provided if you are not 100% satisfied.
                  </p>
                </div>

              </div>

            </form>
          ) : (
            /* Order Success Receipt */
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Order Confirmed</span>
                <h3 className="text-2xl font-serif font-bold text-stone-900">Thank You, {formData.fullName}!</h3>
                <p className="text-xs text-stone-600 max-w-md mx-auto">
                  Your Dream Haven order confirmation receipt <strong className="text-stone-900">#{orderId}</strong> has been sent to <strong className="text-stone-900">{formData.email}</strong>.
                </p>
              </div>

              {/* Delivery Window Card */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 max-w-md mx-auto text-left space-y-3 text-xs">
                <div className="flex items-center space-x-2 text-stone-900 font-bold border-b border-stone-200 pb-2">
                  <Truck className="w-4 h-4 text-amber-600" />
                  <span>Estimated Delivery Window</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-600">White-Glove Setup:</span>
                  <span className="font-bold text-stone-900">3 to 5 Business Days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-600">Address:</span>
                  <span className="font-semibold text-stone-900 truncate max-w-[200px]">{formData.address}, {formData.city}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-600">Sleep Concierge Contact:</span>
                  <span className="font-bold text-amber-700">+1 (555) 012-9943</span>
                </div>
              </div>

              <div className="flex justify-center space-x-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Receipt</span>
                </button>
                <button
                  onClick={onClose}
                  className="bg-stone-900 text-white font-bold px-6 py-2 rounded-xl text-xs hover:bg-stone-800"
                >
                  Back to Store
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
