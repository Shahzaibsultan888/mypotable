import React from 'react';

export default function ColorSelector({ colors, activeColor, setActiveColor }) {
  return (
    <div className="space-y-3 font-sans">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-luxury-black">
          Color: <span className="font-normal text-luxury-darkGray">{activeColor.name}</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => setActiveColor(color)}
            className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              activeColor.name === color.name
                ? 'ring-2 ring-luxury-gold ring-offset-2 scale-105'
                : 'hover:scale-105'
            }`}
            title={color.name}
          >
            {/* Swatch color representation */}
            <span
              className={`w-7 h-7 rounded-full block shadow-inner ${color.class}`}
              style={color.hex ? { backgroundColor: color.hex } : {}}
            />
            {activeColor.name === color.name && (
              <span className="absolute -inset-1 rounded-full border border-luxury-gold/50 animate-ping opacity-20 pointer-events-none" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
