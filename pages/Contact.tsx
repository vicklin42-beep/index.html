import React, { useState } from 'react';
import { Mail, MessageSquare, Send } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">聯絡我們</h1>
        <p className="text-gray-500 mt-2">有任何問題或建議？歡迎隨時告訴我們。</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Info Card */}
        <div className="bg-primary-600 text-white p-8 rounded-2xl shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-6">客服資訊</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <Mail className="h-6 w-6 mr-4 mt-1 opacity-80" />
                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-primary-100">support@ntust-books.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <MessageSquare className="h-6 w-6 mr-4 mt-1 opacity-80" />
                <div>
                  <p className="font-bold">LINE 官方帳號</p>
                  <p className="text-primary-100">@ntust_books</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-primary-500">
            <p className="text-sm text-primary-200">
              服務時間：週一至週五 09:00 - 18:00<br/>
              我們會盡快在 24 小時內回覆您的訊息。
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <Send className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">訊息已發送！</h3>
              <p className="text-gray-500 mt-2">感謝您的聯絡，我們會盡快回覆。</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 text-primary-600 font-medium hover:underline">
                發送另一則訊息
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                <input required type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input required type="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">訊息內容</label>
                <textarea required rows={5} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none resize-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center">
                發送訊息 <Send className="ml-2 h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;