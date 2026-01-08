
import React from 'react';
import { ShoppingCart, User, Search } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-6 px-4 md:px-12 flex items-center justify-between blur-bg">
      <div className="flex items-center space-x-2">
        <h1 className="text-2xl font-bold tracking-widest text-[#fdfaf5]">BODREN</h1>
      </div>

      <nav className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-wider font-light">
        <a href="#home" className="hover:text-[#7cb9b6] transition-colors">Главная</a>
        <a href="#menu" className="hover:text-[#7cb9b6] transition-colors">Меню</a>
        <a href="#about" className="hover:text-[#7cb9b6] transition-colors">О нас</a>
        <a href="#reviews" className="hover:text-[#7cb9b6] transition-colors">Отзывы</a>
        <a href="#promo" className="hover:text-[#7cb9b6] transition-colors">Акции</a>
      </nav>

      <div className="flex items-center space-x-6">
        <Search className="w-5 h-5 cursor-pointer hover:text-[#7cb9b6]" />
        <User className="w-5 h-5 cursor-pointer hover:text-[#7cb9b6]" />
        <div className="relative cursor-pointer hover:text-[#7cb9b6]">
          <ShoppingCart className="w-5 h-5" />
          <span className="absolute -top-2 -right-2 bg-[#7cb9b6] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
        </div>
        <button className="hidden sm:block border border-[#7cb9b6] text-[#7cb9b6] px-4 py-1.5 rounded-full text-xs uppercase tracking-widest hover:bg-[#7cb9b6] hover:text-white transition-all">
          Сделать заказ
        </button>
      </div>
    </header>
  );
};

export default Header;
