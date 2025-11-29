import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, ChevronRight, Calendar, Book, ArrowRight } from 'lucide-react';
import { Department } from '../types';
import { MOCK_EVENTS, MOCK_BOOKS } from '../constants';
import BookCard from '../components/BookCard';

const Home = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query) navigate(`/search?q=${query}`);
  };

  const departments = Object.values(Department);
  const featuredBooks = MOCK_BOOKS.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-stone-50">
      {/* Premium Hero Section - Minimalist Dark */}
      <section className="bg-slate-900 text-white relative overflow-hidden pb-24 pt-32 px-4">
        <div className="absolute inset-0 opacity-20">
            {/* Abstract clean lines or noise */}
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-slate-800 to-transparent"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
             <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse"></span>
             <span className="text-slate-300 text-xs font-medium tracking-wide uppercase">Official NTUST Marketplace</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-2 tracking-tight text-white font-serif">
            True core
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-gold-500 font-serif tracking-widest uppercase">
            烈焰風暴骰子牛
          </h2>
          
          <p className="text-xl md:text-2xl font-light text-slate-300 mb-10 leading-relaxed">
            新學期不用再被原文書洗錢<br/>
            <span className="text-white font-medium">S 級標準</span>．透明定價．永續傳承
          </p>
          
          <form onSubmit={handleSearch} className="relative max-w-lg mx-auto mb-12">
            <input 
              type="text" 
              placeholder="搜尋課程名稱 / 書名 / 老師..." 
              className="w-full pl-6 pr-14 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 transition-all shadow-2xl"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 bg-white text-slate-900 px-4 rounded-full font-medium hover:bg-gold-400 transition-colors flex items-center justify-center">
              <Search className="h-5 w-5" />
            </button>
          </form>

          <div className="flex justify-center gap-8 text-sm text-slate-400 font-medium">
             <span>✓ 嚴格書況分級</span>
             <span>✓ 實體驗書保障</span>
             <span>✓ 校園面交取貨</span>
          </div>
        </div>
      </section>

      {/* Events - Floating Card */}
      {MOCK_EVENTS.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 -mt-16 relative z-20 w-full mb-16">
          <div className="bg-white rounded-xl shadow-xl p-8 border border-stone-100 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0 text-slate-900 border-r border-stone-100 pr-8 hidden md:block">
              <span className="block text-4xl font-serif font-bold">{new Date().getDate()}</span>
              <span className="block text-sm text-slate-500 uppercase tracking-wide">Current Event</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                 <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-900 text-white">Activity</span>
                 <span className="text-xs text-gold-600 font-bold">{MOCK_EVENTS[0].type === 'sale' ? '市集販售' : '書籍回收'}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{MOCK_EVENTS[0].title}</h3>
              <p className="text-slate-500 text-sm">
                 {MOCK_EVENTS[0].location} ． {MOCK_EVENTS[0].date}
              </p>
            </div>
            <Link to="/about" className="group flex items-center gap-3 px-6 py-3 bg-stone-50 hover:bg-slate-900 text-slate-900 hover:text-white rounded-lg transition-all duration-300">
              <span className="text-sm font-medium">查看詳情</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      )}

      {/* Categories - Minimalist Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="flex justify-between items-end mb-8 border-b border-stone-200 pb-4">
          <div>
            <span className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-1 block">Departments</span>
            <h2 className="text-2xl font-serif font-bold text-slate-900">科系分類</h2>
          </div>
          <Link to="/search" className="text-slate-500 hover:text-slate-900 text-sm font-medium flex items-center gap-1 transition-colors">
            View All <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {departments.slice(0, 11).map((dept) => (
            <Link 
              key={dept} 
              to={`/search?dept=${dept}`}
              className="group p-6 bg-white border border-stone-100 rounded-lg hover:border-slate-900 transition-all text-center"
            >
              <span className="block text-sm font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{dept}</span>
            </Link>
          ))}
          <Link 
              to={`/search`}
              className="p-6 bg-stone-100 border border-transparent rounded-lg hover:bg-slate-900 group transition-all text-center flex items-center justify-center"
            >
              <span className="block text-sm font-bold text-slate-500 group-hover:text-white transition-colors">更多...</span>
            </Link>
        </div>
      </section>

      {/* Featured Books */}
      <section className="bg-white py-20 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="text-center mb-12">
            <span className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-2 block">Curated Selection</span>
            <h2 className="text-3xl font-serif font-bold text-slate-900">本週熱門書籍</h2>
            <p className="text-slate-500 mt-2 max-w-xl mx-auto">經由 True core 認證的優質二手書籍，以最實惠的價格提供給您。</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/search" className="inline-block px-8 py-3 bg-slate-900 text-white font-medium rounded hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
              瀏覽所有藏書
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;