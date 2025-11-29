import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Trash2, ArrowRight } from 'lucide-react';

const Cart = () => {
  const { cart, removeFromCart, placeOrder } = useStore();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    if (confirm('確定要送出訂單嗎？系統將產生取貨通知。')) {
      placeOrder();
      navigate('/profile');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-gray-700 mb-2">購物車是空的</h2>
        <p className="text-gray-500 mb-6">趕快去尋找需要的課本吧！</p>
        <Link to="/search" className="bg-primary-600 text-white px-6 py-2 rounded-full font-medium hover:bg-primary-700 transition-colors">
          去逛逛
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">我的購物車</h1>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <ul className="divide-y divide-gray-100">
          {cart.map((book) => (
            <li key={book.id} className="p-6 flex flex-col sm:flex-row items-center gap-6">
              <img src={book.images[0]} alt={book.title} className="w-20 h-28 object-cover rounded bg-gray-100" />
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-bold text-gray-900">{book.title}</h3>
                <p className="text-sm text-gray-500">{book.courseName}</p>
                <div className="mt-1 flex items-center justify-center sm:justify-start gap-2">
                   <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">{book.condition} 級</span>
                </div>
              </div>
              <div className="text-right flex flex-col items-center sm:items-end gap-2">
                <span className="text-xl font-bold text-primary-600">NT$ {book.price}</span>
                <button 
                  onClick={() => removeFromCart(book.id)}
                  className="text-red-500 hover:text-red-700 text-sm flex items-center"
                >
                  <Trash2 className="h-4 w-4 mr-1" /> 移除
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center bg-gray-50 p-6 rounded-xl border border-gray-200">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-500 text-sm">總計 {cart.length} 本書</p>
          <p className="text-3xl font-bold text-gray-900">NT$ {total}</p>
        </div>
        <button 
          onClick={handleCheckout}
          className="bg-primary-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all flex items-center shadow-lg hover:shadow-primary-500/30"
        >
          確認下單 <ArrowRight className="ml-2 h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default Cart;