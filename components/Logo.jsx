import React from 'react';

export default function Logo({ size = 'md' }) {
  const isLarge = size === 'lg';
  const isSmall = size === 'sm';

  return (
    <div className="flex items-center gap-3 group select-none">
      <div className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-600 via-orange-500 to-pink-500 shadow-md shadow-orange-500/20 text-white ${
        isLarge ? 'w-14 h-14' : isSmall ? 'w-8 h-8' : 'w-11 h-11'
      } transition-transform duration-300 group-hover:scale-105`}>
        {/* SVG Icon: Chef toque with sweet strawberry & cake aesthetic */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isLarge ? 'w-8 h-8' : isSmall ? 'w-5 h-5' : 'w-6 h-6'}
        >
          {/* Cake dome / cupcake top */}
          <path d="M12 2a4 4 0 0 0-4 4c0 1.5.8 2.8 2 3.5V11a2 2 0 0 0 4 0V9.5c1.2-.7 2-2 2-3.5a4 4 0 0 0-4-4Z" fill="rgba(255,255,255,0.25)" />
          {/* Cake base */}
          <path d="M4 14a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5Z" />
          {/* Frosting drips */}
          <path d="M4 14c1.5 1 2.5 1 4 0 1.5 1 2.5 1 4 0 1.5 1 2.5 1 4 0 1.5 1 2.5 1 4 0" />
          <circle cx="12" cy="5" r="1.5" fill="#fbcfe8" stroke="none" />
        </svg>
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-pink-500"></span>
        </span>
      </div>

      <div className="flex flex-col">
        <span className={`font-extrabold tracking-tight text-amber-950 font-serif leading-none ${
          isLarge ? 'text-3xl' : isSmall ? 'text-lg' : 'text-2xl'
        }`}>
          Dulce<span className="text-orange-600">Arte</span>
        </span>
        <span className={`uppercase tracking-widest font-semibold text-orange-800/80 ${
          isLarge ? 'text-xs' : isSmall ? 'text-[9px]' : 'text-[10px]'
        }`}>
          Pastelería Gourmet
        </span>
      </div>
    </div>
  );
}
