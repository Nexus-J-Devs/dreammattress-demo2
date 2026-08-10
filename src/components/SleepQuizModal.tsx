import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, ArrowLeft, RefreshCw, ShoppingBag, ShieldCheck } from 'lucide-react';
import { FirmnessLevel, Mattress, MattressSize, QuizState, SleepPosition } from '../types';
import { calculatePrice, getQuizRecommendations, SIZE_OPTIONS } from '../data/mattresses';

interface SleepQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (mattress: Mattress, size: MattressSize) => void;
  onSelectMattressDetails: (mattress: Mattress) => void;
}

export const SleepQuizModal: React.FC<SleepQuizModalProps> = ({
  isOpen,
  onClose,
  onAddToCart,
  onSelectMattressDetails,
}) => {
  const [step, setStep] = useState<number>(1);
  const [quizAnswers, setQuizAnswers] = useState<QuizState>({
    sleepPosition: 'Side',
    firmnessPreference: 'Medium Firm',
    budgetRange: 'any',
    hasBackPain: true,
    isHotSleeper: true,
    hasPartner: true,
  });

  const [selectedSize, setSelectedSize] = useState<MattressSize>('Queen');
  const [addedSuccessId, setAddedSuccessId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleReset = () => {
    setStep(1);
    setQuizAnswers({
      sleepPosition: 'Side',
      firmnessPreference: 'Medium Firm',
      budgetRange: 'any',
      hasBackPain: true,
      isHotSleeper: true,
      hasPartner: true,
    });
  };

  const recommendations = getQuizRecommendations(quizAnswers);
  const topMatch = recommendations[0];
  const runnerUp = recommendations[1];

  const handleAddToCartClick = (mattress: Mattress) => {
    onAddToCart(mattress, selectedSize);
    setAddedSuccessId(mattress.id);
    setTimeout(() => setAddedSuccessId(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200">
        
        {/* Header */}
        <div className="bg-stone-900 text-stone-100 p-6 flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-400 text-stone-950 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-white">Sleep Preference Quiz</h2>
              <p className="text-xs text-stone-400">Find your ideal mattress in 60 seconds</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {step <= 5 && (
          <div className="w-full bg-stone-100 h-1.5">
            <div
              className="bg-amber-500 h-1.5 transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            ></div>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 md:p-8">
          
          {/* STEP 1: Sleep Position */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Question 1 of 5</span>
                <h3 className="text-xl font-serif font-bold text-stone-900">What is your primary sleeping position?</h3>
                <p className="text-xs text-stone-500">Your position determines how weight is distributed on pressure points.</p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  { pos: 'Side', title: 'Side Sleeper', desc: 'Needs shoulder & hip contouring cushioning' },
                  { pos: 'Back', title: 'Back Sleeper', desc: 'Requires spine & lower lumbar support' },
                  { pos: 'Stomach', title: 'Stomach Sleeper', desc: 'Needs firm surface to prevent hip sagging' },
                  { pos: 'Combination', title: 'Combination', desc: 'Needs responsive bounce for easy movement' },
                ].map(item => (
                  <button
                    key={item.pos}
                    onClick={() => {
                      setQuizAnswers(prev => ({ ...prev, sleepPosition: item.pos as SleepPosition }));
                    }}
                    className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                      quizAnswers.sleepPosition === item.pos
                        ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-400/20'
                        : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-stone-900 text-sm">{item.title}</span>
                      {quizAnswers.sleepPosition === item.pos && (
                        <div className="w-4 h-4 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center text-[10px]">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-2 font-light">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Firmness Preference */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Question 2 of 5</span>
                <h3 className="text-xl font-serif font-bold text-stone-900">How firm do you like your mattress?</h3>
                <p className="text-xs text-stone-500">Select the feel that keeps your body most relaxed.</p>
              </div>

              <div className="space-y-3">
                {[
                  { level: 'Soft', label: 'Plush & Soft (3-4/10)', desc: 'Deep sink-in hug feeling' },
                  { level: 'Medium Soft', label: 'Medium Soft (4-5/10)', desc: 'Gentle contouring with slight bounce' },
                  { level: 'Medium', label: 'Medium Balanced (5-6/10)', desc: 'Universal fit for most body types' },
                  { level: 'Medium Firm', label: 'Medium Firm (6.5-7/10)', desc: '#1 recommended by physical therapists' },
                  { level: 'Firm', label: 'Firm & Rigid (8-9/10)', desc: 'Extra lift with minimal sinkage' },
                  { level: 'Unsure', label: 'Not sure / Help me choose', desc: 'We will match based on sleep position & pain' },
                ].map(item => (
                  <button
                    key={item.level}
                    onClick={() => {
                      setQuizAnswers(prev => ({ ...prev, firmnessPreference: item.level as any }));
                    }}
                    className={`w-full p-3.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                      quizAnswers.firmnessPreference === item.level
                        ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-400/20'
                        : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    <div>
                      <span className="font-semibold text-stone-900 text-sm block">{item.label}</span>
                      <span className="text-xs text-stone-500 font-light">{item.desc}</span>
                    </div>
                    {quizAnswers.firmnessPreference === item.level && (
                      <div className="w-5 h-5 rounded-full bg-amber-500 text-stone-950 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Back & Joint Pain */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Question 3 of 5</span>
                <h3 className="text-xl font-serif font-bold text-stone-900">Do you experience back, hip, or neck stiffness?</h3>
                <p className="text-xs text-stone-500">We incorporate targeted 5-zone ergonomic lumbar support models.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setQuizAnswers(prev => ({ ...prev, hasBackPain: true }))}
                  className={`p-6 rounded-2xl border text-left transition-all ${
                    quizAnswers.hasBackPain
                      ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-400/20'
                      : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-stone-900 text-base">Yes, I wake up sore</span>
                    {quizAnswers.hasBackPain && (
                      <span className="w-5 h-5 bg-amber-500 text-stone-950 rounded-full flex items-center justify-center text-xs font-bold">✓</span>
                    )}
                  </div>
                  <p className="text-xs text-stone-600">Prioritize mattresses with reinforced lumbar zones & spinal alignment technology.</p>
                </button>

                <button
                  onClick={() => setQuizAnswers(prev => ({ ...prev, hasBackPain: false }))}
                  className={`p-6 rounded-2xl border text-left transition-all ${
                    !quizAnswers.hasBackPain
                      ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-400/20'
                      : 'border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-stone-900 text-base">No major soreness</span>
                    {!quizAnswers.hasBackPain && (
                      <span className="w-5 h-5 bg-amber-500 text-stone-950 rounded-full flex items-center justify-center text-xs font-bold">✓</span>
                    )}
                  </div>
                  <p className="text-xs text-stone-600">Focus on general luxury comfort, cooling airflow, and durability.</p>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Sleep Temperature & Partner */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Question 4 of 5</span>
                <h3 className="text-xl font-serif font-bold text-stone-900">What else matters for your sleep environment?</h3>
                <p className="text-xs text-stone-500">Select any factors that affect your rest.</p>
              </div>

              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                  quizAnswers.isHotSleeper ? 'border-amber-500 bg-amber-50/60' : 'border-stone-200 hover:bg-stone-50'
                }`}>
                  <div>
                    <span className="font-semibold text-stone-900 text-sm block">I tend to sleep hot / night sweats</span>
                    <span className="text-xs text-stone-500">Filters for phase-change gel memory foam & natural latex</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={quizAnswers.isHotSleeper}
                    onChange={(e) => setQuizAnswers(prev => ({ ...prev, isHotSleeper: e.target.checked }))}
                    className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                  />
                </label>

                <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                  quizAnswers.hasPartner ? 'border-amber-500 bg-amber-50/60' : 'border-stone-200 hover:bg-stone-50'
                }`}>
                  <div>
                    <span className="font-semibold text-stone-900 text-sm block">I sleep with a partner or pet</span>
                    <span className="text-xs text-stone-500">Filters for zero-motion-transfer individually pocketed coils</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={quizAnswers.hasPartner}
                    onChange={(e) => setQuizAnswers(prev => ({ ...prev, hasPartner: e.target.checked }))}
                    className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}

          {/* STEP 5: Budget Range */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="text-center space-y-1">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Question 5 of 5</span>
                <h3 className="text-xl font-serif font-bold text-stone-900">What is your target budget for a Queen size?</h3>
                <p className="text-xs text-stone-500">All mattresses include our 100-Night Trial & 10-Year Warranty.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'budget', name: 'Essential Luxury', price: '$800 - $1,000' },
                  { id: 'mid', name: 'Premium Hybrid', price: '$1,000 - $1,400' },
                  { id: 'luxury', name: 'Grand Reserve', price: '$1,500+' },
                ].map(b => (
                  <button
                    key={b.id}
                    onClick={() => setQuizAnswers(prev => ({ ...prev, budgetRange: b.id as any }))}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      quizAnswers.budgetRange === b.id
                        ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-400/20 font-bold'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <span className="text-xs text-stone-500 block uppercase font-medium">{b.name}</span>
                    <span className="text-base text-stone-900 font-bold mt-1 block">{b.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* RESULTS SCREEN (Step 6) */}
          {step === 6 && topMatch && (
            <div className="space-y-6">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
                <div className="inline-flex items-center space-x-1.5 bg-amber-500 text-stone-950 font-bold px-3 py-1 rounded-full text-xs mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{topMatch.matchScore}% Personalized Match</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Your Perfect Match: {topMatch.mattress.name}
                </h3>
                <p className="text-xs text-stone-600 mt-1 max-w-lg mx-auto">
                  Based on your {quizAnswers.sleepPosition} sleeping position, preference for {quizAnswers.firmnessPreference} feel, and comfort preferences.
                </p>
              </div>

              {/* Match Reasons */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">Why it matches your profile:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {topMatch.matchReasons.map((reason, idx) => (
                    <div key={idx} className="flex items-start space-x-2 bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                      <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-stone-700">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Card Highlight */}
              <div className="bg-stone-900 text-white rounded-2xl p-5 border border-stone-800 flex flex-col sm:flex-row gap-5 items-center">
                <img
                  src={topMatch.mattress.image}
                  alt={topMatch.mattress.name}
                  className="w-full sm:w-36 h-36 object-cover rounded-xl shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-2 flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-amber-400 font-bold text-xs uppercase tracking-wider">{topMatch.mattress.badge}</span>
                      <h4 className="text-lg font-bold font-serif">{topMatch.mattress.name}</h4>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-stone-400 line-through block">${topMatch.mattress.originalPrice}</span>
                      <span className="text-xl font-bold text-amber-300">
                        ${calculatePrice(topMatch.mattress.basePrice, selectedSize)}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-300 font-light">{topMatch.mattress.tagline}</p>

                  {/* Size Selector */}
                  <div className="flex items-center space-x-2 pt-2">
                    <span className="text-xs text-stone-400 font-medium">Select Size:</span>
                    <select
                      value={selectedSize}
                      onChange={(e) => setSelectedSize(e.target.value as MattressSize)}
                      className="bg-stone-800 text-white text-xs px-2.5 py-1.5 rounded-lg border border-stone-700 font-medium"
                    >
                      {SIZE_OPTIONS.map(s => (
                        <option key={s.name} value={s.name}>
                          {s.name} ({s.dimensions})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex space-x-3 pt-3">
                    <button
                      onClick={() => handleAddToCartClick(topMatch.mattress)}
                      className="flex-1 bg-amber-400 hover:bg-amber-300 text-stone-950 font-semibold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center space-x-2 shadow-md"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {addedSuccessId === topMatch.mattress.id ? 'Added to Cart! ✓' : 'Add to Cart (Risk-Free Trial)'}
                      </span>
                    </button>

                    <button
                      onClick={() => {
                        onClose();
                        onSelectMattressDetails(topMatch.mattress);
                      }}
                      className="bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 py-2.5 px-3 rounded-xl text-xs font-medium"
                    >
                      View Specs
                    </button>
                  </div>
                </div>
              </div>

              {/* Guarantees Note */}
              <div className="flex justify-around items-center text-stone-500 text-[11px] border-t border-stone-200 pt-3">
                <span className="flex items-center"><ShieldCheck className="w-3.5 h-3.5 mr-1 text-amber-600" /> 100-Night Free Trial</span>
                <span>•</span>
                <span>Free Shipping & Returns</span>
                <span>•</span>
                <span>10-Year Full Warranty</span>
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation */}
        <div className="bg-stone-50 px-6 py-4 border-t border-stone-200 flex justify-between items-center">
          {step < 6 ? (
            <>
              <button
                onClick={handleBack}
                disabled={step === 1}
                className="flex items-center space-x-1 text-xs font-semibold text-stone-600 hover:text-stone-900 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              <button
                onClick={() => {
                  if (step === 5) {
                    setStep(6);
                  } else {
                    handleNext();
                  }
                }}
                className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-5 py-2.5 rounded-xl text-xs shadow-sm transition-all"
              >
                <span>{step === 5 ? 'Get Recommendations' : 'Next Question'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <div className="w-full flex justify-between items-center">
              <button
                onClick={handleReset}
                className="flex items-center space-x-1.5 text-xs text-stone-600 hover:text-stone-900 font-medium"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>
              <button
                onClick={onClose}
                className="bg-stone-900 text-white hover:bg-stone-800 text-xs font-medium px-5 py-2 rounded-xl"
              >
                Done
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
