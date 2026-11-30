'use client';
import React from 'react';
import { ShoppingBag, Search, Boxes, Sparkles, PhoneCall } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ 
  cartCount = 0, 
  onOpenCart, 
  onOpenInventory, 
  searchTerm, 
  setSearchTerm,
  lowStockCount = 0 
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/90 backdrop-blur-md border-b border-orange-100 shadow-sm transition-all">
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-pink-600 text-white text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-3">
        <span className="flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
          <span>¡Envío <strong>GRATIS</strong> por pedidos mayores a S/ 100!</span>
        </span>
        <span className="hidden md:inline text-orange-200">•</span>
        <span className="hidden md:flex items-center gap-1 text-orange-100">
          <PhoneCall className="w-3 h-3" /> Pedidos y consultas: (01) 789-4521
        </span>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex-shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
        </div>

        {/* Search input in center */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar tortas, tartas, bocaditos, keto..."
              className="w-full bg-orange-50/60 text-stone-800 placeholder-stone-400 pl-10 pr-4 py-2.5 rounded-full text-sm border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all shadow-inner"
            />
            <Search className="w-4 h-4 text-orange-400 absolute left-3.5 top-3" />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3 top-2.5 text-xs text-stone-400 hover:text-stone-600 font-bold bg-white rounded-full w-5 h-5 flex items-center justify-center border border-stone-200"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Action Buttons: Inventory Admin & Cart */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Inventory Admin Button */}
          <button
            onClick={onOpenInventory}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-stone-100 text-stone-800 hover:bg-stone-200 border border-stone-300/80 transition-all hover:shadow-sm"
            title="Abrir Panel de Control de Inventarios"
          >
            <Boxes className="w-4 h-4 text-amber-700" />
            <span className="hidden sm:inline">Gestión Inventario</span>
            {lowStockCount > 0 && (
              <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse" title={`${lowStockCount} productos con stock crítico`}>
                {lowStockCount}
              </span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700 shadow-md shadow-orange-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Carrito</span>
            {cartCount > 0 ? (
              <span className="bg-white text-orange-700 text-xs font-black px-2 py-0.5 rounded-full shadow-sm">
                {cartCount}
              </span>
            ) : (
              <span className="bg-orange-800/40 text-orange-100 text-xs font-medium px-2 py-0.5 rounded-full">
                0
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar en el catálogo de pastelería..."
            className="w-full bg-orange-50/70 text-stone-800 placeholder-stone-400 pl-10 pr-4 py-2 rounded-lg text-sm border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
          />
          <Search className="w-4 h-4 text-orange-400 absolute left-3 top-2.5" />
        </div>
      </div>
    </header>
  );
}
