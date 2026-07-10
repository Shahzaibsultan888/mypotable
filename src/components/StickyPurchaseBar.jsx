import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

export default function StickyPurchaseBar({
  activeColor,
  activePackage,
  quantity,
  setQuantity,
  onAddToCart,
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show bar when scrolled past 700px (roughly where CTA is on desktop)
      if (window.scrollY > 750) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getTumblerImage = () => {
    switch (activeColor.name.toLowerCase()) {
      case 'matte black':
        return '/odyssey_tumbler_black.png';
      case 'ghost white':
        return '/odyssey_tumbler_white.png';
      case 'brushed silver':
        return '/odyssey_tumbler_silver.png';
      case 'rose gold':
        return '/odyssey_tumbler_rosegold.png';
      case 'luxury gold':
      default:
        return '/odyssey_tumbler_gold.png';
    }
  };

  const getPackagePriceOffset = () => {
    if (activePackage === 'luxury') return 5.0;
    if (activePackage === 'gift') return 10.0;
    return 0;
  };

  const basePrice = 53.50;
  const totalPrice = (basePrice + getPackagePriceOffset()) * quantity;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-40 p-4 flex justify-center pointer-events-none"
        >
          <div className="w-full max-w-4xl glassmorphism rounded-2xl shadow-xl border border-white/20 p-3 md:px-6 flex items-center justify-between gap-4 pointer-events-auto">
            
            {/* Left: Thumbnail & Title */}
            <div className="flex items-center gap-3">
              <img
                src={getTumblerImage()}
                alt="Odyssey Tumbler mini thumbnail"
                className="w-10 h-10 md:w-12 md:h-12 object-contain bg-white/50 rounded-lg p-0.5 border border-gray-100"
              />
              <div className="hidden sm:block text-left font-sans">
                <h4 className="text-xs font-semibold uppercase text-luxury-black tracking-wider leading-tight">
                  Dual Wave: Odyssey™
                </h4>
                <p className="text-[10px] text-luxury-darkGray font-medium mt-0.5">
                  Color: {activeColor.name}
                </p>
              </div>
            </div>

            {/* Right: Price, Mini Stepper, Buy Button */}
            <div className="flex items-center gap-4 ml-auto font-sans">
              <div className="text-right">
                <div className="text-sm font-semibold text-luxury-black">
                  ${totalPrice.toFixed(2)}
                </div>
                <div className="text-[9px] text-luxury-darkGray uppercase tracking-widest">
                  Qty: {quantity}
                </div>
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={onAddToCart}
                className="flex items-center justify-center gap-2 bg-luxury-black hover:bg-luxury-gold text-white text-[10px] font-sans font-semibold tracking-widest uppercase px-5 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-luxury-gold/10 hover:scale-[1.02] active:scale-[0.98]"
              >
                <ShoppingCart size={12} />
                <span>Add to Cart</span>
              </button>
            </div>
            
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
