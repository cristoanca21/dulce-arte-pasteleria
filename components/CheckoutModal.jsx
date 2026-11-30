'use client';
import React, { useState } from 'react';
import { X, CheckCircle2, ShoppingBag, MapPin, Phone, User, Calendar, CreditCard } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, cartItems, summary, onOrderSuccess }) {
  if (!isOpen) return null;

  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [formData, setFormData] = useState({
    name: 'María García López',
    phone: '987 654 321',
    address: 'Av. Las Palmeras 450, Miraflores',
    notes: 'Por favor entregar con dedicatoria de Feliz Cumpleaños',
    paymentMethod: 'contra-entrega'
  });
  const [orderNumber, setOrderNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const generatedOrder = 'PED-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(generatedOrder);
    setStep('success');
    if (onOrderSuccess) {
      onOrderSuccess(generatedOrder);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-orange-100 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-orange-600 to-amber-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            <h3 className="font-serif font-bold text-lg">
              {step === 'form' ? 'Completar Datos del Pedido' : '¡Pedido Confirmado con Éxito!'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-orange-50/70 p-3 rounded-xl border border-orange-100 text-xs text-stone-700 flex justify-between items-center">
                <span>Total a pagar por {cartItems.reduce((acc, i) => acc + i.quantity, 0)} productos:</span>
                <span className="text-base font-black text-orange-700 font-sans">
                  S/ {summary?.total?.toFixed(2) || '0.00'}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-orange-600" />
                    Nombre y Apellidos
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-orange-600" />
                    Teléfono / WhatsApp de Contacto
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-orange-600" />
                    Dirección de Entrega
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-orange-600" />
                    Método de Pago
                  </label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                  >
                    <option value="contra-entrega">Pago Contra Entrega (Efectivo / Tarjeta POS)</option>
                    <option value="yape-plin">Yape / Plin (Billetera digital)</option>
                    <option value="transferencia">Transferencia Bancaria BCP / BBVA / Interbank</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Dedicatoria o Notas Adicionales
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full text-xs sm:text-sm p-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md shadow-orange-600/20 transition-all active:scale-95"
                >
                  Confirmar y Realizar Pedido
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif font-black text-2xl text-stone-900">
                ¡Gracias por tu compra!
              </h4>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Tu pedido ha sido registrado exitosamente en el sistema ecommerce de <strong className="text-orange-700">Dulce Arte Pastelería</strong>.
              </p>

              <div className="bg-orange-50 border border-orange-200 p-4 rounded-2xl text-left text-xs space-y-1.5 max-w-sm mx-auto">
                <p><strong className="text-stone-700">N° de Orden:</strong> <span className="font-mono text-orange-700 font-bold">{orderNumber}</span></p>
                <p><strong className="text-stone-700">Cliente:</strong> {formData.name}</p>
                <p><strong className="text-stone-700">Destino:</strong> {formData.address}</p>
                <p><strong className="text-stone-700">Método de pago:</strong> {formData.paymentMethod}</p>
                <p className="pt-1 border-t border-orange-200 font-bold text-stone-900">
                  Total abonado: S/ {summary?.total?.toFixed(2)}
                </p>
              </div>

              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-orange-600 text-white font-bold text-xs hover:bg-orange-700 transition-colors"
              >
                Volver a la Tienda
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
