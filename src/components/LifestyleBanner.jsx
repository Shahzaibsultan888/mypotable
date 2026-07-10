import React from 'react';
import { motion } from 'framer-motion';

export default function LifestyleBanner() {
  return (
    <section className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden flex items-center justify-center">
      {/* Background Image with Zoom effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 pointer-events-none"
        style={{ 
          backgroundImage: "url('/odyssey_lifestyle.png')",
          backgroundAttachment: 'local'
        }}
      />
      
      {/* Dark Luxury Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />

      {/* Editorial Slogan overlay */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="space-y-3"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] font-sans font-semibold text-luxury-gold">
            The Odyssey Philosophy
          </span>
          <h2 className="text-4xl md:text-6xl font-normal leading-tight uppercase tracking-wide">
            Designed for adventure.<br/>
            <span className="font-light text-3xl md:text-5xl tracking-normal normal-case italic font-playfair text-gray-200">
              Crafted for everyday luxury.
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="pt-4"
        >
          <button
            onClick={() => {
              const el = document.getElementById('why-choose');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 border border-white hover:border-luxury-gold text-white hover:text-luxury-gold text-xs uppercase font-sans font-semibold tracking-widest rounded-xl transition-all duration-300 bg-white/5 backdrop-blur-sm"
          >
            Explore More
          </button>
        </motion.div>
      </div>
    </section>
  );
}
