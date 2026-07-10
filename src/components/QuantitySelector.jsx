import React from 'react';
import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ quantity, setQuantity }) {
  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increment = () => {
    setQuantity(quantity + 1);
  };

  return (
    <div className="space-y-3 font-sans">
      <label className="text-xs font-semibold text-luxury-black uppercase tracking-wider block">
        Quantity
      </label>
      
      <div className="flex items-center border border-gray-100 rounded-xl bg-[#F9F9FB] p-1 w-max">
        <button
          onClick={decrement}
          className="p-2.5 rounded-lg text-luxury-darkGray hover:text-luxury-black hover:bg-white hover:shadow-sm transition-all duration-200"
          aria-label="Decrease quantity"
        >
          <Minus size={14} />
        </button>
        <span className="w-12 text-center text-sm font-semibold text-luxury-black select-none">
          {quantity}
        </span>
        <button
          onClick={increment}
          className="p-2.5 rounded-lg text-luxury-darkGray hover:text-luxury-black hover:bg-white hover:shadow-sm transition-all duration-200"
          aria-label="Increase quantity"
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}
