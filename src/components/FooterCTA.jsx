import React from 'react';
import { Sparkles } from 'lucide-react';

export default function FooterCTA() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-luxury-black text-white py-24 px-6 text-center relative overflow-hidden font-sans border-t border-white/10">
      
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold bg-luxury-gold/10 px-3.5 py-1.5 rounded-full border border-luxury-gold/20">
          <Sparkles size={12} />
          <span>Odyssey™ Bespoke Edition</span>
        </span>

        <h2 className="text-3xl md:text-5xl font-normal leading-tight uppercase tracking-wider text-white font-playfair">
          Elevate Your Everyday Hydration
        </h2>
        
        <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
          Order your Dual Wave: Odyssey™ 40oz Tumbler custom engraved. Free express luxury packaging and lifetime warranty included.
        </p>

        <div className="pt-6">
          <button
            onClick={handleScrollToTop}
            className="bg-white hover:bg-luxury-gold text-luxury-black hover:text-white text-xs uppercase font-semibold tracking-widest px-8 py-4 rounded-xl transition-all duration-300 shadow-lg active:scale-95"
          >
            Customize Your Odyssey
          </button>
        </div>

        {/* Small subtext */}
        <p className="text-[10px] text-gray-500 pt-8 uppercase tracking-widest">
          © {new Date().getFullYear()} Odyssey. All rights reserved.
        </p>
      </div>

    </section>
  );
}
