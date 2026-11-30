'use client';
import React from 'react';
import { Award, Clock, HeartHandshake, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/80 via-[#FFFDF9] to-[#FFFDF9] py-12 md:py-20 border-b border-orange-100/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/80 text-orange-900 text-xs sm:text-sm font-semibold border border-orange-200">
              <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></span>
              <span>Pastelería & Repostería Fina 100% Artesanal</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-[#3D2314] tracking-tight leading-[1.15]">
              El arte del buen dulce, hecho con <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-pink-600 to-amber-600">pasión y detalle.</span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-2xl leading-relaxed">
              Descubre nuestras tortas de autor, postres individuales, tartas frutales y opciones saludables (keto, veganas y sin gluten). Horneadas a diario con los más finos ingredientes.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-lg shadow-orange-600/25 transition-all hover:scale-105 active:scale-95"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white border border-stone-200 shadow-sm">
                <div className="flex -space-x-2">
                  <span className="inline-block w-8 h-8 rounded-full ring-2 ring-white bg-amber-400 text-center leading-8 text-xs font-bold text-white">⭐</span>
                  <span className="inline-block w-8 h-8 rounded-full ring-2 ring-white bg-orange-400 text-center leading-8 text-xs font-bold text-white">🍰</span>
                  <span className="inline-block w-8 h-8 rounded-full ring-2 ring-white bg-pink-400 text-center leading-8 text-xs font-bold text-white">🎂</span>
                </div>
                <div className="text-left text-xs">
                  <p className="font-extrabold text-stone-900">+1,500 clientes felices</p>
                  <p className="text-stone-500">Valoración 4.9 / 5.0</p>
                </div>
              </div>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-orange-100 text-left">
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-orange-50/50">
                <Clock className="w-4 h-4 text-orange-600 flex-shrink-0" />
                <span className="text-xs font-medium text-stone-700">Horneado fresco a diario</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-orange-50/50">
                <Award className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span className="text-xs font-medium text-stone-700">Ingredientes 100% Gourmet</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-orange-50/50 col-span-2 sm:col-span-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span className="text-xs font-medium text-stone-700">Control estricto de calidad</span>
              </div>
            </div>

          </div>

          {/* Right Hero Image Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Background decorative blob */}
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-orange-200/50 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-pink-200/50 rounded-full blur-3xl pointer-events-none"></div>

              {/* Main Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80"
                  alt="Torta Red Velvet Artesanal"
                  className="w-full h-80 sm:h-96 object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating floating card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-orange-100 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">Especialidad de la Casa</span>
                    <h4 className="text-sm font-bold text-stone-900 font-serif">Torta Red Velvet Suprema</h4>
                    <p className="text-xs text-stone-500">Frosting de queso crema & cacao puro</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-stone-400 line-through">S/ 78.00</span>
                    <p className="text-base font-extrabold text-orange-600">S/ 68.00</p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
