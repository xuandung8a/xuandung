import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { articles } from '../data/news';

export function News() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans">
      
      {/* Hero Section */}
      <div className="relative w-full h-[420px] md:h-[500px] flex items-center justify-center mt-[72px] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/pixaid_news_bg.jpg" 
            alt="PixaID News Background" 
            className="w-full h-full object-cover transform scale-105"
          />
          <div className="absolute inset-0 bg-[#061e2e]/60 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/5 to-transparent h-full"></div>
        </div>

        {/* Hero Content */}
        <div className="max-w-[800px] mx-auto px-5 w-full relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#12aebc] animate-pulse"></span>
            <span className="text-[12.5px] font-bold text-white uppercase tracking-widest">Tin tức & Sự kiện</span>
          </div>
          
          <h1 className="text-[40px] md:text-[56px] font-black text-white leading-[1.15] tracking-tight mb-5 drop-shadow-xl">
            Khám phá <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#12aebc] to-[#40e0d0]">PixaID</span>
          </h1>
          
          <p className="text-[16px] md:text-[18px] text-white/90 max-w-2xl leading-relaxed font-medium drop-shadow-md mb-10">
            Cập nhật các thông tin mới nhất về sự kiện, kiến thức thẩm định ảnh hồ sơ và các tính năng công nghệ AI tiên tiến nhất.
          </p>

          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-800 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg">
            <Link to="/" className="hover:text-[#12aebc] transition-colors">Trang chủ</Link>
            <ChevronRight className="w-4 h-4 opacity-40" />
            <span className="text-[#12aebc]">Tin tức PixaID</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1200px] mx-auto px-5 pt-8 pb-16 md:pt-12 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Left Column: Article List (col-span-8) */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-8 md:gap-10">
              {articles.map((article) => (
                <div key={article.id} className="group flex flex-col md:flex-row gap-6 md:gap-8 items-stretch bg-white rounded-2xl p-4 md:p-5 border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_-4px_rgba(18,174,188,0.12)] hover:border-[#12aebc]/20 transition-all duration-300">
                  {/* Thumbnail */}
                  <Link to={`/tin-tuc/${article.slug}`} className="w-full md:w-[42%] aspect-[4/3] shrink-0 overflow-hidden rounded-xl bg-slate-50 relative">
                    <div className="absolute inset-0 bg-[#0f172a]/5 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                    <img 
                      src={article.image} 
                      alt={article.title} 
                      className="absolute inset-0 w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </Link>
                  
                  {/* Content */}
                  <div className="flex flex-col flex-1 py-1 md:py-2">
                    <div className="flex items-center gap-2.5 mb-3.5 text-[13px]">
                      <span className="px-2.5 py-1 rounded-md bg-[#12aebc]/10 text-[#12aebc] font-bold uppercase tracking-wider">{article.category}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 font-medium">{article.date}</span>
                    </div>
                    <Link to={`/tin-tuc/${article.slug}`} className="block mb-3.5">
                      <h2 className="text-[22px] md:text-[26px] font-black text-[#0f172a] leading-[1.3] group-hover:text-[#12aebc] transition-colors line-clamp-3">
                        {article.title}
                      </h2>
                    </Link>
                    <p className="text-[#475569] text-[15.5px] leading-[1.65] line-clamp-3 mb-6">
                      {article.excerpt}
                    </p>
                    <div className="mt-auto">
                      <Link to={`/tin-tuc/${article.slug}`} className="inline-flex items-center text-[#12aebc] font-bold text-[14px] group/link">
                        Đọc tiếp
                        <svg className="w-4 h-4 ml-1.5 transform group-hover/link:translate-x-1.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-1.5 mt-12 text-[14.5px] font-medium border-t border-slate-100 pt-10">
              <span className="px-4 py-2.5 text-slate-400 cursor-not-allowed">« Trước</span>
              <span className="w-10 h-10 flex items-center justify-center rounded-md bg-[#12aebc] text-white font-bold shadow-sm">1</span>
              <Link to="#" className="w-10 h-10 flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 transition-colors">2</Link>
              <Link to="#" className="w-10 h-10 flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 transition-colors">3</Link>
              <span className="px-2 py-2.5 text-slate-400">...</span>
              <Link to="#" className="w-10 h-10 flex items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 transition-colors">5</Link>
              <Link to="#" className="px-4 py-2.5 text-[#12aebc] hover:bg-slate-50 rounded-md transition-colors">Tiếp »</Link>
            </div>
          </div>

          {/* Right Column: Sidebar (col-span-4) */}
          <div className="lg:col-span-4">
            
            <div className="sticky top-32 flex flex-col gap-12">
              
              {/* CTA Block - Clean & Minimalist */}
              <div className="bg-slate-50 p-7 md:p-8 rounded-2xl border border-slate-100/80">
                <h3 className="text-[19px] font-bold text-[#0f172a] mb-2.5">Sẵn sàng trải nghiệm?</h3>
                <p className="text-[#475569] text-[14.5px] leading-relaxed mb-6">
                  Kiểm tra chất lượng và độ tuân thủ của ảnh hồ sơ ngay lập tức với công nghệ AI của PixaID.
                </p>
                <Link to="/upload" className="inline-flex items-center justify-center w-full bg-[#0f172a] hover:bg-[#1e293b] text-white font-semibold text-[14.5px] py-3.5 rounded-xl transition-colors shadow-sm">
                  Tạo ảnh ngay
                </Link>
              </div>

              {/* Latest Posts Widget - Minimalist Layout */}
              <div>
                <h3 className="text-[13px] font-bold text-[#0f172a] uppercase tracking-widest mb-6 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-[#0f172a]"></span>
                  Bài đăng mới nhất
                </h3>
                
                <div className="flex flex-col gap-6">
                  {/* Featured Sidebar Post */}
                  <div className="group">
                    <Link to={`/tin-tuc/${articles[0].slug}`} className="block aspect-[4/3] overflow-hidden rounded-xl mb-4 bg-slate-50 relative">
                      <img 
                        src={articles[0].image} 
                        alt={articles[0].title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </Link>
                    <Link to={`/tin-tuc/${articles[0].slug}`}>
                      <h4 className="text-[17px] font-bold text-[#0f172a] leading-[1.4] mb-2 group-hover:text-[#12aebc] transition-colors line-clamp-3">
                        {articles[0].title}
                      </h4>
                    </Link>
                    <div className="text-[13px] text-slate-500 font-medium">
                      {articles[0].date}
                    </div>
                  </div>


                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
