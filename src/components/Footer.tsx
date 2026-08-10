import React, { useState } from 'react';
import { Moon, Phone, Mail, MapPin, ShieldCheck, Heart, Sparkles, Send } from 'lucide-react';

interface FooterProps {
  onOpenQuiz: () => void;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuiz, setActiveTab }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Newsletter Callout */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 border border-stone-800 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-2">
            <div className="inline-flex items-center space-x-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Unlock Exclusive Savings</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white">
              Get $100 Off Your First Dream Haven Order
            </h3>
            <p className="text-xs text-stone-400 font-light">
              Subscribe to our sleep guide newsletter for ergonomic sleep tips, flash sales, and mattress care advice.
            </p>
          </div>

          <div className="md:col-span-5">
            {subscribed ? (
              <div className="bg-amber-400/10 border border-amber-400/30 text-amber-300 p-3.5 rounded-xl text-center text-xs font-bold">
                ✓ Coupon Code SLEEP100 Unlocked! Applied automatically at checkout.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex space-x-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="bg-stone-800 border border-stone-700 text-white px-4 py-2.5 rounded-xl text-xs flex-1 outline-none focus:border-amber-400 font-medium"
                />
                <button
                  type="submit"
                  className="bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-colors shrink-0"
                >
                  Claim $100
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-stone-900 text-amber-400 border border-stone-800 flex items-center justify-center font-bold">
                <Moon className="w-5 h-5 fill-amber-400/20" />
              </div>
              <div>
                <span className="text-lg font-serif font-bold text-white block">Dream Haven</span>
                <span className="text-[10px] uppercase tracking-widest text-stone-500 font-semibold block">Mattresses & Bedding</span>
              </div>
            </div>

            <p className="text-stone-400 text-xs leading-relaxed font-light max-w-sm">
              Handcrafting luxury hybrid, contour memory foam, and 100% organic latex mattresses designed for optimal spinal alignment, temperature regulation, and uninterrupted partner sleep.
            </p>

            <div className="space-y-1.5 text-stone-300 font-medium pt-1">
              <p className="flex items-center"><Phone className="w-3.5 h-3.5 mr-2 text-amber-400" /> +1 (555) 012-9943</p>
              <p className="flex items-center"><Mail className="w-3.5 h-3.5 mr-2 text-amber-400" /> hello@dreamhaven.example</p>
              <p className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-2 text-amber-400" /> 480 Haven Avenue, Suite 100, San Francisco, CA</p>
            </div>
          </div>

          {/* Col 2: Mattress Models */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">Mattress Catalog</h4>
            <ul className="space-y-2 text-stone-400 font-medium">
              <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-300 transition-colors">The Haven Cloud Hybrid</button></li>
              <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-300 transition-colors">Luxe Contour Memory Foam</button></li>
              <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-300 transition-colors">Pure Eco Natural Latex</button></li>
              <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-300 transition-colors">Grand Reserve Pillowtop</button></li>
              <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-300 transition-colors">Orthopedic Relief Firm</button></li>
              <li><button onClick={() => setActiveTab('catalog')} className="hover:text-amber-300 transition-colors">AeroCool Breeze Gel</button></li>
            </ul>
          </div>

          {/* Col 3: Sleep Tools & Guarantees */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">Customer Care</h4>
            <ul className="space-y-2 text-stone-400 font-medium">
              <li><button onClick={onOpenQuiz} className="hover:text-amber-300 transition-colors flex items-center"><Sparkles className="w-3 h-3 mr-1 text-amber-400" /> Sleep Match Quiz</button></li>
              <li><button onClick={() => setActiveTab('guarantees')} className="hover:text-amber-300 transition-colors">100-Night Risk-Free Trial</button></li>
              <li><button onClick={() => setActiveTab('guarantees')} className="hover:text-amber-300 transition-colors">10-Year Full Warranty</button></li>
              <li><button onClick={() => setActiveTab('reviews')} className="hover:text-amber-300 transition-colors">Verified Sleeper Reviews</button></li>
              <li><button onClick={() => setActiveTab('contact')} className="hover:text-amber-300 transition-colors">Flagship Showroom Visit</button></li>
            </ul>
          </div>

          {/* Col 4: Trust Badges */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm uppercase tracking-wider">Guarantees</h4>
            <div className="space-y-2 text-stone-400">
              <div className="bg-stone-900 border border-stone-800 p-2.5 rounded-xl flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-[11px] text-stone-300 font-medium">100-Night In-Home Trial</span>
              </div>
              <div className="bg-stone-900 border border-stone-800 p-2.5 rounded-xl flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-[11px] text-stone-300 font-medium">Free White-Glove Setup</span>
              </div>
              <div className="bg-stone-900 border border-stone-800 p-2.5 rounded-xl flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-[11px] text-stone-300 font-medium">CertiPUR-US® Certified</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-stone-800/80 pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Dream Haven Mattresses Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#guarantees" onClick={() => setActiveTab('guarantees')} className="hover:text-stone-300">Trial Policy</a>
            <a href="#guarantees" onClick={() => setActiveTab('guarantees')} className="hover:text-stone-300">Warranty Details</a>
            <a href="#contact" onClick={() => setActiveTab('contact')} className="hover:text-stone-300">Privacy & Support</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
