'use client';
import React from 'react';
import { ShoppingBag, Eye, Star, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const isOutOfStock = product.stock <= 0;
  const isLowStock = !isOutOfStock && product.stock <= (product.minStockAlert || 5);

  return (
    <div className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Image container */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108 group-hover:scale-105"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-sm ${
              product.badge.includes('Vegano') || product.badge.includes('Gluten')
                ? 'bg-emerald-600 text-white'
                : product.badge === 'Más Vendido' || product.badge === 'Top Ventas'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white'
                : 'bg-stone-900/80 text-white backdrop-blur-sm'
            }`}>
              {product.badge}
            </span>
          )}
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="bg-red-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold self-start shadow-sm">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% Dcto.
            </span>
          )}
        </div>

        {/* Quick View Button on Image */}
        <button
          onClick={() => onQuickView(product)}
          className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white/90 text-stone-700 hover:text-orange-600 hover:bg-white shadow-md flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0"
          title="Vista Rápida"
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Inventory Status Bar on Bottom of Image */}
        <div className="absolute bottom-2 left-2 right-2">
          {isOutOfStock ? (
            <div className="bg-red-600/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm">
              <XCircle className="w-3.5 h-3.5" />
              <span>Agotado temporalmente</span>
            </div>
          ) : isLowStock ? (
            <div className="bg-amber-600/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>¡Pocas unidades! Solo {product.stock} disp.</span>
            </div>
          ) : (
            <div className="bg-emerald-700/85 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1.5 opacity-90">
              <CheckCircle2 className="w-3 h-3 text-emerald-300" />
              <span>En stock ({product.stock} disp.)</span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Category & SKU */}
          <div className="flex items-center justify-between text-[11px] text-stone-500">
            <span className="font-semibold text-orange-700 uppercase tracking-wider">{product.categoryName}</span>
            <span className="font-mono bg-stone-100 px-1.5 py-0.5 rounded text-[10px] text-stone-600 font-medium">
              SKU: {product.sku}
            </span>
          </div>

          {/* Product Name */}
          <h3 
            onClick={() => onQuickView(product)}
            className="font-serif font-bold text-stone-900 text-base sm:text-lg line-clamp-1 group-hover:text-orange-600 cursor-pointer transition-colors"
          >
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Tags */}
          {product.tags && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {product.tags.map((tag, idx) => (
                <span key={idx} className="bg-orange-50 text-orange-800 text-[10px] font-medium px-2 py-0.5 rounded-md border border-orange-100">
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1 pt-1">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-bold text-stone-700 ml-1">{product.rating}</span>
            <span className="text-[11px] text-stone-400">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Price and Add button */}
        <div className="pt-4 mt-3 border-t border-orange-50 flex items-center justify-between gap-3">
          <div>
            {product.originalPrice && (
              <span className="text-xs text-stone-400 line-through block leading-none">
                S/ {product.originalPrice.toFixed(2)}
              </span>
            )}
            <div className="text-xl font-black text-orange-700 font-sans">
              S/ {product.price.toFixed(2)}
            </div>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 ${
              isOutOfStock
                ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                : 'bg-orange-600 hover:bg-orange-700 active:scale-95 text-white shadow-md shadow-orange-600/20'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{isOutOfStock ? 'Sin Stock' : 'Agregar'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
