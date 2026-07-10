import React from 'react';
import { motion } from 'framer-motion';
import { Box, Sparkles, Gift } from 'lucide-react';

const packageOptions = [
  {
    id: 'signature',
    name: 'Signature Box',
    desc: 'Bespoke drawer-style carton with gold foil embossing.',
    price: 0,
    icon: Box,
  },
  {
    id: 'luxury',
    name: 'Luxury Box',
    desc: 'Velvet-lined matte box with magnetic closure.',
    price: 5.00,
    icon: Sparkles,
  },
  {
    id: 'gift',
    name: 'Gift Edition',
    desc: 'Satin ribbon wrapped chest with gold letter-pressed card.',
    price: 10.00,
    icon: Gift,
  },
];

export default function PackageSelector({ activePackage, setActivePackage }) {
  return (
    <div className="space-y-3 font-sans">
      <label className="text-xs font-semibold text-luxury-black uppercase tracking-wider block">
        Package Option
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {packageOptions.map((pkg) => {
          const Icon = pkg.icon;
          const isSelected = activePackage === pkg.id;

          return (
            <button
              key={pkg.id}
              onClick={() => setActivePackage(pkg.id)}
              className="text-left w-full focus:outline-none"
            >
              <motion.div
                whileHover={{ y: -4, shadow: '0 10px 20px -5px rgba(0,0,0,0.05)' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className={`h-full border rounded-2xl p-4 flex flex-col justify-between transition-colors duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'border-luxury-gold bg-white ring-1 ring-luxury-gold'
                    : 'border-gray-100 bg-[#F9F9FB] hover:border-gray-300'
                }`}
              >
                {/* Check/Accent line */}
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-luxury-gold" />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`p-1.5 rounded-lg transition-colors ${
                        isSelected ? 'bg-luxury-gold/10 text-luxury-gold' : 'bg-gray-100 text-luxury-darkGray'
                      }`}
                    >
                      <Icon size={16} />
                    </span>
                    <span className="text-xs font-semibold text-luxury-black">
                      {pkg.price === 0 ? 'Free' : `+$${pkg.price.toFixed(2)}`}
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-luxury-black leading-tight">
                    {pkg.name}
                  </h4>
                  <p className="text-[10px] text-luxury-darkGray mt-1 leading-normal">
                    {pkg.desc}
                  </p>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
