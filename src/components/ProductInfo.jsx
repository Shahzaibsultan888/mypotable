import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Award, Sparkles, Heart } from 'lucide-react';
import ColorSelector from './ColorSelector';
import PackageSelector from './PackageSelector';
import QuantitySelector from './QuantitySelector';

export default function ProductInfo({
  colors,
  activeColor,
  setActiveColor,
  activePackage,
  setActivePackage,
  quantity,
  setQuantity,
  onAddToCart,
}) {
  return (
    <div className="space-y-6 md:space-y-7 text-luxury-black">
      {/* Reviews & Badges */}
      <div className="flex items-center justify-between">
        <a href="#reviews" className="flex items-center gap-2 group">
          <div className="flex text-luxury-gold">
            {'★★★★★'.split('').map((char, i) => (
              <span key={i} className="text-sm">★</span>
            ))}
          </div>
          <span className="text-xs text-luxury-darkGray font-sans group-hover:text-luxury-gold transition-colors underline underline-offset-4">
            15 Reviews
          </span>
        </a>

        {/* Animated Stock Indicator */}
        <div className="flex items-center gap-2 bg-red-50/50 border border-red-100/60 rounded-full px-3 py-1">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-[10px] uppercase font-sans tracking-widest font-semibold text-red-600">
            Only 6 left in stock
          </span>
        </div>
      </div>

      {/* Typography Title */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-normal leading-tight tracking-wide text-luxury-black uppercase">
          Dual Wave: Odyssey™ <span className="block font-light text-2xl md:text-3xl mt-1 text-luxury-darkGray font-sans tracking-wider">40oz Tumbler</span>
        </h1>
        <p className="text-xs font-sans text-luxury-darkGray tracking-wide">
          Double-wall vacuum-insulated stainless steel. Re-engineered for pure luxury.
        </p>
      </div>

      {/* Pricing Section */}
      <div className="border-y border-gray-100 py-4 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-sans font-light tracking-tight text-luxury-black">
              $53.50
            </span>
            <span className="text-sm font-sans text-luxury-darkGray line-through">
              $69.20
            </span>
            <span className="text-[10px] uppercase font-sans tracking-widest font-bold bg-luxury-gold text-white px-2 py-0.5 rounded">
              Sale -23%
            </span>
          </div>
          
          {/* Shop Pay installments */}
          <p className="text-[10px] font-sans text-luxury-darkGray mt-1.5 flex items-center gap-1.5">
            <span>Or 4 payments of $13.37 with</span>
            <span className="inline-block px-1.5 py-0.5 bg-[#5A31F4]/10 rounded font-bold text-[#5A31F4] text-[9px] tracking-wide uppercase">
              Shop Pay
            </span>
          </p>
        </div>

        <div className="text-right">
          <p className="text-[10px] font-sans text-emerald-600 font-semibold uppercase tracking-widest">
            Free Shipping
          </p>
          <p className="text-[9px] font-sans text-luxury-darkGray mt-0.5">
            Est. delivery: 2-3 business days
          </p>
        </div>
      </div>

      {/* Color Selector Swatches */}
      <ColorSelector colors={colors} activeColor={activeColor} setActiveColor={setActiveColor} />

      {/* Package Options Selection */}
      <PackageSelector activePackage={activePackage} setActivePackage={setActivePackage} />

      {/* Quantity & Buy Button */}
      <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4 pt-2">
        <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
        
        <button
          onClick={onAddToCart}
          className="w-full sm:flex-1 h-[48px] bg-luxury-black hover:bg-luxury-gold text-white text-xs uppercase font-sans font-semibold tracking-[0.2em] rounded-xl transition-all duration-500 shadow-md hover:shadow-luxury-gold/20 flex items-center justify-center gap-2 group relative overflow-hidden active:scale-[0.98]"
        >
          {/* Subtle reflection shine */}
          <span className="absolute top-0 -left-[100%] w-1/2 h-full bg-white/10 skew-x-12 group-hover:animate-shine pointer-events-none" />
          <span>Add to Cart</span>
        </button>
      </div>

      {/* Trust Badges below CTA */}
      <div className="grid grid-cols-3 gap-y-4 gap-x-2 pt-6 border-t border-gray-100 text-center text-luxury-black font-sans">
        <div className="flex flex-col items-center space-y-1.5">
          <span className="text-luxury-gold"><Truck size={18} /></span>
          <span className="text-[9px] uppercase tracking-wider font-semibold">Free Express Shipping</span>
        </div>
        <div className="flex flex-col items-center space-y-1.5">
          <span className="text-luxury-gold"><ShieldCheck size={18} /></span>
          <span className="text-[9px] uppercase tracking-wider font-semibold">Lifetime Warranty</span>
        </div>
        <div className="flex flex-col items-center space-y-1.5">
          <span className="text-luxury-gold"><RotateCcw size={18} /></span>
          <span className="text-[9px] uppercase tracking-wider font-semibold">30-Day Returns</span>
        </div>
        <div className="flex flex-col items-center space-y-1.5">
          <span className="text-luxury-gold"><Award size={18} /></span>
          <span className="text-[9px] uppercase tracking-wider font-semibold">100% BPA Free</span>
        </div>
        <div className="flex flex-col items-center space-y-1.5">
          <span className="text-luxury-gold"><Sparkles size={18} /></span>
          <span className="text-[9px] uppercase tracking-wider font-semibold">Dishwasher Safe</span>
        </div>
        <div className="flex flex-col items-center space-y-1.5">
          <span className="text-luxury-gold"><Heart size={18} /></span>
          <span className="text-[9px] uppercase tracking-wider font-semibold">Food Grade Steel</span>
        </div>
      </div>
    </div>
  );
}
