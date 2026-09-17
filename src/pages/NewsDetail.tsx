import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { articles } from '../data/news';

export function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  
  const article = articles.find(a => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]); // Re-scroll when slug changes (navigating between articles)

  if (!article) {
    return (
      <div className="bg-white min-h-screen font-sans flex flex-col items-center justify-center pt-32 pb-20">
        <h1 className="text-3xl font-bold text-slate-800 mb-4">Bài viết không tồn tại</h1>
        <p className="text-slate-500 mb-8">Xin lỗi, chúng tôi không thể tìm thấy bài viết bạn đang yêu cầu.</p>
        <button onClick={() => navigate('/tin-tuc')} className="px-6 py-3 bg-[#12aebc] text-white rounded-lg font-medium hover:bg-[#0f95a2] transition-colors">
          Quay lại trang tin tức
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen font-sans">
      
      {/* Header Spacer for fixed header */}
      <div className="h-[72px] w-full bg-[#061e2e]"></div>

      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-5 py-4">
          <div className="flex items-center text-[13px] font-medium text-slate-500">
            <Link to="/" className="hover:text-[#12aebc] transition-colors">Trang chủ</Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 opacity-50" />
            <Link to="/tin-tuc" className="hover:text-[#12aebc] transition-colors">Tin tức PixaID</Link>
            <ChevronRight className="w-3.5 h-3.5 mx-2 opacity-50" />
            <span className="text-slate-800 line-clamp-1">{article.title}</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1200px] mx-auto px-5 pt-8 pb-16 md:pt-12 md:pb-24">
        
        {/* Back button (Mobile mainly) */}
        <Link to="/tin-tuc" className="inline-flex items-center text-[#12aebc] font-medium text-[14px] hover:text-[#0e8a96] transition-colors mb-6 md:mb-10 group">
          <ArrowLeft className="w-4 h-4 mr-1.5 transform group-hover:-translate-x-1 transition-transform" />
          Quay lại danh sách
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          
          {/* Left Column: Article Content (col-span-8) */}
          <div className="lg:col-span-8">
            
            {/* Article Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4 text-[13px]">
                <span className="text-[#12aebc] font-bold uppercase tracking-wider">{article.category}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500 font-medium">{article.date}</span>
              </div>
              <h1 className="text-[28px] md:text-[36px] lg:text-[40px] font-extrabold text-[#0f172a] leading-[1.25] mb-6">
                {article.title}
              </h1>
              <p className="text-[17px] md:text-[18px] text-[#475569] leading-[1.7] font-medium italic border-l-4 border-[#12aebc] pl-5 py-1">
                {article.excerpt}
              </p>
            </div>

            {/* Featured Image */}
            <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden mb-10 shadow-sm border border-slate-100">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Article Body Content */}
            {/* We use dangerouslySetInnerHTML to render the HTML content from our data file. 
                In a real app with a CMS, this is standard practice (after sanitization). */}
            <div 
              className="article-content max-w-none text-[16px] md:text-[17px] text-[#334155] leading-[1.8]"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Article Footer & Share */}
            <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-[14px] font-bold text-slate-700">Chia sẻ bài viết:</span>
                <div className="flex gap-2">
                  <button className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#1877F2] hover:text-white transition-colors" title="Facebook">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
                  </button>
                  <button className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#0A66C2] hover:text-white transition-colors" title="LinkedIn">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  </button>
                  <button className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-colors" title="Copy Link">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                  </button>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[12px] font-medium">#{article.category}</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[12px] font-medium">#PixaID</span>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[12px] font-medium">#CongNgheAI</span>
              </div>
            </div>

          </div>

          {/* Right Column: Sidebar (col-span-4) */}
          <div className="lg:col-span-4">
            
            {/* CTA Button */}
            <Link to="/upload" className="block w-full bg-[#12aebc] hover:bg-[#0f95a2] text-white text-center font-extrabold text-[16px] tracking-wide py-4 rounded-lg uppercase transition-all mb-12 shadow-[0_8px_20px_rgba(18,174,188,0.25)] hover:shadow-[0_12px_25px_rgba(18,174,188,0.35)] hover:-translate-y-0.5">
              Tạo ảnh ngay
            </Link>

            {/* Latest Posts Widget */}
            <div className="sticky top-32">
              <h3 className="text-[15px] font-extrabold text-[#0f172a] uppercase tracking-wider mb-6 pb-4 border-b-2 border-slate-100 flex items-center">
                <span className="w-2 h-2 bg-[#12aebc] rounded-full mr-3"></span>
                Bài đăng mới nhất
              </h3>
              
              <div className="flex flex-col gap-6">
                {/* Featured Sidebar Post */}
                <div className="group border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 bg-white">
                  <Link to={`/tin-tuc/${articles[0].slug}`} className="block aspect-[16/9] overflow-hidden relative">
                    <img 
                      src={articles[0].image} 
                      alt={articles[0].title}
                      className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </Link>
                  <div className="p-5">
                    <Link to={`/tin-tuc/${articles[0].slug}`}>
                      <h4 className="text-[17px] font-bold text-[#0f172a] leading-[1.4] mb-3 group-hover:text-[#12aebc] transition-colors line-clamp-3">
                        {articles[0].title}
                      </h4>
                    </Link>
                    <div className="flex items-center text-[12.5px] text-slate-500 font-medium">
                      {articles[0].date}
                    </div>
                  </div>
                </div>

                {/* Smaller Sidebar Posts */}
                {articles.slice(1).map(recentArticle => (
                  <div key={recentArticle.id} className="flex gap-4 group p-2 -mx-2 rounded-xl hover:bg-slate-50 transition-colors">
                    <Link to={`/tin-tuc/${recentArticle.slug}`} className="w-[85px] h-[85px] shrink-0 rounded-lg overflow-hidden bg-slate-100 relative border border-slate-200/60 shadow-sm">
                      <img 
                        src={recentArticle.image} 
                        alt={recentArticle.title}
                        className="absolute inset-0 w-full h-full object-cover object-center transform group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                    </Link>
                    <div className="flex flex-col justify-center py-1">
                      <Link to={`/tin-tuc/${recentArticle.slug}`}>
                        <h4 className="text-[15px] font-bold text-[#0f172a] leading-[1.4] mb-2 group-hover:text-[#12aebc] transition-colors line-clamp-2">
                          {recentArticle.title}
                        </h4>
                      </Link>
                      <div className="text-[12.5px] text-slate-500 font-medium mt-auto">
                        {recentArticle.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
