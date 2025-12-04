import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax-like scaling */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-[10s] hover:scale-100"
        style={{ backgroundImage: 'url("https://picsum.photos/id/449/1920/1080")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-black/40 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-6 flex flex-col justify-end pb-32">
        <div className="max-w-2xl animate-slide-up">
          <h2 className="text-brand-accent uppercase tracking-[0.2em] text-sm mb-4 font-semibold">
            Spring / Summer 2025
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-none mb-8 text-white">
            Redefine Your <br />
            <span className="italic text-neutral-400">Silhouette</span>
          </h1>
          <p className="text-neutral-300 text-lg mb-10 max-w-md leading-relaxed">
            Discover a collection where architectural precision meets fluid elegance. Designed for the modern vanguard.
          </p>
          <button 
            onClick={onShopNow}
            className="group flex items-center space-x-3 bg-white text-black px-8 py-4 font-medium tracking-wide hover:bg-neutral-200 transition-all"
          >
            <span>EXPLORE COLLECTION</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
