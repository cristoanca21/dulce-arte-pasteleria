'use client';
import React from 'react';
import { CATEGORIES } from '../data/products';

export default function CategoryFilter({ selectedCategory, onSelectCategory, productsCountByCategory = {} }) {
  const activeCategoryData = CATEGORIES.find(c => c.id === selectedCategory);

  return (
    <div className="space-y-4">
      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none snap-x">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          const count = productsCountByCategory[cat.id] ?? 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex-shrink-0 snap-start flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                isActive
                  ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-transparent shadow-md shadow-orange-600/20 scale-105'
                  : 'bg-white text-stone-700 border-stone-200/80 hover:bg-orange-50/70 hover:border-orange-200'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
              <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                isActive ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Description of active category */}
      {activeCategoryData && activeCategoryData.description && (
        <div className="bg-orange-50/60 border-l-4 border-orange-500 p-3 rounded-r-xl text-xs sm:text-sm text-stone-700 flex items-center justify-between">
          <span>{activeCategoryData.description}</span>
          <span className="text-xs font-bold text-orange-700 uppercase tracking-wide">
            Categoría Oficial
          </span>
        </div>
      )}
    </div>
  );
}
