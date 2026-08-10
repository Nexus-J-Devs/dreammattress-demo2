import React, { useState } from 'react';
import { Star, CheckCircle2, ThumbsUp, Filter, MessageSquare } from 'lucide-react';
import { INITIAL_REVIEWS } from '../data/mattresses';

export const ReviewsSection: React.FC = () => {
  const [filterPosition, setFilterPosition] = useState<string>('all');

  const filteredReviews = filterPosition === 'all'
    ? INITIAL_REVIEWS
    : INITIAL_REVIEWS.filter(r => r.position === filterPosition);

  return (
    <section id="reviews" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
          Real Sleep Transformation
        </span>
        <h2 className="text-3xl font-serif font-bold text-stone-900">
          Over 3,400+ 5-Star Verified Reviews
        </h2>
        <p className="text-xs text-stone-500 font-light">
          Read how Dream Haven mattresses helped side, back, and stomach sleepers eliminate morning stiffness.
        </p>
      </div>

      {/* Ratings Summary Card */}
      <div className="bg-stone-900 text-stone-100 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Left Rating score */}
        <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-stone-800 pb-6 md:pb-0 md:pr-6 space-y-2">
          <div className="text-5xl font-serif font-bold text-amber-400">4.9</div>
          <div className="flex text-amber-400 justify-center md:justify-start">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>
          <p className="text-xs text-stone-400 font-medium">Based on 3,420 verified buyer ratings</p>
        </div>

        {/* Rating Breakdown bars */}
        <div className="md:col-span-8 space-y-2 text-xs">
          {[
            { stars: '5 Stars', percent: 92, count: '3,146' },
            { stars: '4 Stars', percent: 6, count: '205' },
            { stars: '3 Stars', percent: 2, count: '69' },
          ].map(row => (
            <div key={row.stars} className="flex items-center space-x-3">
              <span className="w-16 text-stone-400 font-medium">{row.stars}</span>
              <div className="flex-1 bg-stone-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-2.5 rounded-full"
                  style={{ width: `${row.percent}%` }}
                ></div>
              </div>
              <span className="w-12 text-stone-400 text-right">{row.count}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-4 text-xs">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-stone-500" />
          <span className="font-semibold text-stone-700">Filter by Sleep Position:</span>
        </div>

        <div className="flex space-x-2">
          {['all', 'Side', 'Back', 'Combination'].map(pos => (
            <button
              key={pos}
              onClick={() => setFilterPosition(pos)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filterPosition === pos
                  ? 'bg-amber-400 text-stone-950 font-bold'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {pos === 'all' ? 'All Sleepers' : `${pos} Sleepers`}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReviews.map(rev => (
          <div
            key={rev.id}
            className="bg-stone-50 border border-stone-200 p-6 rounded-2xl space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-stone-900 text-sm">{rev.author}</span>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                      Verified
                    </span>
                  </div>
                  <span className="text-[11px] text-stone-500 font-medium">
                    {rev.position} Sleeper
                  </span>
                </div>

                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>

              <h4 className="font-bold font-serif text-stone-900 text-sm">{rev.title}</h4>
              <p className="text-xs text-stone-600 leading-relaxed font-light">{rev.comment}</p>
            </div>

            <div className="flex justify-between items-center border-t border-stone-200/80 pt-3 text-[11px] text-stone-400">
              <span>{rev.date}</span>
              <span className="flex items-center text-stone-500">
                <ThumbsUp className="w-3 h-3 mr-1 text-stone-400" /> {rev.helpfulCount} found helpful
              </span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};
