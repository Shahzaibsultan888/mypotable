import React from 'react';
import { Check, X } from 'lucide-react';

const specs = [
  { name: 'Capacity', odyssey: '40 oz (1,180 ml)', standard: '32 oz (950 ml)' },
  { name: 'Material Base', odyssey: '18/8 Pro-Grade Stainless Steel', standard: 'Thin 201 Recycled Steel / Plastic' },
  { name: 'Vacuum Barrier', odyssey: 'Double-wall with Inner Copper Coating', standard: 'Basic single-wall air barrier' },
  { name: 'Cold Insulation', odyssey: '24 Hours (Preserved Ice)', standard: '4 - 6 Hours (Rapid condensation)' },
  { name: 'Hot Insulation', odyssey: '12 Hours (Steaming Hot)', standard: '2 - 3 Hours (Cooling down)' },
  { name: 'Dishwasher Safe', odyssey: 'Yes (Bespoke scratch-free coat)', standard: 'Hand-wash only (Paint chips easily)' },
  { name: 'Lid System', odyssey: 'Spill-free Odyssey™ Gasket Seals', standard: 'Loose plastic slide lids (Prone to spills)' },
  { name: 'Warranty Scope', odyssey: 'Bespoke Lifetime Warranty', standard: '30-Day limited vendor policy' },
];

export default function ProductSpecs() {
  return (
    <section className="py-20 bg-luxury-gray border-y border-gray-100">
      <div className="max-w-4xl mx-auto px-6 font-sans">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-luxury-gold">
            Bespoke Standards
          </span>
          <h2 className="text-3xl md:text-4xl font-normal uppercase tracking-wider text-luxury-black font-playfair">
            Product Specifications
          </h2>
          <div className="w-12 h-0.5 bg-luxury-gold mx-auto" />
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-gray-200/60 shadow-sm bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="p-5 text-xs uppercase tracking-wider font-semibold text-luxury-black">
                  Features
                </th>
                <th className="p-5 text-xs uppercase tracking-wider font-bold text-luxury-gold flex items-center gap-2">
                  <span>Odyssey™ Tumbler</span>
                  <span className="bg-luxury-gold/10 text-luxury-gold text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-widest">
                    Best
                  </span>
                </th>
                <th className="p-5 text-xs uppercase tracking-wider font-semibold text-luxury-darkGray">
                  Standard Tumbler
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {specs.map((spec, i) => (
                <tr key={i} className="hover:bg-luxury-gray/50 transition-colors">
                  <td className="p-5 font-semibold text-luxury-black text-xs uppercase tracking-wider">
                    {spec.name}
                  </td>
                  <td className="p-5 text-luxury-black font-medium">
                    <div className="flex items-center gap-2">
                      <span className="p-0.5 rounded-full bg-emerald-50 text-emerald-600">
                        <Check size={12} />
                      </span>
                      <span>{spec.odyssey}</span>
                    </div>
                  </td>
                  <td className="p-5 text-luxury-darkGray font-light">
                    <div className="flex items-center gap-2">
                      <span className="p-0.5 rounded-full bg-red-50 text-red-400">
                        <X size={12} />
                      </span>
                      <span>{spec.standard}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
