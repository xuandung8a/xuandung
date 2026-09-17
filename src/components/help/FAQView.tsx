import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { faqData } from '../../data/faqData';

export function FAQView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('tat-ca');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (question: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [question]: !prev[question]
    }));
  };

  const tabs = [
    { id: 'tat-ca', label: 'Tất cả' },
    ...faqData.map(cat => ({ id: cat.id, label: cat.name }))
  ];

  const filteredData = faqData.map(category => {
    if (activeTab !== 'tat-ca' && activeTab !== category.id) {
      return { ...category, items: [] };
    }
    const filteredItems = category.items.filter(item => 
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...category, items: filteredItems };
  }).filter(category => category.items.length > 0);

  return (
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row gap-16 lg:gap-24 relative">
      
      {/* LEFT COLUMN: Editorial Sticky Sidebar */}
      <div className="w-full md:w-[40%] lg:w-[35%] flex-shrink-0 md:sticky md:top-32 h-max">
        <div className="inline-block rounded-full bg-black/5 px-4 py-1.5 mb-6 border border-black/5">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Hỗ trợ khách hàng</span>
        </div>
        
        <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-8">
          Giải đáp<br/>mọi thắc mắc.
        </h1>
        
        <p className="text-[17px] text-slate-500 mb-12 leading-relaxed max-w-sm">
          Tìm hiểu cách AI của PixaID giúp bạn tạo ảnh thẻ chuẩn quốc tế ngay tại nhà chỉ trong vài giây.
        </p>

        {/* Search Bar - Double Bezel */}
        <div className="relative group">
          <div className="absolute -inset-[1px] rounded-[1.25rem] bg-gradient-to-b from-black/5 to-transparent pointer-events-none transition-opacity opacity-100 group-hover:opacity-0" />
          <div className="absolute -inset-[1px] rounded-[1.25rem] bg-gradient-to-b from-blue-500/20 to-blue-500/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative bg-white rounded-[calc(1.25rem-1px)] flex items-center shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
            <Search className="absolute left-5 w-5 h-5 text-slate-300" strokeWidth={2} />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Bạn cần tìm gì?"
              className="w-full bg-transparent border-none py-5 pl-14 pr-6 text-[16px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-0"
            />
          </div>
        </div>
        
        {/* CTA in sidebar */}
        <div className="mt-16 hidden md:block">
          <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Không tìm thấy?</h3>
          <div className="flex flex-col gap-3">
             <Link to="/lien-he" className="group flex items-center justify-between w-max text-[15px] font-semibold text-slate-600 hover:text-slate-900 transition-colors">
               Liên hệ hỗ trợ
               <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-slate-100 ml-3 group-hover:bg-slate-200 group-hover:translate-x-1 transition-all">
                 <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
               </span>
             </Link>
             <Link to="/bao-cao-loi" className="group flex items-center justify-between w-max text-[15px] font-semibold text-slate-600 hover:text-slate-900 transition-colors">
               Báo lỗi & Góp ý
               <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-slate-100 ml-3 group-hover:bg-slate-200 group-hover:translate-x-1 transition-all">
                 <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
               </span>
             </Link>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Content */}
      <div className="w-full md:w-[60%] lg:w-[65%] min-w-0">
        
        {/* Tabs - Pill style */}
        <div className="flex flex-wrap gap-2 mb-12">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-[14px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-transparent text-slate-500 hover:bg-black/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-16">
          {filteredData.length > 0 ? (
            filteredData.map((category) => (
              <div key={category.id} className="scroll-mt-32">
                {activeTab === 'tat-ca' && !searchQuery && (
                  <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-4">
                    {category.name}
                    <div className="h-[1px] flex-1 bg-slate-200/60 mt-1"></div>
                  </h3>
                )}
                
                <div className="space-y-4">
                  {category.items.map((item, index) => {
                    const isOpen = openItems[item.question] || false;
                    return (
                      <div 
                        key={index} 
                        className={`group rounded-[2rem] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] bg-white ${
                          isOpen ? 'shadow-[0_20px_40px_rgb(0,0,0,0.06)] ring-1 ring-black/5' : 'shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-black/5'
                        }`}
                      >
                        <button
                          onClick={() => toggleItem(item.question)}
                          className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
                        >
                          <span className={`text-[17px] md:text-[19px] leading-snug font-bold pr-8 transition-colors duration-300 ${isOpen ? 'text-slate-900' : 'text-slate-700 group-hover:text-slate-900'}`}>
                            {item.question}
                          </span>
                          <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'bg-slate-900 text-white rotate-180' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600'}`}>
                            {isOpen ? <Minus className="w-5 h-5" strokeWidth={2.5} /> : <Plus className="w-5 h-5" strokeWidth={2.5} />}
                          </div>
                        </button>
                        
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                            >
                              <div className="px-6 md:px-8 pb-8 pt-0 text-[16px] leading-[1.8] text-slate-500 max-w-3xl">
                                {item.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-24 px-6 rounded-[2rem] bg-white shadow-[0_2px_10px_rgb(0,0,0,0.02)] ring-1 ring-black/5">
              <Search className="w-12 h-12 mx-auto mb-6 text-slate-200" strokeWidth={1.5} />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Không tìm thấy kết quả</h3>
              <p className="text-slate-500">Thử thay đổi từ khóa khác xem sao nhé.</p>
            </div>
          )}
        </div>

        {/* Mobile CTA */}
        <div className="mt-16 pt-12 border-t border-slate-200 md:hidden">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Không tìm thấy câu trả lời?</h3>
          <div className="flex flex-col gap-4">
             <Link to="/lien-he" className="flex items-center justify-center gap-2 bg-slate-900 text-white font-bold py-4 px-8 rounded-full transition-all">
               Liên hệ hỗ trợ
             </Link>
             <Link to="/bao-cao-loi" className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 font-bold py-4 px-8 rounded-full transition-all shadow-sm">
               Báo lỗi & Góp ý
             </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
