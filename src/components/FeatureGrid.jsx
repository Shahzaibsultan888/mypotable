import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ThermometerSnowflake, Flame, Zap, Droplet, Coffee, Layers, Compass } from 'lucide-react';

const features = [
  {
    title: 'Double Wall Vacuum',
    desc: 'Advanced copper-plated layer for optimal thermal barrier.',
    icon: Layers,
  },
  {
    title: '100% Leak Proof',
    desc: 'Odyssey seal lid stops spills completely.',
    icon: Shield,
  },
  {
    title: 'Generous 40oz Capacity',
    desc: 'All-day hydration without constant refills.',
    icon: Compass,
  },
  {
    title: 'Cold for 24 Hours',
    desc: 'Preserves ice and temperature all day long.',
    icon: ThermometerSnowflake,
  },
  {
    title: 'Hot for 12 Hours',
    desc: 'Keeps coffee and teas steaming hot.',
    icon: Flame,
  },
  {
    title: 'Cup Holder Friendly',
    desc: 'Tapered base fits standard vehicle consoles.',
    icon: Coffee,
  },
  {
    title: 'Reusable Tritan Straw',
    desc: 'Eco-conscious design with splash guard shield.',
    icon: Zap,
  },
  {
    title: '18/8 Pro Stainless Steel',
    desc: 'Pure taste, zero metallic transfer, rugged durability.',
    icon: Droplet,
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function FeatureGrid() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-t border-gray-100">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-wider text-luxury-black">
          Engineering the Perfect Vessel
        </h2>
        <div className="w-12 h-0.5 bg-luxury-gold mx-auto" />
        <p className="text-sm font-sans text-luxury-darkGray leading-relaxed">
          Every detail is refined to deliver maximum thermal retention, spill prevention, and elegant ergonomics.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {features.map((feature, i) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -6, borderColor: '#C8A24C' }}
              transition={{ duration: 0.3 }}
              className="border border-gray-100 rounded-2xl p-6 bg-white transition-colors duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="w-10 h-10 rounded-xl bg-luxury-gold/5 flex items-center justify-center text-luxury-gold">
                  <Icon size={20} />
                </span>
                
                <h3 className="text-sm font-sans font-semibold uppercase tracking-wider text-luxury-black leading-tight">
                  {feature.title}
                </h3>
                
                <p className="text-xs font-sans text-luxury-darkGray leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
