import React, { useState } from 'react';
import { X, Check, Plus, ShoppingBag, Scale, Sparkles, Star } from 'lucide-react';
import { Mattress, MattressSize } from '../types';
import { MATTRESSES, calculatePrice, SIZE_OPTIONS } from '../data/mattresses';

interface ComparisonToolProps {
  isOpen: boolean;
  onClose: () => void;
  selectedIds: string[];
  onRemoveFromCompare: (id: string) => void;
  onAddToCompare: (id: string) => void;
  onAddToCart: (mattress: Mattress, size: MattressSize) => void;
}

export const ComparisonTool: React.FC<ComparisonToolProps> = ({
  isOpen,
  onClose,
  selectedIds,
  onRemoveFromCompare,
  onAddToCompare,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<MattressSize>('Queen');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  if (!isOpen) return null;

  const compareMattresses = MATTRESSES.filter(m => selectedIds.includes(m.id));

  const handleAddClick = (mattress: Mattress) => {
    onAddToCart(mattress, selectedSize);
    setAddedIds(prev => ({ ...prev, [mattress.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [mattress.id]: false }));
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-stone-900 text-stone-100 p-6 flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-stone-950 flex items-center justify-center font-bold">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-white">Mattress Comparison Matrix</h2>
              <p className="text-xs text-stone-400">Comparing {compareMattresses.length} of 3 mattresses side-by-side</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-xs">
              <span className="text-stone-400">Compare Size:</span>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value as MattressSize)}
                className="bg-stone-800 text-white px-3 py-1.5 rounded-lg border border-stone-700 text-xs font-semibold"
              >
                {SIZE_OPTIONS.map(s => (
                  <option key={s.name} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          
          {compareMattresses.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto text-stone-400">
                <Scale className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-serif font-bold text-stone-900">No Mattresses Selected for Comparison</h3>
              <p className="text-xs text-stone-500 max-w-md mx-auto">
                Select 2 or 3 mattresses from the catalog below to compare firmness, cooling ratings, materials, and trial periods side-by-side.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 max-w-2xl mx-auto">
                {MATTRESSES.slice(0, 3).map(m => (
                  <button
                    key={m.id}
                    onClick={() => onAddToCompare(m.id)}
                    className="p-3 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-400 rounded-xl text-left transition-all text-xs flex items-center justify-between"
                  >
                    <div>
                      <span className="font-semibold text-stone-900 block">{m.name}</span>
                      <span className="text-stone-500 text-[11px]">${m.basePrice} Queen</span>
                    </div>
                    <Plus className="w-4 h-4 text-amber-600" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr>
                    <th className="p-3 bg-stone-50 font-bold text-stone-500 w-44 uppercase tracking-wider rounded-tl-xl border-b border-stone-200">
                      Feature
                    </th>
                    {compareMattresses.map(m => (
                      <th key={m.id} className="p-4 bg-stone-50/50 border-b border-stone-200 min-w-[220px]">
                        <div className="relative space-y-2">
                          <button
                            onClick={() => onRemoveFromCompare(m.id)}
                            className="absolute -top-1 -right-1 p-1 bg-stone-200 hover:bg-stone-300 rounded-full text-stone-700"
                            title="Remove from compare"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <img
                            src={m.image}
                            alt={m.name}
                            className="w-full h-28 object-cover rounded-xl"
                            referrerPolicy="no-referrer"
                          />
                          <span className="inline-block bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                            {m.badge}
                          </span>
                          <h4 className="font-serif font-bold text-stone-900 text-sm leading-snug">{m.name}</h4>
                          <div className="flex items-center space-x-1 text-amber-500">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span className="font-bold text-stone-900 text-xs">{m.rating}</span>
                            <span className="text-stone-400">({m.reviewCount})</span>
                          </div>
                        </div>
                      </th>
                    ))}

                    {compareMattresses.length < 3 && (
                      <th className="p-4 bg-stone-50/30 border-b border-stone-200 min-w-[180px] text-center vertical-middle">
                        <div className="p-6 border-2 border-dashed border-stone-300 rounded-2xl flex flex-col items-center justify-center space-y-2">
                          <Plus className="w-6 h-6 text-stone-400" />
                          <span className="text-xs text-stone-500 font-medium">Add another mattress</span>
                          <div className="space-y-1 w-full pt-2">
                            {MATTRESSES.filter(m => !selectedIds.includes(m.id)).slice(0, 2).map(m => (
                              <button
                                key={m.id}
                                onClick={() => onAddToCompare(m.id)}
                                className="w-full text-[10px] bg-white border border-stone-200 hover:border-amber-400 px-2 py-1 rounded text-stone-700 truncate font-medium"
                              >
                                + {m.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-stone-200 text-stone-700 font-medium">
                  {/* Price */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Price ({selectedSize})</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4">
                        <span className="text-base font-bold text-stone-900">
                          ${calculatePrice(m.basePrice, selectedSize)}
                        </span>
                        <span className="text-stone-400 text-[11px] line-through ml-2">
                          ${calculatePrice(m.originalPrice, selectedSize)}
                        </span>
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Firmness */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Firmness Level</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4 space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-bold text-stone-900">{m.firmnessLevel}</span>
                          <span className="text-stone-500">{m.firmnessRating}/10</span>
                        </div>
                        <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-amber-500 h-2 rounded-full"
                            style={{ width: `${(m.firmnessRating / 10) * 100}%` }}
                          ></div>
                        </div>
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Primary Material */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Core Materials</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4 font-semibold text-stone-800">
                        {m.primaryMaterial}
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Height */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Profile Height</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4 text-stone-800">
                        {m.heightInches}" Ultra Profile
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Cooling Rating */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Cooling & Airflow</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4">
                        <span className="font-bold text-amber-700">{m.coolingScore} / 5.0</span>
                        <p className="text-[11px] text-stone-500">
                          {m.coolingScore >= 4.8 ? 'Advanced Phase-Change Gel' : 'Breathable Foam Mesh'}
                        </p>
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Motion Isolation */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Motion Isolation</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4">
                        <span className="font-bold text-stone-900">{m.motionIsolation} / 5.0</span>
                        <p className="text-[11px] text-stone-500">Zero partner movement disruption</p>
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Back Pain Support */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Lumbar Pain Relief</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4">
                        {m.idealForBackPain ? (
                          <span className="inline-flex items-center text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold text-[11px]">
                            <Check className="w-3.5 h-3.5 mr-1 stroke-[3]" /> Target Ergonomic
                          </span>
                        ) : (
                          <span className="text-stone-400">Standard Support</span>
                        )}
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Trial & Warranty */}
                  <tr className="hover:bg-stone-50/50">
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Trial & Warranty</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4 text-stone-800">
                        <div>{m.trialDays}-Night Trial</div>
                        <div className="text-stone-500 text-[11px]">{m.warrantyYears}-Year Warranty</div>
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>

                  {/* Action row */}
                  <tr>
                    <td className="p-3 font-bold text-stone-900 bg-stone-50/80">Order Action</td>
                    {compareMattresses.map(m => (
                      <td key={m.id} className="p-4">
                        <button
                          onClick={() => handleAddClick(m)}
                          className="w-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold py-2.5 px-3 rounded-xl transition-all text-xs flex items-center justify-center space-x-1.5 shadow-sm"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{addedIds[m.id] ? 'Added!' : 'Add to Cart'}</span>
                        </button>
                      </td>
                    ))}
                    {compareMattresses.length < 3 && <td />}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-4 border-t border-stone-200 flex justify-between items-center text-xs">
          <span className="text-stone-500">
            Need help deciding? Call our sleep experts at <strong className="text-stone-900">+1 (555) 012-9943</strong>
          </span>
          <button
            onClick={onClose}
            className="bg-stone-900 text-white font-medium px-5 py-2 rounded-xl hover:bg-stone-800"
          >
            Close Matrix
          </button>
        </div>

      </div>
    </div>
  );
};
