'use client';
import React, { useMemo } from 'react';
import { Sparkles, TrendingUp, ChefHat, ShoppingBag } from 'lucide-react';

export default function RecommendationsSection({ products = [], cartItems = [], onAddToCart, onQuickView }) {
  // Algoritmo de recomendación inteligente:
  // 1. Si hay productos en el carrito, busca productos complementarios de otra categoría (cross-selling).
  // 2. Si el carrito está vacío, recomienda productos con mayor rating (>= 4.9) y etiquetas gourmet destacadas.
  const recommendedProducts = useMemo(() => {
    if (!products || products.length === 0) return [];

    const inCartCategories = new Set(cartItems.map(i => i.category));
    const inCartIds = new Set(cartItems.map(i => i.id));

    if (cartItems.length > 0) {
      // Recomendar de categorías complementarias que aún no están en el carrito
      const complementary = products.filter(p => !inCartIds.has(p.id) && !inCartCategories.has(p.category) && p.stock > 0);
      if (complementary.length >= 4) {
        return complementary.slice(0, 4);
      }
    }

    // Fallback: Productos insignia con rating 4.9+ y en stock
    return products
      .filter(p => p.rating >= 4.9 && p.stock > 0)
      .slice(0, 4);
  }, [products, cartItems]);

  if (recommendedProducts.length === 0) return null;

  return (
    <section className="bg-gradient-to-r from-orange-100/60 via-amber-50 to-pink-50/60 rounded-3xl p-6 sm:p-8 border border-orange-200/80 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-600 to-amber-500 text-white flex items-center justify-center shadow-md shadow-orange-500/20">
            <Sparkles className="w-5 h-5 text-yellow-100" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-orange-700 bg-orange-200/60 px-2 py-0.5 rounded-md">
                Motor de Recomendación IA
              </span>
              <span className="text-xs text-stone-500">• Basado en afinidad</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-black text-stone-900">
              Sugerencias del Maestro Pastelero para Ti
            </h3>
          </div>
        </div>
        <p className="text-xs text-stone-600 max-w-xs text-left sm:text-right">
          Maridajes gourmet y delicias altamente valoradas recomendadas según tu sesión actual.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendedProducts.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-2xl p-3.5 border border-orange-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="relative h-36 rounded-xl overflow-hidden bg-stone-100 mb-3 cursor-pointer" onClick={() => onQuickView(prod)}>
              <img
                src={prod.image}
                alt={prod.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-2 left-2 bg-stone-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                ⭐ {prod.rating}
              </span>
              <span className="absolute bottom-2 right-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                Recomendado
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-orange-700 uppercase tracking-wider block">
                {prod.categoryName}
              </span>
              <h4 
                onClick={() => onQuickView(prod)}
                className="font-serif font-bold text-stone-900 text-sm line-clamp-1 group-hover:text-orange-600 cursor-pointer"
              >
                {prod.name}
              </h4>
              <p className="text-[11px] text-stone-500 line-clamp-1">
                {prod.description}
              </p>
            </div>

            <div className="pt-3 mt-2 border-t border-stone-100 flex items-center justify-between">
              <span className="font-sans font-black text-orange-700 text-base">
                S/ {prod.price.toFixed(2)}
              </span>
              <button
                onClick={() => onAddToCart(prod)}
                className="p-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white shadow-sm hover:scale-105 active:scale-95 transition-all"
                title="Agregar producto recomendado"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
