import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlignLeft, AlignCenter, AlignRight, Check, ChevronDown, Sparkles } from 'lucide-react';

const fontsList = [
  'Modern Script',
  'Luxury Serif',
  'Minimal Sans',
  'Classic Roman',
  'Elegant Signature',
  'Monogram',
];

const finishColors = [
  { id: 'gold', name: 'Gold', hex: '#C8A24C', bgClass: 'bg-[#C8A24C]' },
  { id: 'black', name: 'Matte Black', hex: '#111111', bgClass: 'bg-[#111111]' },
  { id: 'white', name: 'Frost White', hex: '#F9F9FB', bgClass: 'bg-[#FFFFFF] border border-gray-200' },
  { id: 'silver', name: 'Sleek Silver', hex: '#8a8d8f', bgClass: 'bg-[#C0C0C0]' },
  { id: 'rosegold', name: 'Rose Gold', hex: '#B76E79', bgClass: 'bg-[#E0B0FF] bg-gradient-to-tr from-[#B76E79] to-[#FBD5D7]' },
];

export default function PersonalizationCard({
  isPersonalized,
  setIsPersonalized,
  engravingText,
  setEngravingText,
  selectedFont,
  setSelectedFont,
  letterSpacing,
  setLetterSpacing,
  textSize,
  setTextSize,
  textAlignment,
  setTextAlignment,
  engravingColor,
  setEngravingColor,
  textPosition,
  setTextPosition,
}) {
  const [isFontDropdownOpen, setIsFontDropdownOpen] = useState(false);

  return (
    <div className="border border-gray-100 rounded-2xl p-6 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
      {/* Header Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-luxury-gold/10 rounded-lg text-luxury-gold">
            <Sparkles size={18} />
          </div>
          <div>
            <h3 className="font-sans font-semibold text-sm tracking-wide text-luxury-black">
              ✨ Personalize Your Tumbler
            </h3>
            <p className="text-xs text-luxury-darkGray font-sans mt-0.5">
              Laser-etched custom engraving
            </p>
          </div>
        </div>

        {/* Custom Toggle Switch */}
        <button
          onClick={() => setIsPersonalized(!isPersonalized)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            isPersonalized ? 'bg-luxury-gold' : 'bg-gray-200'
          }`}
          role="switch"
          aria-checked={isPersonalized}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
              isPersonalized ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Expandable settings */}
      <AnimatePresence initial={false}>
        {isPersonalized && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-5 mt-5 border-t border-gray-100 space-y-5 font-sans">
              {/* Text Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-luxury-black uppercase tracking-wider">
                  Engraving Text
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="Enter text (Max 15 chars)"
                  className="w-full px-4 py-3 bg-[#F9F9FB] border border-gray-100 rounded-xl focus:border-luxury-gold/50 focus:outline-none font-sans text-sm transition-colors text-luxury-black"
                />
              </div>

              {/* Grid of Customization (Font & Finish) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Font Family Dropdown */}
                <div className="space-y-1.5 relative">
                  <label className="text-xs font-semibold text-luxury-black uppercase tracking-wider">
                    Font Family
                  </label>
                  <button
                    onClick={() => setIsFontDropdownOpen(!isFontDropdownOpen)}
                    className="w-full px-4 py-3 bg-[#F9F9FB] border border-gray-100 rounded-xl flex items-center justify-between text-sm text-luxury-black focus:outline-none"
                  >
                    <span>{selectedFont}</span>
                    <ChevronDown size={16} className={`text-luxury-darkGray transition-transform duration-200 ${isFontDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isFontDropdownOpen && (
                      <motion.ul
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-10 w-full mt-1 bg-white border border-gray-100 rounded-xl shadow-lg max-h-48 overflow-y-auto"
                      >
                        {fontsList.map((font) => (
                          <li key={font}>
                            <button
                              onClick={() => {
                                setSelectedFont(font);
                                setIsFontDropdownOpen(false);
                              }}
                              className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#F9F9FB] transition-colors ${
                                selectedFont === font ? 'text-luxury-gold font-medium' : 'text-luxury-black'
                              }`}
                            >
                              {font}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                {/* Engraving Color / Metal Finish Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-luxury-black uppercase tracking-wider">
                    Finish / Color
                  </label>
                  <div className="flex items-center gap-2 pt-1">
                    {finishColors.map((finish) => (
                      <button
                        key={finish.id}
                        onClick={() => setEngravingColor(finish.id)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                          engravingColor === finish.id ? 'scale-110 ring-2 ring-luxury-gold ring-offset-2' : 'hover:scale-105'
                        }`}
                        title={finish.name}
                      >
                        <span className={`w-6 h-6 rounded-full block ${finish.bgClass}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sliders */}
              <div className="space-y-4 pt-1">
                {/* Size Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-luxury-black uppercase tracking-wider">Text Size</span>
                    <span className="text-luxury-darkGray">{textSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={28}
                    step={1}
                    value={textSize}
                    onChange={(e) => setTextSize(Number(e.target.value))}
                    className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                  />
                </div>

                {/* Letter Spacing Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-luxury-black uppercase tracking-wider">Letter Spacing</span>
                    <span className="text-luxury-darkGray">{letterSpacing}px</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={0.5}
                    value={letterSpacing}
                    onChange={(e) => setLetterSpacing(Number(e.target.value))}
                    className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                  />
                </div>

                {/* Vertical Position Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-luxury-black uppercase tracking-wider">Vertical Position</span>
                    <span className="text-luxury-darkGray">{textPosition}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={90}
                    step={1}
                    value={textPosition}
                    onChange={(e) => setTextPosition(Number(e.target.value))}
                    className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                  />
                </div>
              </div>

              {/* Text Alignment */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-luxury-black uppercase tracking-wider">
                  Text Alignment
                </label>
                <div className="flex border border-gray-100 rounded-xl p-1 bg-[#F9F9FB] w-max">
                  <button
                    onClick={() => setTextAlignment('left')}
                    className={`p-2 rounded-lg transition-colors ${
                      textAlignment === 'left' ? 'bg-white shadow-sm text-luxury-gold' : 'text-luxury-darkGray hover:text-luxury-black'
                    }`}
                  >
                    <AlignLeft size={16} />
                  </button>
                  <button
                    onClick={() => setTextAlignment('center')}
                    className={`p-2 rounded-lg transition-colors ${
                      textAlignment === 'center' ? 'bg-white shadow-sm text-luxury-gold' : 'text-luxury-darkGray hover:text-luxury-black'
                    }`}
                  >
                    <AlignCenter size={16} />
                  </button>
                  <button
                    onClick={() => setTextAlignment('right')}
                    className={`p-2 rounded-lg transition-colors ${
                      textAlignment === 'right' ? 'bg-white shadow-sm text-luxury-gold' : 'text-luxury-darkGray hover:text-luxury-black'
                    }`}
                  >
                    <AlignRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
