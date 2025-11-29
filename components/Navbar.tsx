import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, BookOpen, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const { cart } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
      setIsMenuOpen(false);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
              <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center rounded-lg shadow-lg group-hover:scale-105 transition-transform duration-300">
                <span className="font-serif font-bold text-xl italic">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-slate-900 leading-none">True core</span>
                <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase mt-0.5">Premium Books</span>
              </div>
            </Link>
          </div>

          {/* Desktop Search - Minimalist */}
          <div className="hidden md:flex flex-1 items-center justify-center px-12">
            <form onSubmit={handleSearch} className="w-full max-w-md relative group">
              <input
                type="text"
                placeholder="搜尋課程 / 書名 / 老師..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border border-stone-200 bg-stone-50 focus:outline-none focus:ring-1 focus:ring-slate-400 focus:bg-white transition-all text-sm text-slate-700 placeholder-stone-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-stone-400 group-focus-within:text-slate-600 transition-colors" />
            </form>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/search" 
              className={`text-sm font-medium transition-colors ${isActive('/search') ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
            >
              所有書籍
            </Link>
            <Link 
              to="/about" 
              className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
            >
              關於我們
            </Link>

            <div className="h-6 w-px bg-stone-200 mx-2"></div>

            <Link 
              to="/sell" 
              className="flex items-center gap-2 text-sm font-medium text-slate-900 hover:text-gold-600 transition-colors"
            >
               <span>我要賣書</span>
            </Link>

            <Link to="/cart" className="relative group">
              <ShoppingCart className="h-5 w-5 text-slate-600 group-hover:text-slate-900 transition-colors" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
            
            <Link to="/profile" className="text-slate-600 hover:text-slate-900 transition-colors">
              <User className="h-5 w-5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
            <Link to="/cart" className="text-slate-600 relative">
               <ShoppingCart className="h-6 w-6" />
               {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cart.length}
                </span>
               )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 absolute w-full shadow-xl animate-fade-in-down">
          <div className="px-4 pt-6 pb-2">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="搜尋..."
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:outline-none focus:ring-1 focus:ring-slate-900"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </form>
          </div>
          <div className="flex flex-col p-4 space-y-2">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-800 font-medium hover:bg-stone-50 rounded-lg">首頁</Link>
            <Link to="/search" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-800 font-medium hover:bg-stone-50 rounded-lg">瀏覽書籍</Link>
            <Link to="/sell" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-800 font-medium hover:bg-stone-50 rounded-lg flex items-center justify-between">
              我要賣書 <Plus className="h-4 w-4 text-gold-600" />
            </Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-800 font-medium hover:bg-stone-50 rounded-lg">關於 True core</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-800 font-medium hover:bg-stone-50 rounded-lg">聯絡客服</Link>
            <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-800 font-medium hover:bg-stone-50 rounded-lg">我的帳號</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;