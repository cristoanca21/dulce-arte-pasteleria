'use client';
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import CartDrawer from '../components/CartDrawer';
import CheckoutModal from '../components/CheckoutModal';
import InventoryManagerModal from '../components/InventoryManagerModal';
import RecommendationsSection from '../components/RecommendationsSection';
import Footer from '../components/Footer';
import { trackEvent } from '../lib/analytics';
import { INITIAL_PRODUCTS, CATEGORIES } from '../data/products';
import { Check, Sparkles, Filter, ChevronRight, Boxes } from 'lucide-react';

export default function Home() {
  // Estado de productos con inventario
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cartItems, setCartItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modales
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutSummary, setCheckoutSummary] = useState(null);

  // Toast notification
  const [toastMessage, setToastMessage] = useState('');

  // Persistencia en LocalStorage (lado del cliente)
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('dulce_arte_products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      }
      const savedCart = localStorage.getItem('dulce_arte_cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } catch (err) {
      console.error('Error al cargar datos locales', err);
    }
  }, []);

  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    try {
      localStorage.setItem('dulce_arte_products', JSON.stringify(newProducts));
    } catch (err) {}
  };

  const saveCart = (newCart) => {
    setCartItems(newCart);
    try {
      localStorage.setItem('dulce_arte_cart', JSON.stringify(newCart));
    } catch (err) {}
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Contadores por categoría
  const productsCountByCategory = useMemo(() => {
    const counts = { all: products.length };
    CATEGORIES.forEach(cat => {
      if (cat.id !== 'all') {
        counts[cat.id] = products.filter(p => p.category === cat.id).length;
      }
    });
    return counts;
  }, [products]);

  // Alerta de stock crítico para el Navbar
  const lowStockCount = useMemo(() => {
    return products.filter(p => p.stock <= (p.minStockAlert || 5)).length;
  }, [products]);

  // Filtrado de productos en catálogo
  const displayedProducts = useMemo(() => {
    return products.filter(prod => {
      const matchesCat = selectedCategory === 'all' || prod.category === selectedCategory;
      const matchesSearch = !searchTerm || 
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [products, selectedCategory, searchTerm]);

  // Acciones de Carrito
  const handleAddToCart = (product, qty = 1) => {
    if (product.stock <= 0) {
      showToast('❌ Producto agotado');
      return;
    }

    const existingIndex = cartItems.findIndex(i => i.id === product.id);
    let newCart = [...cartItems];

    if (existingIndex > -1) {
      const currentQty = newCart[existingIndex].quantity;
      if (currentQty + qty > product.stock) {
        showToast(`⚠️ Solo quedan ${product.stock} unidades disponibles en inventario`);
        return;
      }
      newCart[existingIndex].quantity += qty;
    } else {
      newCart.push({ ...product, quantity: qty });
    }

    saveCart(newCart);
    trackEvent('add_to_cart', 'Ecommerce', product.name, product.price);
    showToast(`🧁 "${product.name}" agregado al carrito`);
  };

  const handleUpdateCartQuantity = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveCartItem(id);
      return;
    }

    const prod = products.find(p => p.id === id);
    if (prod && newQty > prod.stock) {
      showToast(`⚠️ Máximo stock disponible: ${prod.stock} unidades`);
      return;
    }

    const newCart = cartItems.map(item => item.id === id ? { ...item, quantity: newQty } : item);
    saveCart(newCart);
  };

  const handleRemoveCartItem = (id) => {
    const newCart = cartItems.filter(item => item.id !== id);
    saveCart(newCart);
    showToast('🗑️ Producto retirado del carrito');
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // Acciones de Inventario
  const handleUpdateProductStock = (id, newStock) => {
    const updated = products.map(p => p.id === id ? { ...p, stock: newStock } : p);
    saveProducts(updated);
    showToast('📦 Stock actualizado en tiempo real');
  };

  const handleUpdateProductPrice = (id, newPrice) => {
    const updated = products.map(p => p.id === id ? { ...p, price: newPrice } : p);
    saveProducts(updated);
    showToast('💰 Precio actualizado exitosamente');
  };

  const handleResetInventory = () => {
    saveProducts(INITIAL_PRODUCTS);
    showToast('🔄 Inventario restaurado a valores por defecto');
  };

  // Vista Rápida
  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
    trackEvent('view_item', 'Catalog', product.name, product.price);
  };

  // Checkout Flow
  const handleProceedToCheckout = (summary) => {
    setCheckoutSummary(summary);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = (orderId) => {
    // Reducir stock de los productos comprados automáticamente en el inventario
    const updated = products.map(p => {
      const inCart = cartItems.find(i => i.id === p.id);
      if (inCart) {
        return { ...p, stock: Math.max(0, p.stock - inCart.quantity) };
      }
      return p;
    });
    saveProducts(updated);
    saveCart([]);
    trackEvent('purchase', 'Checkout', orderId, checkoutSummary?.total || 0);
    showToast(`✅ Pedido ${orderId} registrado. Inventario descontado.`);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900/95 text-white px-5 py-3 rounded-2xl shadow-2xl border border-stone-700 text-sm font-semibold flex items-center gap-3 animate-bounce">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navbar con control de carrito e inventario */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenInventory={() => setIsInventoryOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        lowStockCount={lowStockCount}
      />

      {/* Hero Portada */}
      <Hero
        onExploreClick={() => {
          const el = document.getElementById('catalogo-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Catalog Section */}
      <main id="catalogo-section" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-orange-100 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-orange-700 uppercase tracking-widest mb-1">
              <span>Catálogo Oficial</span>
              <span>•</span>
              <span>5 Categorías Especializadas</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-stone-900">
              Nuestras Especialidades
            </h2>
            <p className="text-sm text-stone-500 mt-1">
              Explora nuestra selección de 20 productos gourmet elaborados con masa madre, mantequilla pura y chocolate belga.
            </p>
          </div>

          {/* Quick link to Inventory Modal */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsInventoryOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition-colors"
            >
              <Boxes className="w-4 h-4 text-amber-700" />
              <span>Ver Panel de Inventario ({products.length} SKUs)</span>
            </button>
          </div>
        </div>

        {/* 5 Categories Bar Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            setSearchTerm('');
            trackEvent('filter_category', 'Navigation', catId);
          }}
          productsCountByCategory={productsCountByCategory}
        />

        {/* Product Recommendations Engine */}
        <RecommendationsSection
          products={products}
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onQuickView={handleQuickView}
        />

        {/* Product Grid */}
        {displayedProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-stone-200/80 p-8">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="font-serif font-bold text-xl text-stone-900">
              No se encontraron productos
            </h3>
            <p className="text-sm text-stone-500 mt-1 max-w-md mx-auto">
              No hay productos que coincidan con &ldquo;{searchTerm}&rdquo; en esta categoría. Prueba con otro término o limpia los filtros.
            </p>
            <button
              onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
              className="mt-4 px-5 py-2 rounded-xl bg-orange-600 text-white font-bold text-xs"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onAddToCart={handleAddToCart}
                onQuickView={handleQuickView}
              />
            ))}
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Modales */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        summary={checkoutSummary}
        onOrderSuccess={handleOrderSuccess}
      />

      <InventoryManagerModal
        isOpen={isInventoryOpen}
        onClose={() => setIsInventoryOpen(false)}
        products={products}
        onUpdateProductStock={handleUpdateProductStock}
        onUpdateProductPrice={handleUpdateProductPrice}
        onResetInventory={handleResetInventory}
      />
    </div>
  );
}
