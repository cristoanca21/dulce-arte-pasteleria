'use client';
import React, { useState } from 'react';
import { X, Star, ShoppingBag, Truck, ShieldCheck, Clock, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export default function ProductDetailModal({ product, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !product) return null;

  const [quantity, setQuantity] = useState(1);
  const isOutOfStock = product.stock <= 0;
  const isLowStock = !isOutOfStock && product.stock <= (product.minStockAlert || 5);

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-orange-100 max-h-[90vh] flex flex-col md:flex-row overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-stone-600 hover:text-stone-900 shadow-md flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product image */}
        <div className="md:w-1/2 relative bg-stone-100 min-h-[280px] md:min-h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
              {product.badge}
            </span>
          )}
        </div>

        {/* Product information */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                <span className="text-orange-700 font-bold uppercase tracking-wider">{product.categoryName}</span>
                <span className="font-mono bg-stone-100 px-2 py-0.5 rounded text-stone-600">SKU: {product.sku}</span>
              </div>
              <h2 className="text-2xl font-serif font-black text-stone-900 leading-tight">
                {product.name}
              </h2>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-stone-800">{product.rating}</span>
              <span className="text-xs text-stone-400">({product.reviewsCount} reseñas verificadas)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-orange-700 font-sans">
                S/ {product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-stone-400 line-through">
                  S/ {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Stock indicator badge */}
            <div className="p-3 rounded-xl bg-orange-50/70 border border-orange-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isOutOfStock ? (
                  <>
                    <XCircle className="w-4 h-4 text-red-600" />
                    <span className="text-xs font-bold text-red-700">Agotado actualmente</span>
                  </>
                ) : isLowStock ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span className="text-xs font-bold text-amber-800">
                      ¡Stock bajo! Quedan {product.stock} unidades
                    </span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-bold text-emerald-800">
                      En stock ({product.stock} unidades listas)
                    </span>
                  </>
                )}
              </div>
              <span className="text-[11px] text-stone-500 font-medium">
                Prep: {product.prepTime || 'Inmediata'}
              </span>
            </div>

            {/* Description */}
            <p className="text-sm text-stone-600 leading-relaxed">
              {product.description}
            </p>

            {/* Tags */}
            {product.tags && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, idx) => (
                  <span key={idx} className="bg-orange-100/70 text-orange-900 text-xs px-2.5 py-1 rounded-lg font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Action section */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            {!isOutOfStock && (
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-stone-600 uppercase tracking-wider">Cantidad:</span>
                <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1.5 text-stone-600 hover:bg-orange-50 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-sm font-bold text-stone-800 min-w-[2.5rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="px-3 py-1.5 text-stone-600 hover:bg-orange-50 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleAdd}
              disabled={isOutOfStock}
              className={`w-full py-3.5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg transition-all ${
                isOutOfStock
                  ? 'bg-stone-300 text-stone-500 cursor-not-allowed shadow-none'
                  : 'bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700 shadow-orange-600/25 active:scale-95'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              <span>{isOutOfStock ? 'Producto sin Stock' : `Agregar al Carrito • S/ ${(product.price * quantity).toFixed(2)}`}</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
