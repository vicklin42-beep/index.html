import React from 'react';
import { MOCK_EVENTS } from '../constants';
import { Calendar, MapPin, Users, HelpCircle, ChevronDown, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-gold-500 font-bold tracking-widest text-xs uppercase mb-4 block">About Us</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-8">關於 True core</h1>
          <p className="text-xl text-slate-300 leading-relaxed font-light">
            我們致力於打造台科大最透明、標準化的二手書交易平台。<br/>
            透過嚴謹的「S級認證」，讓知識的傳承不再廉價，而是充滿價值的延續。
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 -mt-12 relative z-10">
        {/* Mission Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { title: '價格透明', icon: Users, desc: '嚴格的 S/A/B/C 書況分級制度，每種等級對應固定折數，保障買賣雙方權益。' },
            { title: '專業託售', icon: CheckCircle, desc: '您只需繳交書籍，後續的書況審核、上架拍照、面交販售全由我們專業團隊代勞。' },
            { title: '永續循環', icon: Calendar, desc: '讓閒置的課本循環利用，減少紙張浪費，建立校園內的永續知識生態圈。' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-lg shadow-slate-200/50 border border-stone-100 text-center hover:-translate-y-1 transition-transform duration-300">
              <div className="w-14 h-14 bg-slate-50 text-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-3 font-serif">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Grading Standards */}
        <div className="mb-20">
           <div className="text-center mb-10">
              <h2 className="text-3xl font-serif font-bold text-slate-900">書況評級標準</h2>
              <p className="text-slate-500 mt-2">Grading System</p>
           </div>
           
           <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="bg-slate-50 border-b border-stone-200">
                   <th className="p-5 font-bold text-slate-900 text-sm uppercase tracking-wider">等級 Grade</th>
                   <th className="p-5 font-bold text-slate-900 text-sm uppercase tracking-wider">條件 Criteria</th>
                   <th className="p-5 font-bold text-slate-900 text-sm uppercase tracking-wider w-32 text-center">要求</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-stone-100">
                 <tr>
                   <td className="p-5 align-top bg-slate-50/50">
                     <span className="inline-block px-3 py-1 rounded text-sm font-bold bg-slate-900 text-gold-400 border border-slate-700">S 級 (近全新)</span>
                   </td>
                   <td className="p-5 text-sm text-slate-600">
                     <ul className="list-disc pl-4 space-y-2">
                       <li>幾乎沒翻閱痕跡，書體結構完美</li>
                       <li>內部無任何筆記、劃線</li>
                       <li>封面封底無折痕、光澤完好</li>
                       <li>切口乾淨無污漬</li>
                     </ul>
                   </td>
                   <td className="p-5 text-center text-xs font-bold text-slate-400 uppercase tracking-wide">需全部符合</td>
                 </tr>
                 <tr>
                   <td className="p-5 align-top">
                     <span className="inline-block px-3 py-1 rounded text-sm font-bold bg-stone-200 text-slate-700">A 級 (輕微使用)</span>
                   </td>
                   <td className="p-5 text-sm text-slate-600">
                     <ul className="list-disc pl-4 space-y-2">
                       <li>允許少量劃線（不影響閱讀）</li>
                       <li>可能有簽名或極輕微筆跡</li>
                       <li>封角有輕微磨損</li>
                     </ul>
                   </td>
                   <td className="p-5 text-center text-xs font-bold text-slate-400 uppercase tracking-wide">允許 1-2 項</td>
                 </tr>
                 <tr>
                   <td className="p-5 align-top">
                     <span className="inline-block px-3 py-1 rounded text-sm font-bold bg-white border border-stone-200 text-slate-600">B 級 (明顯註記)</span>
                   </td>
                   <td className="p-5 text-sm text-slate-600">
                     <ul className="list-disc pl-4 space-y-2">
                       <li>有明顯筆記或重點劃記</li>
                       <li>書角有折痕或壓痕</li>
                       <li>封面有明顯使用磨損</li>
                     </ul>
                   </td>
                   <td className="p-5 text-center text-xs font-bold text-slate-400 uppercase tracking-wide">可包含</td>
                 </tr>
               </tbody>
             </table>
           </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif font-bold text-slate-900">常見問題</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: '如何賣書？流程是什麼？', a: '1. 上網填寫書籍資料。\n2. 於預約時間或學期初/末的收書活動，將實體書交給我們。\n3. 我們審視書況後，依分類替您售出。' },
              { q: '賣書的價格如何決定？', a: '我們採行「價格透明」政策。依據上方表格的書況（S/A/B/C），每種等級有對應的固定折數。S級價格最高，C級最低。' },
              { q: '如何購買書籍？', a: '搜尋您需要的書籍，點擊「加入購物車」並送出訂單。系統會生成訂單編號，請於指定時間前往面交地點付款取書。' },
            ].map((faq, idx) => (
              <details key={idx} className="group bg-white rounded-lg border border-stone-200 overflow-hidden">
                <summary className="flex justify-between items-center p-5 cursor-pointer font-bold text-slate-800 hover:bg-stone-50 transition-colors">
                  {faq.q}
                  <ChevronDown className="h-5 w-5 text-stone-400 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-stone-100 pt-4 whitespace-pre-line text-sm">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;