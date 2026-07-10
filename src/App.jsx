import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, CheckCircle2, X } from 'lucide-react';

import ProductGallery from './components/ProductGallery';
import ProductInfo from './components/ProductInfo';
import PersonalizationCard from './components/PersonalizationCard';
import myLogo from './assets/mylogo.avif';


const colors = [
  { name: 'Luxury Gold', hex: '#C8A24C', class: 'bg-[#C8A24C]' },
  { name: 'Matte Black', hex: '#111111', class: 'bg-[#111111]' },
  { name: 'Ghost White', hex: '#FFFFFF', class: 'bg-[#FFFFFF] border border-gray-200' },
  { name: 'Brushed Silver', hex: '#8a8d8f', class: 'bg-[#C0C0C0]' },
  { name: 'Rose Gold', hex: '#B76E79', class: 'bg-gradient-to-tr from-[#B76E79] to-[#FBD5D7]' },
];

export default function App() {
  // Product state hooks
  const [activeColor, setActiveColor] = useState(colors[0]);
  const [activePackage, setActivePackage] = useState('signature');
  const [quantity, setQuantity] = useState(1);

  // Personalization state hooks
  const [isPersonalized, setIsPersonalized] = useState(false);
  const [engravingText, setEngravingText] = useState('');
  const [selectedFont, setSelectedFont] = useState('Modern Script');
  const [letterSpacing, setLetterSpacing] = useState(2);
  const [textSize, setTextSize] = useState(18);
  const [textAlignment, setTextAlignment] = useState('center');
  const [engravingColor, setEngravingColor] = useState('gold');
  const [textPosition, setTextPosition] = useState(50);

  // Toast / Checkout states
  const [toast, setToast] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // Add to cart handler
  const handleAddToCart = () => {
    const pkgLabel = activePackage.charAt(0).toUpperCase() + activePackage.slice(1);
    const personalizationLabel = isPersonalized
      ? `(Laser Etched: "${engravingText || 'Your Name'}" in ${selectedFont})`
      : '(No Engraving)';

    setCartCount((prev) => prev + quantity);

    showToast(
      `Added ${quantity}x Odyssey Tumbler (${activeColor.name}) - ${pkgLabel} Edition ${personalizationLabel} to your cart.`
    );
  };

  const handleQuickAdd = (accessory) => {
    setCartCount((prev) => prev + 1);
    showToast(`Added ${accessory.name} to your cart.`);
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  return (
    <div className="relative bg-white text-luxury-black overflow-x-hidden min-h-screen">

      {/* Luxury Minimal Navigation Header */}
      <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-md border-b border-gray-100/60 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer">
            <img src={myLogo} alt="Odyssey Logo" className="h-7 w-auto object-contain brightness-95 contrast-105" />
          </div>

          <div className="flex items-center gap-6">

            {/* Bag Button */}
            <button className="relative p-1.5 text-luxury-black hover:text-luxury-gold transition-colors focus:outline-none">
              <ShoppingBag size={20} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1.5 bg-luxury-gold text-white text-[8px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="pb-12">
        {/* Asymmetric Hero Product Presentation Section */}
        <section id="hero-gallery" className="max-w-7xl mx-auto px-6 pt-8 md:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">

          {/* Left Hero: Large Product Gallery (60% equivalent span) */}
          <div className="lg:col-span-7 flex w-full">
            <ProductGallery
              activeColor={activeColor}
              isPersonalized={isPersonalized}
              engravingText={engravingText}
              selectedFont={selectedFont}
              letterSpacing={letterSpacing}
              textSize={textSize}
              textAlignment={textAlignment}
              engravingColor={engravingColor}
              textPosition={textPosition}
            />
          </div>

          {/* Right Hero: Product Information panel (40% equivalent span) */}
          <div className="lg:col-span-5 space-y-6">
            <ProductInfo
              colors={colors}
              activeColor={activeColor}
              setActiveColor={setActiveColor}
              activePackage={activePackage}
              setActivePackage={setActivePackage}
              quantity={quantity}
              setQuantity={setQuantity}
              onAddToCart={handleAddToCart}
            />

            {/* Personalization Section embedded within column flow */}
            <PersonalizationCard
              isPersonalized={isPersonalized}
              setIsPersonalized={setIsPersonalized}
              engravingText={engravingText}
              setEngravingText={setEngravingText}
              selectedFont={selectedFont}
              setSelectedFont={setSelectedFont}
              letterSpacing={letterSpacing}
              setLetterSpacing={setLetterSpacing}
              textSize={textSize}
              setTextSize={setTextSize}
              textAlignment={textAlignment}
              setTextAlignment={setTextAlignment}
              engravingColor={engravingColor}
              setEngravingColor={setEngravingColor}
              textPosition={textPosition}
              setTextPosition={setTextPosition}
            />
          </div>
        </section>

      </main>

      {/* Global Shopping Toast notifications */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, x: 50, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed top-24 right-6 z-50 max-w-sm w-full font-sans pointer-events-auto"
          >
            <div className="glassmorphism-dark text-white rounded-2xl p-4 shadow-2xl flex gap-3 border border-white/10 relative">
              <span className="text-luxury-gold mt-0.5">
                <CheckCircle2 size={18} />
              </span>
              <div className="flex-1 space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-luxury-gold">
                  Item Added Successfully
                </h4>
                <p className="text-[10px] text-gray-300 leading-normal font-light">
                  {toast}
                </p>
              </div>
              <button
                onClick={() => setToast(null)}
                className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors focus:outline-none"
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
