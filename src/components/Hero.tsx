import React from 'react';
import { Sparkles, Shield, Truck, Award, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import heroImg from '../assets/images/dream_haven_hero_1786322882525.jpg';

interface HeroProps {
  onOpenQuiz: () => void;
  onExploreCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuiz, onExploreCatalog }) => {
  return (
    <section className="relative bg-stone-900 text-stone-100 overflow-hidden">
      {/* Background Hero Image with Dark Overlay */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src={heroImg}
          alt="Serene bedroom with Dream Haven Mattress"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-400/30 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Personalized Sleep Technology</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-white leading-tight">
              Wake Up Rejuvenated. <br />
              <span className="text-amber-300 italic font-serif">Tailored Comfort</span> for Every Sleeper.
            </h1>

            <p className="text-base sm:text-lg text-stone-300 max-w-2xl font-light leading-relaxed">
              Discover pressure-relieving hybrid and organic mattresses crafted for targeted lumbar alignment, motion-free partner sleep, and cool all-night breathing.
            </p>

            {/* Guarantees list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-stone-300 font-medium">
              <div className="flex items-center space-x-2 bg-stone-900/60 p-2.5 rounded-lg border border-stone-800">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>100-Night Risk-Free Trial</span>
              </div>
              <div className="flex items-center space-x-2 bg-stone-900/60 p-2.5 rounded-lg border border-stone-800">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>10-Year Full Guarantee</span>
              </div>
              <div className="flex items-center space-x-2 bg-stone-900/60 p-2.5 rounded-lg border border-stone-800">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Free In-Home Setup</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={onOpenQuiz}
                className="flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-semibold px-6 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-amber-400/20 text-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>Take the 60-Sec Sleep Match Quiz</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={onExploreCatalog}
                className="flex items-center justify-center space-x-2 bg-stone-800/80 hover:bg-stone-800 text-stone-200 border border-stone-700 font-medium px-6 py-3.5 rounded-xl transition-all text-sm backdrop-blur-xs"
              >
                <span>Explore All Mattresses</span>
              </button>
            </div>

            {/* Social Proof Star Rating */}
            <div className="flex items-center space-x-3 pt-4 border-t border-stone-800/80">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs text-stone-300 font-medium">
                <strong className="text-white font-semibold">4.9 / 5.0</strong> from over 3,400+ verified sleepers
              </span>
            </div>
          </div>

          {/* Quick Quiz Preview Card */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/20 text-amber-400 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider">Sleep Finder Engine</p>
                    <p className="text-[11px] text-stone-400">Match firmness & position in 4 steps</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full">
                  98% Match Rate
                </span>
              </div>

              <div className="space-y-4 py-4 text-xs">
                <div className="bg-stone-800/60 p-3 rounded-lg border border-stone-700/50 flex justify-between items-center">
                  <span className="text-stone-300">1. What is your primary sleep position?</span>
                  <span className="text-amber-300 font-semibold">Side / Back / Stomach</span>
                </div>
                <div className="bg-stone-800/60 p-3 rounded-lg border border-stone-700/50 flex justify-between items-center">
                  <span className="text-stone-300">2. Do you suffer from back or hip pain?</span>
                  <span className="text-amber-300 font-semibold">Target Lumbar Support</span>
                </div>
                <div className="bg-stone-800/60 p-3 rounded-lg border border-stone-700/50 flex justify-between items-center">
                  <span className="text-stone-300">3. Do you sleep hot at night?</span>
                  <span className="text-amber-300 font-semibold">Cooling Gel Infused</span>
                </div>
              </div>

              <button
                onClick={onOpenQuiz}
                className="w-full bg-stone-100 hover:bg-white text-stone-950 font-semibold py-3 rounded-xl transition-all text-xs flex items-center justify-center space-x-2"
              >
                <span>Start Sleep Preference Quiz</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
