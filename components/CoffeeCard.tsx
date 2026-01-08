
import React from 'react';
import { Plus, Star } from 'lucide-react';
import { CoffeeProduct } from '../types';

interface CoffeeCardProps {
  product: CoffeeProduct;
}

const CoffeeCard: React.FC<CoffeeCardProps> = ({ product }) => {
  return (
    <div className="group relative bg-[#2a1d15] rounded-3xl p-6 transition-transform hover:-translate-y-2 duration-300">
      <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-2 py-1 rounded-lg flex items-center space-x-1">
        <span className="text-xs font-bold text-[#fdfaf5]">{product.rating.toFixed(1)}</span>
        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
      </div>
      
      <div className="mb-6 flex justify-center">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-40 h-40 object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="text-center md:text-left">
        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-xs text-gray-400 mb-6 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">{product.price} р.</span>
          <button className="w-10 h-10 rounded-full bg-[#7cb9b6] text-black flex items-center justify-center hover:bg-[#6aa8a5] transition-colors shadow-lg shadow-[#7cb9b6]/20">
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCard;
