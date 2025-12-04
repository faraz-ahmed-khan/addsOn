import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { AiStylist } from './components/AiStylist';
import { CartItem, Product } from './types';
import { PRODUCTS } from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onShopNow={() => setCurrentPage('shop')} />
            <ProductGrid onProductClick={setSelectedProduct} />
            <div className="bg-white text-black py-24 text-center">
              <div className="container mx-auto px-6">
                <h2 className="text-4xl font-serif mb-6">The Art of Reduction</h2>
                <p className="max-w-2xl mx-auto text-neutral-600 leading-relaxed mb-8">
                  We believe that true style is found in the absence of the unnecessary. 
                  Our pieces are crafted with an obsessive attention to detail, 
                  stripping away the superfluous to reveal the essential.
                </p>
                <button 
                  onClick={() => setCurrentPage('shop')}
                  className="border-b border-black pb-1 uppercase text-sm font-bold tracking-widest hover:text-brand-accent hover:border-brand-accent transition-colors"
                >
                  Read Our Story
                </button>
              </div>
            </div>
            <div className="h-96 bg-neutral-900 flex items-center justify-center relative overflow-hidden">
               <img src="https://picsum.photos/id/193/1920/600" alt="Footer Banner" className="absolute inset-0 w-full h-full object-cover opacity-50" />
               <div className="relative z-10 text-center">
                 <h3 className="text-3xl font-serif text-white mb-4">Join the Inner Circle</h3>
                 <div className="flex bg-white/10 p-1 backdrop-blur-sm border border-white/20 max-w-md mx-auto">
                   <input type="email" placeholder="Your email address" className="bg-transparent text-white px-4 py-3 outline-none w-full placeholder-white/60" />
                   <button className="bg-white text-black px-6 py-3 font-medium hover:bg-brand-accent transition-colors">SUBSCRIBE</button>
                 </div>
               </div>
            </div>
          </>
        );
      case 'shop':
        return (
          <div className="pt-20">
            <div className="py-12 px-6 container mx-auto text-center">
               <h1 className="text-5xl font-serif mb-4 text-white">The Collection</h1>
               <p className="text-neutral-400">Fall / Winter 2025</p>
            </div>
            <ProductGrid onProductClick={setSelectedProduct} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-white font-sans">
      <Navbar 
        cart={cart} 
        onOpenCart={() => setIsCartOpen(true)} 
        onNavigate={setCurrentPage}
      />
      
      <main>
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-neutral-900 text-neutral-500 text-sm">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <span className="text-xl font-serif font-bold text-white block mb-6">ADDON<span className="italic text-neutral-600">STYLE</span></span>
            <p>Redefining modern luxury through minimal aesthetics and intelligent design.</p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Shop</h4>
            <ul className="space-y-3">
              <li>New Arrivals</li>
              <li>Women</li>
              <li>Men</li>
              <li>Accessories</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-3">
              <li>Contact Us</li>
              <li>Shipping & Returns</li>
              <li>Size Guide</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Social</h4>
            <ul className="space-y-3">
              <li>Instagram</li>
              <li>Twitter</li>
              <li>Pinterest</li>
              <li>TikTok</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-neutral-900 flex justify-between">
          <span>&copy; 2025 ADDONSTYLE. All rights reserved.</span>
          <span>Privacy Policy &middot; Terms</span>
        </div>
      </footer>

      {/* Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
      
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={addToCart}
      />

      <AiStylist />
    </div>
  );
}
