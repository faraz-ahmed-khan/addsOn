import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import { Plus } from 'lucide-react';

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick }) => {
  const [filter, setFilter] = useState<'all' | 'men' | 'women' | 'accessories'>('all');

  const filteredProducts = filter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <section className="py-24 bg-brand-black text-white px-6">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-serif mb-4">Latest Arrivals</h2>
            <p className="text-neutral-400">Curated essentials for the season.</p>
          </div>
          
          <div className="flex space-x-6 mt-8 md:mt-0 text-sm font-medium text-neutral-500 border-b border-neutral-800 pb-2">
            {['all', 'women', 'men', 'accessories'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`uppercase transition-colors pb-2 -mb-2.5 border-b-2 ${
                  filter === cat ? 'text-white border-white' : 'hover:text-neutral-300 border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="group cursor-pointer"
              onClick={() => onProductClick(product)}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 mb-6">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                />
                <img 
                  src={product.hoverImage} 
                  alt={product.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                
                <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="bg-white text-black p-3 rounded-full hover:bg-neutral-200">
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium mb-1 group-hover:underline decoration-1 underline-offset-4">{product.name}</h3>
                  <span className="text-neutral-500 text-sm capitalize">{product.category}</span>
                </div>
                <span className="text-lg font-light">${product.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
