import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Department, Condition } from '../types';
import { Upload, DollarSign, AlertCircle, Info, BookOpen, Check } from 'lucide-react';

const Sell = () => {
  const navigate = useNavigate();
  const { addBook } = useStore();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    courseName: '',
    department: Department.CS,
    originalPrice: '',
    condition: Condition.B,
    description: '',
    imageUrl: ''
  });

  const [estimatedPrice, setEstimatedPrice] = useState(0);

  useEffect(() => {
    const original = Number(formData.originalPrice) || 0;
    let multiplier = 0.3; 
    switch (formData.condition) {
      case Condition.S: multiplier = 0.7; break;
      case Condition.A: multiplier = 0.6; break;
      case Condition.B: multiplier = 0.5; break;
      case Condition.C: multiplier = 0.4; break;
    }
    setEstimatedPrice(Math.round((original * multiplier) / 10) * 10);
  }, [formData.originalPrice, formData.condition]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      addBook({
        title: formData.title,
        author: formData.author,
        courseName: formData.courseName,
        department: formData.department as Department,
        price: estimatedPrice,
        originalPrice: Number(formData.originalPrice),
        condition: formData.condition,
        description: formData.description,
        images: [formData.imageUrl || 'https://picsum.photos/400/600?random=' + Math.random()],
        stock: 1
      });
      setLoading(false);
      navigate('/profile');
      alert('書籍資料已提交！請記得於指定時間將書本帶至收書地點進行審核與上架。');
    }, 1000);
  };

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <span className="text-gold-600 font-bold tracking-widest text-xs uppercase mb-2 block">Sell Your Books</span>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">書籍託售服務</h1>
          <p className="text-slate-500 leading-relaxed">
            True core 提供專業的代售服務。只需填寫資料並將書籍交給我們，後續的審核、拍照、上架與面交全由我們處理。
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Grading Standards Sidebar */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-slate-900 font-bold pb-4 border-b border-stone-100">
                <BookOpen className="h-5 w-5" />
                <span className="font-serif">書況評級標準</span>
              </div>
              
              <div className="space-y-6">
                {[
                  { grade: 'S', title: '近全新', bg: 'bg-slate-900 text-gold-400', desc: ['幾乎沒翻閱痕跡', '無筆記、無劃線', '外觀完整無瑕疵'] },
                  { grade: 'A', title: '輕微使用', bg: 'bg-stone-200 text-slate-800', desc: ['少量劃線', '封角輕微磨損', '允許輕微筆跡'] },
                  { grade: 'B', title: '明顯註記', bg: 'bg-white border border-stone-200 text-slate-600', desc: ['有筆記劃記', '折痕明顯', '封面有磨損'] },
                  { grade: 'C', title: '瑕疵書', bg: 'bg-white border border-stone-200 text-slate-400', desc: ['破損、水漬', '嚴重筆記', '缺頁'] }
                ].map((item) => (
                  <div key={item.grade}>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold ${item.bg}`}>{item.grade}</span>
                      <span className="text-sm font-bold text-slate-800">{item.title}</span>
                    </div>
                    <ul className="pl-8 space-y-1">
                      {item.desc.map((d, i) => (
                        <li key={i} className="text-xs text-slate-500 list-disc">{d}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-stone-50 p-4 rounded-lg border border-stone-200">
                 <p className="text-xs text-slate-500 leading-relaxed">
                   <strong className="text-slate-900 block mb-1">注意：</strong>
                   最終書況等級將由 True core 工作人員於現場實體審核後判定。
                 </p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white rounded-xl shadow-lg border border-stone-200 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-slate-800 to-slate-600"></div>
              <div className="p-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Section 1 */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-6 h-6 rounded-full bg-stone-100 text-slate-600 flex items-center justify-center text-xs mr-2">1</span>
                      書籍基本資訊
                    </h3>
                    <div className="grid grid-cols-1 gap-5">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">書名 Title</label>
                        <input
                          required
                          type="text"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:ring-1 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">作者 Author</label>
                          <input
                            type="text"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">對應課程 Course</label>
                          <input
                            required
                            type="text"
                            name="courseName"
                            value={formData.courseName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">系所 Department</label>
                          <select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                          >
                            {Object.values(Department).map(d => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                      </div>
                    </div>
                  </div>

                  <hr className="border-stone-100" />

                  {/* Section 2 */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-6 h-6 rounded-full bg-stone-100 text-slate-600 flex items-center justify-center text-xs mr-2">2</span>
                      價格與狀況
                    </h3>
                    <div className="bg-stone-50 p-6 rounded-lg border border-stone-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">原價 (NT$)</label>
                          <input
                            required
                            type="number"
                            name="originalPrice"
                            value={formData.originalPrice}
                            onChange={handleChange}
                            placeholder="0"
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-white focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">自我評級</label>
                          <select
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-white focus:ring-1 focus:ring-slate-900 outline-none transition-all"
                          >
                            <option value={Condition.S}>S 級 (70% 原價)</option>
                            <option value={Condition.A}>A 級 (60% 原價)</option>
                            <option value={Condition.B}>B 級 (50% 原價)</option>
                            <option value={Condition.C}>C 級 (40% 原價)</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-between bg-white p-4 rounded border border-stone-200 shadow-sm">
                        <div className="flex items-center text-sm text-slate-600">
                          <DollarSign className="h-4 w-4 mr-1 text-gold-500" />
                          <span>預估售出價格</span>
                        </div>
                        <div className="text-2xl font-bold text-slate-900 font-serif">
                          NT$ {estimatedPrice}
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr className="border-stone-100" />

                   {/* Section 3 */}
                   <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                      <span className="w-6 h-6 rounded-full bg-stone-100 text-slate-600 flex items-center justify-center text-xs mr-2">3</span>
                      詳細描述
                    </h3>
                    <div className="space-y-4">
                      <textarea
                        rows={3}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="補充說明書況細節..."
                        className="w-full px-4 py-3 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white focus:ring-1 focus:ring-slate-900 outline-none resize-none transition-all"
                      />
                       <div className="flex gap-2">
                        <input
                          type="text"
                          name="imageUrl"
                          value={formData.imageUrl}
                          onChange={handleChange}
                          placeholder="封面照片網址 (Optional)"
                          className="flex-1 px-4 py-2 rounded-lg border border-stone-200 bg-stone-50 focus:bg-white outline-none text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-4 rounded-lg font-bold text-lg tracking-wide transition-all
                      ${loading ? 'bg-stone-300 cursor-wait text-white' : 'bg-slate-900 text-white hover:bg-slate-800 shadow-xl hover:shadow-2xl hover:-translate-y-0.5'}`}
                  >
                    {loading ? 'Processing...' : '提交申請 Submit Application'}
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-2">點擊提交即代表您同意 True core 的託售條款與服務政策。</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sell;