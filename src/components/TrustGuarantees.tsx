import React from 'react';
import { ShieldCheck, Truck, RefreshCw, Award, HeartHandshake, CheckCircle } from 'lucide-react';

export const TrustGuarantees: React.FC = () => {
  return (
    <section id="guarantees" className="bg-stone-900 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Risk-Free Sleep Peace of Mind
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            Our 100-Night Guarantee & Warranties
          </h2>
          <p className="text-xs text-stone-400 leading-relaxed font-light">
            We believe buying a mattress should be completely risk-free. Sleep on it in your home for up to 100 nights.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-stone-800/80 border border-stone-700/80 p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base">100-Night In-Home Trial</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              It takes about 30 nights for your body to adapt to a proper ergonomic mattress. Take up to 100 nights. If you aren't thoroughly satisfied, we pick it up for 100% full refund.
            </p>
          </div>

          <div className="bg-stone-800/80 border border-stone-700/80 p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base">10-Year Full Warranty</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              Every Dream Haven mattress is backed by a 10 to 15-year non-prorated manufacturer warranty against body indentations & structural spring wear.
            </p>
          </div>

          <div className="bg-stone-800/80 border border-stone-700/80 p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base">Free White-Glove Setup</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              Free delivery straight to your bedroom. Our technicians unpack, set up your new frame, and handle eco-disposal of old packaging.
            </p>
          </div>

          <div className="bg-stone-800/80 border border-stone-700/80 p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-white text-base">CertiPUR-US® Certified</h3>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              Made without ozone depleters, heavy metals, or formaldehyde. Low VOC emissions for indoor air quality and pure night breathing.
            </p>
          </div>

        </div>

        {/* How trial works step breakdown */}
        <div className="bg-stone-950 border border-stone-800 p-8 rounded-2xl space-y-6">
          <h3 className="text-center font-serif font-bold text-white text-lg">
            How the 100-Night Risk-Free Trial Works:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-stone-300">
            <div className="flex items-start space-x-3">
              <span className="w-7 h-7 rounded-full bg-amber-400 text-stone-950 font-bold flex items-center justify-center shrink-0">1</span>
              <div>
                <strong className="text-white block text-sm mb-1">Delivered to Your Door</strong>
                <p>Order online with free delivery. Set up in your bedroom with ease.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="w-7 h-7 rounded-full bg-amber-400 text-stone-950 font-bold flex items-center justify-center shrink-0">2</span>
              <div>
                <strong className="text-white block text-sm mb-1">Sleep for 100 Nights</strong>
                <p>Test it out thoroughly. Experience pressure relief and proper spinal support.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="w-7 h-7 rounded-full bg-amber-400 text-stone-950 font-bold flex items-center justify-center shrink-0">3</span>
              <div>
                <strong className="text-white block text-sm mb-1">Love It or 100% Refund</strong>
                <p>If it isn't your dream mattress, contact us at hello@dreamhaven.example for free pickup.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
