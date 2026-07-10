import React from 'react';
import { motion } from 'framer-motion';

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-24 space-y-24 max-w-7xl mx-auto px-6 font-sans">
      
      {/* Block 1: Left Image, Right Text */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md group bg-gray-50 border border-gray-100"
        >
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
            alt="Double-walled steel manufacturing"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms]"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-gold">
            Uncompromising Standards
          </span>
          <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-wide text-luxury-black font-playfair leading-tight">
            Double-Wall Vacuum Insulation
          </h2>
          <p className="text-sm text-luxury-darkGray leading-relaxed">
            Engineered with a 0.2mm internal copper-plated thermal barrier and vacuum seal, the Odyssey tumbler completely eliminates thermal transfer. This keeps cold drinks ice-cold for 24 hours, and warm drinks hot for 12 hours.
          </p>
          <div className="pt-2">
            <span className="text-xs uppercase tracking-widest font-semibold border-b border-luxury-gold pb-1.5 text-luxury-black hover:text-luxury-gold cursor-pointer transition-colors">
              Read Our Performance Lab Reports
            </span>
          </div>
        </motion.div>
      </div>

      {/* Block 2: Right Image, Left Text (Alternating) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:flex-row-reverse">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="space-y-6 lg:order-1"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-gold">
            Bespoke Customization
          </span>
          <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-wide text-luxury-black font-playfair leading-tight">
            Precision Laser Etching
          </h2>
          <p className="text-sm text-luxury-darkGray leading-relaxed">
            Every personalized Odyssey tumbler is laser-etched in-house using cutting-edge CNC laser machinery. We etch through the powder coating to expose the surgical-grade stainless steel beneath, achieving permanent, surgical-precision metallic texturing that will never fade, peel, or scratch.
          </p>
          <div className="pt-2">
            <span 
              onClick={() => {
                const el = document.getElementById('hero-gallery');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-xs uppercase tracking-widest font-semibold border-b border-luxury-gold pb-1.5 text-luxury-black hover:text-luxury-gold cursor-pointer transition-colors"
            >
              Start Personalizing Now
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md group lg:order-2 bg-gray-50 border border-gray-100"
        >
          <img
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
            alt="Laser etching machine detail"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1200ms]"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
        </motion.div>
      </div>

    </section>
  );
}
