import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cart, onOpenCart, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled 
            ? 'bg-brand-black/90 backdrop-blur-md border-neutral-800 py-4' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Mobile Menu Trigger */}
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <div 
            className="text-2xl font-serif font-bold tracking-tighter cursor-pointer text-white"
            onClick={() => onNavigate('home')}
          >
            ADDON<span className="text-neutral-500 italic">STYLE</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-12 text-sm font-medium tracking-wide text-neutral-300">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">HOME</button>
            <button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">SHOP ALL</button>
            <button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">NEW ARRIVALS</button>
            <button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors">COLLECTIONS</button>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-neutral-300 hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <button 
              className="relative text-neutral-300 hover:text-white transition-colors group"
              onClick={onOpenCart}
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-brand-black flex flex-col p-6 animate-fade-in">
          <div className="flex justify-between items-center mb-12">
            <span className="text-2xl font-serif font-bold">MENU</span>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={28} />
            </button>
          </div>
          <div className="flex flex-col space-y-8 text-3xl font-light">
            <button onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}>Home</button>
            <button onClick={() => { onNavigate('shop'); setIsMobileMenuOpen(false); }}>Shop</button>
            <button onClick={() => { onNavigate('shop'); setIsMobileMenuOpen(false); }}>Collections</button>
            <button onClick={() => { onNavigate('shop'); setIsMobileMenuOpen(false); }}>Journal</button>
          </div>
        </div>
      )}
    </>
  );
};
