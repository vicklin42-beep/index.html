import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Condition } from '../types';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const getConditionStyle = (c: Condition) => {
    switch (c) {
      case Condition.S: return 'bg-slate-900 text-gold-400 border border-slate-700 shadow-sm';
      case Condition.A: return 'bg-stone-100 text-slate-700 border border-stone-200';
      case Condition.B: return 'bg-white text-slate-500 border border-stone-100';
      case Condition.C: return 'bg-white text-slate-400 border border-stone-100';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Link to={`/book/${book.id}`} className="group block bg-white rounded-t-lg rounded-b-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-stone-100">
      <div className="aspect-[3/4] w-full overflow-hidden bg-stone-100 relative">
        <img
          src={book.images[0]}
          alt={book.title}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        {book.stock <= 0 && (
          <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white font-serif tracking-widest px-4 py-2 border border-white/30 bg-white/10 backdrop-blur-md rounded">SOLD OUT</span>
          </div>
        )}
        <div className="absolute top-3 right-3">
             <span className={`inline-flex items-center px-2.5 py-1 rounded text-[10px] font-bold tracking-wider uppercase ${getConditionStyle(book.condition)}`}>
            {book.condition === Condition.S ? 'S - Pristine' : `${book.condition} Grade`}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="mb-2">
          <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">{book.courseName}</p>
        </div>
        <h3 className="text-base font-bold text-slate-900 line-clamp-2 h-11 mb-1 leading-snug group-hover:text-gold-600 transition-colors">{book.title}</h3>
        <p className="text-xs text-slate-500 font-medium mb-4">{book.author}</p>
        
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-stone-100">
          <div className="flex flex-col">
              <span className="text-xs text-stone-400 line-through decoration-stone-300">NT$ {book.originalPrice}</span>
              <p className="text-lg font-bold text-slate-900">NT$ {book.price}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <span className="text-lg leading-none mb-0.5">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default BookCard;