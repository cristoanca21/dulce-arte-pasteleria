'use client';
import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, ShieldCheck } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProceedToCheckout
}) {
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 12.00;
  const total = subtotal - discountAmount + shipping;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (code === 'DULCE10' || code === 'PROMO10') {
      setDiscountPercent(10);
      setCouponMsg('¡Cupón del 10% aplicado con éxito!');
    } else if (code === 'BIENVENIDO') {
      setDiscountPercent(15);
      setCouponMsg('¡Cupón de bienvenida del 15% aplicado!');
    } else {
      setCouponMsg('Cupón inválido. Prueba con DULCE10');
      setTimeout(() => setCouponMsg(''), 3000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF9] shadow-2xl flex flex-col border-l border-orange-100">
          
          {/* Header */}
          <div className="p-6 bg-white border-b border-orange-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-orange-600" />
              <h2 className="text-xl font-serif font-black text-stone-900">
                Tu Carrito ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-orange-100 flex items-center justify-center text-3xl">
                  🍰
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-800">
                  Tu carrito está vacío
                </h3>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  Agrega deliciosas tortas, bocaditos o postres de nuestro catálogo para comenzar tu pedido.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs hover:bg-orange-700 transition-colors"
                >
                  Continuar Comprando
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 bg-white rounded-2xl border border-orange-100 shadow-sm items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-18 h-18 w-20 h-20 rounded-xl object-cover bg-stone-100 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-bold text-sm text-stone-900 truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-orange-700 font-bold">
                      S/ {item.price.toFixed(2)}
                    </p>
                    <span className="text-[10px] text-stone-400 font-mono">SKU: {item.sku}</span>

                    {/* Quantity controls */}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-white text-xs">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-orange-50 font-bold"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-0.5 font-bold text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-stone-600 hover:bg-orange-50 font-bold"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer with Calculations & Checkout button */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-white border-t border-orange-100 space-y-4">
              {/* Coupon input */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Cupón (ej: DULCE10)"
                  className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 uppercase"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800"
                >
                  Aplicar
                </button>
              </form>
              {couponMsg && (
                <p className={`text-[11px] font-medium ${discountPercent > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                  {couponMsg}
                </p>
              )}

              {/* Calculations breakdown */}
              <div className="space-y-1.5 text-xs text-stone-600 pt-2 border-t border-stone-100">
                <div className="flex justify-between">
                  <span>Subtotal productos:</span>
                  <span className="font-semibold text-stone-900">S/ {subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Descuento aplicado ({discountPercent}%):</span>
                    <span>- S/ {discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span>Envío a domicilio:</span>
                  {shipping === 0 ? (
                    <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">¡GRATIS!</span>
                  ) : (
                    <span className="font-semibold text-stone-900">S/ {shipping.toFixed(2)}</span>
                  )}
                </div>
                <div className="flex justify-between text-base font-black text-stone-900 pt-2 border-t border-stone-200">
                  <span>Total a Pagar:</span>
                  <span className="text-xl text-orange-700 font-sans">S/ {total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => onProceedToCheckout({ subtotal, discountAmount, shipping, total })}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-600/25 transition-all active:scale-95"
              >
                <span>Finalizar Pedido</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Pago 100% seguro contra entrega o transferencia</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
