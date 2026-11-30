'use client';
import React, { useState } from 'react';
import { 
  X, Boxes, AlertTriangle, CheckCircle, PackagePlus, DollarSign, 
  Search, RefreshCw, ArrowUpDown, Filter, Edit3, Save 
} from 'lucide-react';
import { CATEGORIES } from '../data/products';

export default function InventoryManagerModal({
  isOpen,
  onClose,
  products = [],
  onUpdateProductStock,
  onUpdateProductPrice,
  onResetInventory
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [onlyLowStock, setOnlyLowStock] = useState(false);
  const [editingPriceId, setEditingPriceId] = useState(null);
  const [tempPrice, setTempPrice] = useState('');

  if (!isOpen) return null;

  // Calculos de KPIs de inventario
  const totalSku = products.length;
  const totalUnits = products.reduce((acc, p) => acc + (p.stock || 0), 0);
  const totalValuation = products.reduce((acc, p) => acc + ((p.stock || 0) * p.price), 0);
  const lowStockCount = products.filter(p => p.stock <= (p.minStockAlert || 5)).length;
  const outOfStockCount = products.filter(p => p.stock <= 0).length;

  // Filtrado de la tabla
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    const matchesLow = onlyLowStock ? (p.stock <= (p.minStockAlert || 5)) : true;
    return matchesSearch && matchesCat && matchesLow;
  });

  const handleStartEditPrice = (prod) => {
    setEditingPriceId(prod.id);
    setTempPrice(prod.price.toString());
  };

  const handleSavePrice = (id) => {
    const val = parseFloat(tempPrice);
    if (!isNaN(val) && val > 0) {
      onUpdateProductPrice(id, val);
    }
    setEditingPriceId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-orange-100 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-stone-900 via-stone-800 to-amber-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600/30 border border-orange-500/40 flex items-center justify-center text-orange-400">
              <Boxes className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-lg sm:text-xl">
                  Módulo de Gestión de Inventarios
                </h3>
                <span className="bg-orange-500/20 text-orange-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-orange-400/30 uppercase">
                  Panel Administrativo
                </span>
              </div>
              <p className="text-xs text-stone-300">
                Control de existencias en tiempo real, umbrales de reabastecimiento y valorización de stock.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* KPI Dashboard Cards */}
        <div className="p-5 sm:p-6 bg-stone-50 border-b border-stone-200/80">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* KPI 1 */}
            <div className="bg-white p-4 rounded-2xl border border-stone-200/70 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Boxes className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Total SKUs</p>
                <p className="text-xl font-black text-stone-900">{totalSku} productos</p>
                <p className="text-[10px] text-stone-400">5 Categorías activas</p>
              </div>
            </div>

            {/* KPI 2 */}
            <div className="bg-white p-4 rounded-2xl border border-stone-200/70 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <PackagePlus className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Unidades en Stock</p>
                <p className="text-xl font-black text-stone-900">{totalUnits} uds.</p>
                <p className="text-[10px] text-emerald-600 font-medium">Disponibilidad alta</p>
              </div>
            </div>

            {/* KPI 3 */}
            <div className="bg-white p-4 rounded-2xl border border-stone-200/70 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Valorización</p>
                <p className="text-xl font-black text-amber-800 font-sans">S/ {totalValuation.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                <p className="text-[10px] text-stone-400">Valor comercial del stock</p>
              </div>
            </div>

            {/* KPI 4 */}
            <div className="bg-white p-4 rounded-2xl border border-stone-200/70 shadow-sm flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                lowStockCount > 0 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
              }`}>
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Alertas de Stock</p>
                <p className={`text-xl font-black ${lowStockCount > 0 ? 'text-red-600' : 'text-emerald-700'}`}>
                  {lowStockCount} críticos
                </p>
                <p className="text-[10px] text-stone-400">{outOfStockCount} unidades agotadas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-4 sm:p-5 bg-white border-b border-stone-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            {/* Search */}
            <div className="relative min-w-[200px] flex-1 max-w-xs">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por SKU o nombre..."
                className="w-full text-xs p-2 pl-8 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />
            </div>

            {/* Category Select */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-xs p-2 rounded-xl border border-stone-300 focus:outline-none focus:ring-1 focus:ring-orange-500 bg-white"
            >
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>

            {/* Toggle Low Stock Only */}
            <button
              onClick={() => setOnlyLowStock(!onlyLowStock)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                onlyLowStock 
                  ? 'bg-red-500 text-white border-red-500' 
                  : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Solo Críticos ({lowStockCount})</span>
            </button>
          </div>

          {/* Reset button */}
          <button
            onClick={onResetInventory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors"
            title="Restaurar stock y precios predeterminados"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Restablecer Fábrica</span>
          </button>
        </div>

        {/* Inventory Table */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-left text-xs text-stone-700">
            <thead className="bg-stone-100/90 text-stone-500 uppercase tracking-wider text-[10px] font-bold sticky top-0 z-10 border-b border-stone-200">
              <tr>
                <th className="py-3 px-4">Producto / SKU</th>
                <th className="py-3 px-4">Categoría</th>
                <th className="py-3 px-4">Precio (S/)</th>
                <th className="py-3 px-4">Stock Actual</th>
                <th className="py-3 px-4">Estado</th>
                <th className="py-3 px-4 text-right">Acción Rápida</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredProducts.map((prod) => {
                const isOut = prod.stock <= 0;
                const isLow = !isOut && prod.stock <= (prod.minStockAlert || 5);

                return (
                  <tr key={prod.id} className="hover:bg-orange-50/40 transition-colors">
                    {/* Product & SKU */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-10 h-10 rounded-lg object-cover bg-stone-100 border border-stone-200"
                        />
                        <div>
                          <p className="font-bold text-stone-900 text-xs sm:text-sm">{prod.name}</p>
                          <span className="font-mono text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded">
                            {prod.sku}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4 text-stone-600 font-medium text-[11px]">
                      {prod.categoryName}
                    </td>

                    {/* Price with Inline Edit */}
                    <td className="py-3 px-4">
                      {editingPriceId === prod.id ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            step="0.5"
                            value={tempPrice}
                            onChange={(e) => setTempPrice(e.target.value)}
                            className="w-16 p-1 border border-orange-400 rounded text-xs font-bold"
                            autoFocus
                          />
                          <button
                            onClick={() => handleSavePrice(prod.id)}
                            className="p-1 text-emerald-600 hover:text-emerald-800"
                          >
                            <Save className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 group">
                          <span className="font-bold text-stone-900">
                            S/ {prod.price.toFixed(2)}
                          </span>
                          <button
                            onClick={() => handleStartEditPrice(prod)}
                            className="opacity-0 group-hover:opacity-100 text-stone-400 hover:text-orange-600 transition-opacity"
                            title="Editar precio"
                          >
                            <Edit3 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </td>

                    {/* Stock Controls */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-stone-300 rounded-lg overflow-hidden bg-white shadow-xs">
                          <button
                            onClick={() => onUpdateProductStock(prod.id, Math.max(0, prod.stock - 1))}
                            className="px-2 py-1 bg-stone-50 hover:bg-orange-100 font-bold text-stone-700 transition-colors"
                            title="Reducir 1 unidad"
                          >
                            -
                          </button>
                          <span className={`px-2.5 py-1 font-bold min-w-[2.2rem] text-center ${
                            isOut ? 'text-red-600' : isLow ? 'text-amber-700' : 'text-stone-900'
                          }`}>
                            {prod.stock}
                          </span>
                          <button
                            onClick={() => onUpdateProductStock(prod.id, prod.stock + 1)}
                            className="px-2 py-1 bg-stone-50 hover:bg-orange-100 font-bold text-stone-700 transition-colors"
                            title="Aumentar 1 unidad"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-[10px] text-stone-400">uds</span>
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-4">
                      {isOut ? (
                        <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                          Agotado
                        </span>
                      ) : isLow ? (
                        <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                          Stock Crítico
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          En Existencia
                        </span>
                      )}
                    </td>

                    {/* Fast Restock Action */}
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onUpdateProductStock(prod.id, prod.stock + 10)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-50 text-orange-700 hover:bg-orange-600 hover:text-white border border-orange-200 transition-colors text-[11px] font-semibold"
                        title="Añadir lote de 10 unidades a este producto"
                      >
                        <PackagePlus className="w-3 h-3" />
                        <span>+10 Uds</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
          <p>
            Mostrando <strong>{filteredProducts.length}</strong> de <strong>{totalSku}</strong> productos configurados.
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold transition-colors shadow-sm"
          >
            Cerrar y Ver Tienda
          </button>
        </div>

      </div>
    </div>
  );
}
