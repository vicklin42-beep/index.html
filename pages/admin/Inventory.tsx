import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Edit, Trash2, Plus } from 'lucide-react';

const Inventory = () => {
  const { books, deleteBook } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.courseName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">庫存管理</h1>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-primary-700">
          <Plus className="h-4 w-4 mr-2" /> 新增書籍
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <input 
            type="text" 
            placeholder="搜尋書名或課程..." 
            className="w-full max-w-md px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-500 font-medium">
              <tr>
                <th className="px-6 py-4">書名</th>
                <th className="px-6 py-4">課程 / 系所</th>
                <th className="px-6 py-4">價格</th>
                <th className="px-6 py-4">庫存</th>
                <th className="px-6 py-4">狀態</th>
                <th className="px-6 py-4 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredBooks.map(book => (
                <tr key={book.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    <div className="flex items-center">
                       <img src={book.images[0]} className="w-8 h-10 object-cover rounded mr-3 bg-gray-200" alt="" />
                       <span className="line-clamp-1">{book.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {book.courseName} <span className="text-xs text-gray-400 block">{book.department}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">NT$ {book.price}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${book.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {book.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <span className="text-gray-500">{book.isSold ? '已售出' : '上架中'}</span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="text-gray-400 hover:text-primary-600 transition-colors">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button onClick={() => deleteBook(book.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;