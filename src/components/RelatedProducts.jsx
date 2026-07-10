import React from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 'sleeve',
    name: 'Odyssey Leather Carrier',
    price: '$24.00',
    desc: 'Top-grain pebble leather sleeve with gold-plated carabiner clip.',
    img: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'straws',
    name: 'Titanium Straw Pack',
    price: '$14.00',
    desc: 'Set of 2 medical-grade solid titanium straws and velvet roll pouch.',
    img: 'https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'brush',
    name: 'Natural Straw Brush',
    price: '$8.00',
    desc: 'Beechwood handle cleaning rod with natural agave bristles.',
    img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80',
  },
];

export default function RelatedProducts({ onQuickAdd }) {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6 font-sans border-t border-gray-100">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold block">
            Complete Your Set
          </span>
          <h2 className="text-3xl font-normal uppercase tracking-wider text-luxury-black font-playfair">
            Bespoke Accessories
          </h2>
        </div>
        
        <div className="flex items-center gap-1 text-xs uppercase font-semibold tracking-widest text-luxury-darkGray hover:text-luxury-gold transition-colors cursor-pointer group">
          <span>View All Gear</span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Horizontal Slider container */}
      <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[280px] sm:w-[320px] flex-shrink-0 flex flex-col group border border-gray-100/60 bg-white rounded-2xl overflow-hidden hover:-translate-y-2 shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/3] w-full bg-luxury-gray overflow-hidden">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              
              {/* Quick Add floating circle button */}
              <button
                onClick={() => onQuickAdd(product)}
                className="absolute bottom-4 right-4 p-3 bg-luxury-black hover:bg-luxury-gold text-white rounded-full shadow-lg transition-colors focus:outline-none"
                title="Quick Add to Cart"
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Meta content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase font-bold text-luxury-black tracking-wider leading-tight">
                    {product.name}
                  </h3>
                  <span className="text-xs font-semibold text-luxury-black font-sans">
                    {product.price}
                  </span>
                </div>
                <p className="text-[10px] text-luxury-darkGray leading-relaxed">
                  {product.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
