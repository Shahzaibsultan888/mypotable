import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fontClasses = {
  'Modern Script': 'font-playfair italic font-light tracking-wide',
  'Luxury Serif': 'font-playfair font-normal',
  'Minimal Sans': 'font-sans font-light uppercase',
  'Classic Roman': 'font-serif font-medium tracking-widest uppercase',
  'Elegant Signature': 'font-cursive text-3xl font-light',
  'Monogram': 'font-sans font-bold tracking-[0.3em] uppercase text-4xl',
};

// Map font display names to actual inline font styles if they require special fonts
const fontStyles = {
  'Modern Script': { fontFamily: "'Playfair Display', serif", fontStyle: "italic" },
  'Luxury Serif': { fontFamily: "'Playfair Display', serif" },
  'Minimal Sans': { fontFamily: "'Outfit', sans-serif" },
  'Classic Roman': { fontFamily: "'Cinzel', serif" },
  'Elegant Signature': { fontFamily: "'Great Vibes', cursive" },
  'Monogram': { fontFamily: "'Outfit', sans-serif", fontWeight: "bold" },
};

const engravingColors = {
  gold: 'engraving-gold',
  black: 'engraving-black',
  white: 'engraving-white',
  silver: 'engraving-silver',
  rosegold: 'engraving-rosegold',
};

export default function LiveEngravingPreview({
  activeColor,
  isPersonalized,
  engravingText,
  selectedFont,
  letterSpacing,
  textSize,
  textAlignment,
  engravingColor,
  textPosition = 50, // percentage from top of printable zone
}) {
  const engravingClass = engravingColors[engravingColor] || 'engraving-gold';
  const customFont = fontStyles[selectedFont] || {};

  // Custom styling for font customization
  const textStyle = {
    ...customFont,
    letterSpacing: `${letterSpacing}px`,
    fontSize: `${textSize}px`,
    textAlign: textAlignment,
    top: `${textPosition}%`,
    transform: 'translateY(-50%)',
    transition: 'all 0.15s ease-out',
  };

  // Get image based on active color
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

  return (
    <div className="relative w-full aspect-[4/5] bg-[#F9F9FB] rounded-2xl overflow-hidden flex items-center justify-center border border-gray-100 shadow-sm">
      {/* Product Image */}
      <img
        src={getTumblerImage()}
        alt={`Dual Wave Odyssey 40oz Tumbler - ${activeColor.name}`}
        className="w-[85%] h-[85%] object-contain select-none transition-all duration-700 pointer-events-none"
      />

      {/* Engraving Overlay Area */}
      <AnimatePresence>
        {isPersonalized && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            {/* Safe engraving boundary box (visual aid) */}
            <div className="absolute top-[42%] left-[30%] right-[30%] h-[30%] border border-dashed border-luxury-gold/30 rounded flex items-center justify-center">
              <span className="absolute -top-5 left-1/2 transform -translate-x-1/2 text-[10px] text-luxury-gold/60 uppercase font-sans tracking-widest font-medium">
                Engraving Zone
              </span>

              {/* The Engraving Text */}
              <div
                style={textStyle}
                className={`absolute w-full px-2 break-all overflow-hidden flex flex-col justify-center leading-none ${engravingClass}`}
              >
                {engravingText || "Your Name"}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Brand watermark overlay */}
      <div className="absolute bottom-6 left-6 flex items-center gap-2">
        <span className="text-[10px] tracking-[0.25em] font-sans font-semibold text-luxury-black/30 uppercase">
          Odyssey™ Bespoke
        </span>
      </div>

      <div className="absolute top-6 right-6">
        <span className="text-[10px] px-2 py-1 bg-white/80 border border-gray-100 rounded text-luxury-black/60 font-sans uppercase tracking-widest font-medium">
          3D Studio
        </span>
      </div>
    </div>
  );
}
