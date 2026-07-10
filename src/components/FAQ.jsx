import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How long does custom laser engraving take?',
    a: 'Every bespoke engraving is prepared and etched in-house by our design team. Custom orders are dispatched within 24 to 48 hours of order confirmation. Express shipping is free and takes an estimated 2 to 3 business days.',
  },
  {
    q: 'Is the engraving scratch-resistant and dishwasher-safe?',
    a: 'Absolutely. We use precision CNC fiber lasers to etch directly through the powder coat finish, exposing the medical-grade 18/8 stainless steel beneath. The engraving is structural, completely permanent, will not peel, and is 100% dishwasher safe.',
  },
  {
    q: 'What is included in the Gift Edition packaging upgrade?',
    a: 'The Gift Edition features a heavy-gauge rigid presentation chest wrapped in a hand-tied black satin ribbon. It includes a custom laser-etched steel straw cleaner, a matching velvet travel pouch, and a premium gold letter-pressed card printed with your personalized message.',
  },
  {
    q: 'How does the Double-Wall vacuum insulation perform so well?',
    a: 'Unlike traditional insulated bottles, the Odyssey tumbler utilizes an internal copper-plated thermal barrier inside the vacuum shell. The copper foil acts as an infrared mirror, reflecting radiant heat back and ensuring temperatures stay stable (Cold 24h, Hot 12h) without sweat.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 max-w-3xl mx-auto px-6 font-sans">
      <div className="text-center mb-16 space-y-4">
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold">
          Product Inquiries
        </span>
        <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-wider text-luxury-black font-playfair">
          Frequently Asked Questions
        </h2>
        <div className="w-12 h-0.5 bg-luxury-gold mx-auto" />
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;

          return (
            <div
              key={i}
              className={`border rounded-2xl transition-all duration-500 overflow-hidden ${
                isOpen ? 'border-luxury-gold bg-white shadow-sm' : 'border-gray-100 bg-[#F9F9FB] hover:border-gray-300'
              }`}
            >
              <button
                onClick={() => toggleFAQ(i)}
                className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none"
              >
                <span className="text-sm font-semibold text-luxury-black tracking-wide">
                  {faq.q}
                </span>
                <span
                  className={`p-1 bg-white border border-gray-100 rounded-full text-luxury-darkGray shadow-sm transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-luxury-gold border-luxury-gold/20' : ''
                  }`}
                >
                  <ChevronDown size={14} />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-6 text-xs text-luxury-darkGray leading-relaxed border-t border-gray-100/50 pt-4 bg-white">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
