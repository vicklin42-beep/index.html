import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, ShoppingCart, Star, MapPin, Clock } from 'lucide-react';
import { Condition } from '../types';

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { books, addToCart, cart } = useStore();
  
  const book = books.find(b => b.id === id);

  if (!book) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-gray-700">找不到書籍</h2>
        <button onClick={() => navigate(-1)} className="mt-4 text-primary-600 hover:underline">返回上一頁</button>
      </div>
    );
  }

  const isInCart = cart.some(b => b.id === book.id);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-900 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" /> 返回搜尋
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Images Section */}
          <div className="md:w-1/2 bg-gray-50 p-6 flex items-center justify-center">
            <img 
              src={book.images[0]} 
              alt={book.title} 
              className="max-h-[500px] w-auto object-contain rounded-lg shadow-md"
            />
          </div>

          {/* Details Section */}
          <div className="md:w-1/2 p-8 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <span className="bg-primary-100 text-primary-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                {book.department}
              </span>
              <span className="text-gray-400 text-xs">上架日期: {book.createdAt.split('T')[0]}</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">{book.title}</h1>
            <p className="text-lg text-gray-600 mb-4">{book.author}</p>

            <div className="flex items-center gap-4 mb-6">
               <div className="flex items-center bg-gray-100 px-3 py-1 rounded-lg">
                  <Star className="h-4 w-4 text-yellow-500 mr-1 fill-yellow-500" />
                  <span className="font-semibold text-gray-700">{book.condition} 級書況</span>
               </div>
               <span className="text-gray-400 text-sm">|</span>
               <div className="text-gray-600 text-sm">庫存: {book.stock}</div>
            </div>

            <div className="prose prose-sm text-gray-600 mb-8 border-t border-b border-gray-100 py-4">
              <h3 className="font-bold text-gray-900 mb-1">賣家描述</h3>
              <p>{book.description}</p>
              <p className="mt-2 text-primary-600 font-medium">適用課程：{book.courseName}</p>
            </div>

            <div className="mt-auto">
              <div className="flex items-end gap-3 mb-6">
                <span className="text-4xl font-bold text-primary-600">NT$ {book.price}</span>
                <span className="text-lg text-gray-400 line-through mb-1">NT$ {book.originalPrice}</span>
              </div>

              {/* Delivery Info */}
              <div className="bg-orange-50 p-4 rounded-xl mb-6">
                <div className="flex items-start gap-3">
                   <div className="bg-orange-100 p-2 rounded-full text-orange-600">
                     <MapPin className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="font-bold text-orange-900 text-sm">面交地點: 郵局前廣場 / S 棟大廳</p>
                     <p className="text-orange-700 text-xs mt-1">下單後系統將自動通知賣家安排時間。</p>
                   </div>
                </div>
              </div>

              <button
                onClick={() => !isInCart && addToCart(book)}
                disabled={isInCart || book.stock <= 0}
                className={`w-full py-4 px-6 rounded-xl flex items-center justify-center font-bold text-lg transition-colors
                  ${isInCart 
                    ? 'bg-green-100 text-green-700 cursor-default' 
                    : book.stock <= 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-xl'}`}
              >
                {isInCart ? (
                  '已加入購物車'
                ) : book.stock <= 0 ? (
                  '已售完'
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    加入購物車
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;