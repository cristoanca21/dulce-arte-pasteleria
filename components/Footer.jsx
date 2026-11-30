'use client';
import React from 'react';
import { MapPin, Phone, Mail, Clock, Heart, MessageCircle, Share2 } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-8 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Columna 1: Brand & Misión */}
          <div className="space-y-4">
            <div className="bg-white/10 p-2.5 rounded-2xl inline-block">
              <Logo />
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Pastelería fina y repostería artesanal creada con pasión. Diseñamos experiencias dulces inolvidables para cumpleaños, aniversarios y antojos del día a día.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-stone-800 hover:bg-orange-600 text-white flex items-center justify-center transition-colors" title="Compartir">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-stone-800 hover:bg-orange-600 text-white flex items-center justify-center transition-colors" title="Contacto">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Columna 2: Categorías */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif">
              Categorías
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="hover:text-orange-400 cursor-pointer transition-colors">🎂 Tortas y Pasteles Artesanales</li>
              <li className="hover:text-orange-400 cursor-pointer transition-colors">🧁 Postres Individuales & Porciones</li>
              <li className="hover:text-orange-400 cursor-pointer transition-colors">🥐 Bocaditos Dulces & Salados</li>
              <li className="hover:text-orange-400 cursor-pointer transition-colors">🥧 Tartas & Pies Gourmet</li>
              <li className="hover:text-orange-400 cursor-pointer transition-colors">🌿 Línea Especial (Keto, Vegana, Sin Gluten)</li>
            </ul>
          </div>

          {/* Columna 3: Información y Contacto */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif">
              Atención al Cliente
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2 text-stone-400">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                <span>Av. Larco 850, Miraflores, Lima - Perú</span>
              </li>
              <li className="flex items-center gap-2 text-stone-400">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>(01) 789-4521 / +51 987 654 321</span>
              </li>
              <li className="flex items-center gap-2 text-stone-400">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>contacto@dulceartepasteleria.pe</span>
              </li>
              <li className="flex items-center gap-2 text-stone-400">
                <Clock className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Lun - Dom: 8:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Columna 4: Garantías y Métodos de Pago */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif">
              Garantía de Frescura
            </h4>
            <p className="text-xs text-stone-400">
              Todos nuestros productos se hornean el mismo día del despacho con insumos naturales de primera calidad.
            </p>
            <div className="pt-2">
              <p className="text-[11px] font-bold text-stone-400 mb-2">Métodos de Pago Aceptados:</p>
              <div className="flex flex-wrap gap-2 text-[10px] font-bold text-stone-300">
                <span className="px-2 py-1 bg-stone-800 rounded border border-stone-700">Yape</span>
                <span className="px-2 py-1 bg-stone-800 rounded border border-stone-700">Plin</span>
                <span className="px-2 py-1 bg-stone-800 rounded border border-stone-700">Visa / Mastercard</span>
                <span className="px-2 py-1 bg-stone-800 rounded border border-stone-700">Contra Entrega</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 Dulce Arte Pastelería Gourmet. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Plataforma Ecommerce desarrollada con <Heart className="w-3.5 h-3.5 text-pink-500 fill-current" /> Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
