import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Star, Image as ImageIcon, Filter } from 'lucide-react';

const reviewsData = [
  {
    id: 1,
    name: 'Eleanor V.',
    rating: 5,
    date: 'June 18, 2026',
    color: 'Luxury Gold',
    verified: true,
    title: 'Absolute Masterpiece',
    comment: 'The engraving on this tumbler is so clean and pristine. The luxury gold matches my workstation perfectly. It keeps cold water chilled all day, and I always get compliments in meetings.',
    photo: 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    name: 'Julian K.',
    rating: 5,
    date: 'May 30, 2026',
    color: 'Matte Black',
    verified: true,
    title: 'Sleek & Premium',
    comment: 'Reminds me of Tesla design guidelines—completely minimalist. Matte Black is gorgeous. Double-wall keeps heat in for hours. Fits in my Model Y cup holders with no issue.',
    photo: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    name: 'Sophie R.',
    rating: 5,
    date: 'May 14, 2026',
    color: 'Ghost White',
    verified: true,
    title: 'Flawless laser-etching',
    comment: 'I ordered the custom-engraved signature box version as a gift for myself. The script font engraving is highly detailed and exact. Perfect for daily hydration.',
    photo: null,
  },
  {
    id: 4,
    name: 'Marcus D.',
    rating: 4,
    date: 'April 28, 2026',
    color: 'Brushed Silver',
    verified: true,
    title: 'Rugged Yet High-End',
    comment: 'Excellent thermal retention. Kept my ice frozen over a 20-hour flight. Spout doesn’t leak. Minor scratch on the bottom base plate, but overall phenomenal quality.',
    photo: null,
  },
  {
    id: 5,
    name: 'Elena M.',
    rating: 5,
    date: 'April 19, 2026',
    color: 'Rose Gold',
    verified: true,
    title: 'Stunning Finish',
    comment: 'The rose gold has a soft satin copper reflection that looks gorgeous in natural sunlight. Live personalization tool preview was spot on. Worth every dollar.',
    photo: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80',
  },
];

export default function CustomerReviews() {
  const [filterType, setFilterType] = useState('all'); // all, 5star, photos

  const filteredReviews = reviewsData.filter((review) => {
    if (filterType === '5star') return review.rating === 5;
    if (filterType === 'photos') return !!review.photo;
    return true;
  });

  return (
    <section id="reviews" className="py-24 max-w-7xl mx-auto px-6 font-sans">
      <div className="text-center mb-16 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold">
          Client Testimonials
        </span>
        <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-wider text-luxury-black font-playfair">
          Customer Reviews
        </h2>
        <div className="w-12 h-0.5 bg-luxury-gold mx-auto" />
      </div>

      {/* Grid: Rating Summary & Review Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Summary Metrics */}
        <div className="border border-gray-100 rounded-2xl p-6 bg-white self-start space-y-6 shadow-sm">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-luxury-black">
              Overall Rating
            </h3>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-light text-luxury-black">4.9</span>
              <span className="text-sm text-luxury-darkGray font-medium">/ 5.0</span>
            </div>
            
            {/* Stars */}
            <div className="flex text-luxury-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-xs text-luxury-darkGray">
              Based on 15 verified client submissions
            </p>
          </div>

          {/* Progress bar breakdown */}
          <div className="space-y-2 pt-4 border-t border-gray-100 text-xs">
            <div className="flex items-center justify-between gap-3 text-luxury-black">
              <span className="w-10">5 Star</span>
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-luxury-gold w-[93%]" />
              </div>
              <span className="w-8 text-right font-medium">93%</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-luxury-black">
              <span className="w-10">4 Star</span>
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-luxury-gold w-[7%]" />
              </div>
              <span className="w-8 text-right font-medium">7%</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-luxury-black">
              <span className="w-10">3 Star</span>
              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-luxury-gold w-0" />
              </div>
              <span className="w-8 text-right font-medium">0%</span>
            </div>
          </div>
        </div>

        {/* Right Column: Review List & Filters */}
        <div className="lg:col-span-2 space-y-6">
          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100">
            <div className="flex items-center gap-2 text-xs font-semibold text-luxury-black uppercase tracking-wider">
              <Filter size={14} className="text-luxury-gold" />
              <span>Filter Reviews</span>
            </div>
            
            <div className="flex gap-2">
              {[
                { id: 'all', label: 'All Reviews' },
                { id: '5star', label: '5-Star Only' },
                { id: 'photos', label: 'With Photos' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setFilterType(btn.id)}
                  className={`text-[10px] uppercase font-semibold tracking-wider px-3.5 py-2 rounded-lg border transition-all ${
                    filterType === btn.id
                      ? 'bg-luxury-black text-white border-luxury-black'
                      : 'bg-white text-luxury-darkGray border-gray-100 hover:border-gray-300'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Review Cards */}
          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredReviews.map((review) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="border border-gray-100 rounded-2xl p-6 bg-white space-y-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-luxury-black">{review.name}</span>
                        {review.verified && (
                          <span className="flex items-center gap-1 text-[9px] uppercase font-bold tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                            <CheckCircle2 size={10} className="fill-current text-white" />
                            <span>Verified Buyer</span>
                          </span>
                        )}
                      </div>
                      <div className="flex gap-1.5">
                        <div className="flex text-luxury-gold">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={12}
                              fill={i < review.rating ? 'currentColor' : 'none'}
                              className={i < review.rating ? 'text-luxury-gold' : 'text-gray-200'}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-luxury-darkGray font-medium">
                          Color: {review.color}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-luxury-darkGray">{review.date}</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-luxury-black">{review.title}</h4>
                    <p className="text-xs text-luxury-darkGray leading-relaxed">{review.comment}</p>
                  </div>

                  {/* Review Attachment */}
                  {review.photo && (
                    <div className="w-24 h-24 rounded-xl overflow-hidden shadow-inner border border-gray-100 group cursor-pointer relative">
                      <img src={review.photo} alt="Customer attachment photo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
