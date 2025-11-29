import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import BookCard from '../components/BookCard';
import { Department } from '../types';
import { Filter } from 'lucide-react';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { books } = useStore();

  const query = searchParams.get('q') || '';
  const deptFilter = searchParams.get('dept') || 'All';

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesQuery = query === '' || 
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.courseName.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase());
      
      const matchesDept = deptFilter === 'All' || book.department === deptFilter;

      return matchesQuery && matchesDept;
    });
  }, [books, query, deptFilter]);

  const handleDeptChange = (dept: string) => {
    if (dept === 'All') {
      searchParams.delete('dept');
    } else {
      searchParams.set('dept', dept);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 min-h-screen">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm sticky top-24">
            <div className="flex items-center gap-2 mb-4 text-gray-900 font-bold">
              <Filter className="h-5 w-5" />
              <span>篩選條件</span>
            </div>
            
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-700 mb-3">系所分類</h4>
              <div className="space-y-2">
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="dept" 
                    checked={deptFilter === 'All'} 
                    onChange={() => handleDeptChange('All')}
                    className="text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-600">全部</span>
                </label>
                {Object.values(Department).map(d => (
                   <label key={d} className="flex items-center cursor-pointer">
                   <input 
                     type="radio" 
                     name="dept" 
                     checked={deptFilter === d} 
                     onChange={() => handleDeptChange(d)}
                     className="text-primary-600 focus:ring-primary-500"
                   />
                   <span className="ml-2 text-sm text-gray-600">{d}</span>
                 </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <main className="flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              {query ? `搜尋: "${query}"` : '所有書籍'}
            </h1>
            <p className="text-gray-500 text-sm mt-1">共有 {filteredBooks.length} 筆結果</p>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-gray-100 border-dashed">
              <p className="text-gray-400 mb-2">沒有找到相關書籍</p>
              <button 
                onClick={() => { setSearchParams({}); }}
                className="text-primary-600 font-medium hover:underline"
              >
                清除所有篩選
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SearchPage;