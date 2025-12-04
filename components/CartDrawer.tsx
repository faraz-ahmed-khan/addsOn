import React from 'react';
import { X, Minus, Plus, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemoveItem 
}) => {
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-brand-gray z-[70] shadow-2xl border-l border-neutral-800 flex flex-col animate-fade-in">
        <div className="p-6 border-b border-neutral-800 flex justify-between items-center">
          <h2 className="text-xl font-serif">Shopping Bag ({cart.length})</h2>
          <button onClick={onClose} className="hover:text-neutral-400 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-neutral-500 space-y-4">
              <span className="text-lg">Your bag is empty</span>
              <button onClick={onClose} className="text-white underline underline-offset-4">Continue Shopping</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex space-x-4">
                <div className="w-24 h-32 bg-neutral-800 overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <button onClick={() => onRemoveItem(item.id)} className="text-neutral-500 hover:text-white">
                        <X size={16} />
                      </button>
                    </div>
                    <p className="text-neutral-400 text-sm mb-2">${item.price}</p>
                    <p className="text-neutral-500 text-xs uppercase">Size: {item.selectedSize}</p>
                  </div>
                  
                  <div className="flex items-center space-x-4 border border-neutral-700 w-max px-2 py-1">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="text-neutral-400 hover:text-white"
                      disabled={item.quantity <= 1}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="text-neutral-400 hover:text-white"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-neutral-800 bg-brand-gray">
            <div className="flex justify-between items-center mb-6 text-lg font-medium">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>
            <p className="text-xs text-neutral-500 mb-6 text-center">Shipping & taxes calculated at checkout.</p>
            <button className="w-full bg-white text-black py-4 font-medium tracking-wide hover:bg-neutral-200 transition-colors flex justify-center items-center space-x-2">
              <span>CHECKOUT</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
};
