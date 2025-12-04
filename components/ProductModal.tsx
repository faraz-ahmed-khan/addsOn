import React, { useState } from 'react';
import { X, Heart, Share2 } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [activeImage, setActiveImage] = useState<string | null>(null);

  if (!product) return null;

  const currentImage = activeImage || product.image;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-6xl bg-brand-black text-white shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:h-auto animate-fade-in border border-neutral-800">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full hover:bg-white hover:text-black transition-colors"
        >
          <X size={24} />
        </button>

        {/* Gallery */}
        <div className="w-full md:w-1/2 h-[400px] md:h-[700px] bg-neutral-900 relative group">
          <img 
            src={currentImage} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
          {/* Thumbnails overlaid */}
          <div className="absolute bottom-6 left-6 flex space-x-3">
            {[product.image, product.hoverImage].map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-16 h-20 border-2 transition-colors ${
                  currentImage === img ? 'border-brand-accent' : 'border-transparent hover:border-white'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="mb-2 text-brand-accent text-sm font-medium tracking-widest uppercase">
            {product.category}
          </div>
          <h2 className="text-3xl md:text-5xl font-serif mb-6">{product.name}</h2>
          <p className="text-2xl font-light mb-8">${product.price}</p>
          
          <div className="space-y-6 mb-10">
            <p className="text-neutral-300 leading-relaxed font-light">
              {product.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-neutral-900 text-neutral-400 text-xs uppercase tracking-wide border border-neutral-800">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <span className="uppercase text-sm font-medium text-neutral-400">Select Size</span>
              <span className="text-xs underline text-neutral-500 cursor-pointer">Size Guide</span>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 border text-sm font-medium transition-all ${
                    selectedSize === size 
                      ? 'bg-white text-black border-white' 
                      : 'border-neutral-700 text-neutral-400 hover:border-neutral-500'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-4">
            <button 
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
              className="flex-1 bg-brand-accent text-black py-4 font-bold tracking-wide hover:bg-white transition-colors uppercase"
            >
              Add to Bag
            </button>
            <button className="p-4 border border-neutral-700 hover:border-white transition-colors">
              <Heart size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
