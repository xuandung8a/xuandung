import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { 
  FileBadge2, Globe2, CreditCard, Briefcase, 
  CarFront, Landmark, Search, GraduationCap,
  Package, Book, HeartPulse, ChevronRight, ChevronLeft, Flame, Paperclip, ArrowRight, CheckCircle2, LayoutGrid, ShieldCheck, Zap, Heart
} from 'lucide-react';

const popularItems = [
  { image: "/icao-card.png", icon: CreditCard, name: "Ảnh CCCD", sub: "2×3 cm", badge: "Phổ biến", badgeType: "blue" },
  { image: "/doc-passport.png", icon: FileBadge2, name: "Ảnh Hộ chiếu", sub: "35×45 mm", badge: "Hot", badgeType: "red" },
  { image: "/doc-visa.jpg", icon: Globe2, name: "Ảnh Visa", sub: "35×45 mm", badge: "Hot", badgeType: "red" },
  { image: "/cv_photo.png", icon: Briefcase, name: "Hồ sơ xin việc", sub: "3×4 cm" },
  { image: "/doc-driver.png", icon: CarFront, name: "Giấy phép lái xe", sub: "2×3 cm" },
  { image: "/3x4.png", icon: Search, name: "Ảnh 3×4", sub: "3×4 cm" },
  { image: "/id_4x6_photo.png", icon: Search, name: "Ảnh 4×6", sub: "4×6 cm" },
  { image: "/doc-student.png", icon: GraduationCap, name: "Thẻ sinh viên", sub: "2×3 cm", badge: "Mới", badgeType: "green" }
];

const categories = [
  {
    id: 'admin',
    label: 'Giấy tờ hành chính',
    tabIcon: Landmark,
    items: [
      { name: "CCCD", sub: "2×3 cm" },
      { name: "Thẻ tạm trú", sub: "2×3 cm" },
      { name: "Work Permit", sub: "3×4 cm" },
      { name: "Giấy phép cư trú", sub: "3×4 cm" }
    ]
  },
  {
    id: 'visa_passport',
    label: 'Visa, Hộ chiếu',
    tabIcon: Globe2,
    items: [
      { name: "Ảnh Visa", sub: "35×45 mm" },
      { name: "Ảnh hộ chiếu", sub: "35×45 mm" }
    ]
  },
  {
    id: 'education',
    label: 'Hồ sơ học tập',
    tabIcon: Package,
    items: [
      { name: "Hồ sơ nhập học (Đại học/Cao đẳng)", sub: "3×4 cm" },
      { name: "Hồ sơ lớp 1", sub: "3×4 cm" },
      { name: "Hồ sơ THCS", sub: "3×4 cm" },
      { name: "Hồ sơ THPT", sub: "3×4 cm" },
      { name: "Đại học/Cao đẳng", sub: "3×4 cm" },
      { name: "Hồ sơ du học", sub: "35×45 mm" },
      { name: "Hồ sơ học bổng", sub: "3×4 cm" },
      { name: "IELTS, TOEIC, TOPIK, HSK", sub: "3×4 cm" },
      { name: "Hồ sơ thi THPT Quốc gia", sub: "4×6 cm" },
      { name: "Hồ sơ thi chứng chỉ", sub: "3×4 cm" }
    ]
  },
  {
    id: 'career',
    label: 'Hồ sơ xin việc',
    tabIcon: Book,
    items: [
      { name: "CV", sub: "3×4 cm" },
      { name: "Hồ sơ xin việc", sub: "3×4 cm" },
      { name: "Hồ sơ lao động", sub: "3×4 cm" },
      { name: "Hồ sơ công chức", sub: "3×4 cm" },
      { name: "Hồ sơ xuất khẩu lao động", sub: "3×4 cm" },
      { name: "Hồ sơ định cư", sub: "35×45 mm" },
      { name: "Sơ yếu lý lịch", sub: "2×3 cm" }
    ]
  },
  {
    id: 'cards',
    label: 'Thẻ & giấy phép',
    tabIcon: CreditCard,
    items: [
      { name: "Giấy phép lái xe (A1, A, B1, B2...)", sub: "2×3 cm" },
      { name: "Thẻ học sinh", sub: "2×3 cm" },
      { name: "Thẻ sinh viên", sub: "2×3 cm" },
      { name: "Thẻ nhân viên", sub: "2×3 cm" }
    ]
  },
  {
    id: 'sizes',
    label: 'Kích thước ảnh',
    tabIcon: Paperclip,
    items: [
      { name: "2×3 cm", sub: "Kích thước thẻ" },
      { name: "3×4 cm", sub: "Phổ biến" },
      { name: "4 x 4 cm", sub: "Đặc thù" },
      { name: "4×6 cm", sub: "Phổ biến" },
      { name: "5×5 cm", sub: "Passport/Visa" },
      { name: "35×45 mm", sub: "Visa Châu Âu" },
      { name: "50×50 mm", sub: "Visa Mỹ" },
      { name: "51×51 mm", sub: "Visa Quốc tế" },
      { name: "Passport Size", sub: "Hộ chiếu" },
      { name: "Visa Size", sub: "Thị thực" },
      { name: "Custom Size", sub: "Tùy chỉnh" }
    ]
  }
];

const SEARCH_PLACEHOLDERS = [
  "Tìm kiếm loại ảnh thẻ, giấy tờ...",
  "Bạn cần làm ảnh Hộ chiếu?",
  "Kích thước ảnh Visa Mỹ?",
  "Quy định chụp ảnh thẻ CCCD?"
];

export function DocumentTypeGrid() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftScroll, setShowLeftScroll] = useState(false);
  const [showRightScroll, setShowRightScroll] = useState(true);

  // Typing effect state
  const [placeholderText, setPlaceholderText] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = SEARCH_PLACEHOLDERS[placeholderIndex];
    
    if (isDeleting) {
      if (placeholderText.length === 0) {
        setIsDeleting(false);
        setPlaceholderIndex((prev) => (prev + 1) % SEARCH_PLACEHOLDERS.length);
        timer = setTimeout(() => {}, 400); // small pause before typing next
      } else {
        timer = setTimeout(() => {
          setPlaceholderText(fullText.substring(0, placeholderText.length - 1));
        }, 30); // deleting speed
      }
    } else {
      if (placeholderText.length === fullText.length) {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000); // pause at the end
      } else {
        timer = setTimeout(() => {
          setPlaceholderText(fullText.substring(0, placeholderText.length + 1));
        }, 60); // typing speed
      }
    }
    
    return () => clearTimeout(timer);
  }, [placeholderText, isDeleting, placeholderIndex]);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftScroll(scrollLeft > 10);
      setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -250, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 250, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-transparent overflow-hidden pt-0 pb-10 lg:pb-16">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-50/40 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
      
      <div className="max-w-[960px] mx-auto px-5 lg:px-8">
        
        {/* 1. Hero Search Banner */}
        <div className="relative mb-2 lg:mb-2 pt-0 pb-2 flex flex-col lg:flex-row items-center gap-10 lg:gap-8">
          
          {/* Gentle background glow */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[600px] bg-blue-50/50 blur-[120px] rounded-full pointer-events-none -z-10"></div>

          {/* Left Content */}
          <div className="flex-1 relative z-10 w-full lg:pr-2 xl:pr-6">
            <h1 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-2 whitespace-normal sm:whitespace-nowrap">
              Bạn cần ảnh thẻ cho giấy tờ nào?
            </h1>
            
            <p className="text-[#64748b] text-[13.5px] md:text-[14px] font-normal mb-8 xl:mb-10 w-full text-center">
              Tìm kiếm hơn 120+ loại ảnh thẻ theo đúng quy định
            </p>
            
            {/* Animated Search Bar */}
            <div className="relative w-full max-w-[640px] mx-auto lg:mx-0 mb-8 group">
              {/* Animated Glow Behind */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 rounded-[22px] opacity-20 blur-md group-hover:opacity-40 transition-opacity duration-500 animate-pulse pointer-events-none"></div>
              
              <div className="relative bg-white rounded-[18px] p-1.5 md:p-2 pl-4 md:pl-5 flex items-center shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-slate-100 transition-all focus-within:shadow-[0_0_25px_rgba(59,130,246,0.15)]">
                <Search className="w-5 h-5 text-slate-400 shrink-0 group-focus-within:text-blue-500 transition-colors" strokeWidth={1.5} />
                
                <input 
                  type="text" 
                  placeholder={placeholderText} 
                  className="flex-1 bg-transparent border-none h-[40px] text-[14px] lg:text-[15px] text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-0 px-2 md:px-3 min-w-[100px]"
                />
                
                <div className="w-[1px] h-5 bg-slate-200 mx-1 md:mx-2 hidden sm:block shrink-0"></div>
                
                <button className="relative overflow-hidden bg-slate-900 text-white px-4 h-[40px] rounded-[10px] font-medium text-[13px] tracking-wide hover:bg-black transition-colors shrink-0 whitespace-nowrap ml-1 flex items-center justify-center gap-1.5 shadow-sm">
                  <Search className="w-4 h-4 relative z-10" strokeWidth={2.5} /> 
                  <span className="relative z-10">TÌM KIẾM</span>
                </button>
              </div>
            </div>

            {/* Popular Tags removed per request */}
          </div>
          
          {/* Right Side Graphics */}
          <div className="w-full lg:w-[380px] xl:w-[460px] shrink-0 relative h-[310px] lg:h-[260px] xl:h-[330px] flex items-center justify-center z-10 mt-6 lg:mt-0">
            {/* Center glow behind cards */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] bg-blue-300/15 blur-[60px] rounded-full pointer-events-none -z-10"></div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full">
              {/* Back Left Card (Passport) */}
              <div className="absolute left-[0%] lg:left-[2%] top-[15%] lg:top-[15%] w-[160px] lg:w-[130px] xl:w-[170px] h-[210px] lg:h-[170px] xl:h-[230px] bg-white p-2.5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] -rotate-[8deg] hover:rotate-0 hover:z-30 transition-all duration-500 border border-slate-100 z-10">
                <div className="w-full h-full bg-slate-100 rounded-xl overflow-hidden relative border border-slate-200">
                  <img src="/doc-passport.png" alt="Passport" className="w-full h-full object-cover" />
                </div>
              </div>
              
              {/* Back Right Card */}
              <div className="absolute right-[-5%] lg:right-[-2%] top-[15%] lg:top-[15%] w-[140px] lg:w-[120px] xl:w-[150px] h-[190px] lg:h-[155px] xl:h-[210px] bg-white p-2.5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] rotate-[8deg] hover:rotate-0 hover:z-30 transition-all duration-500 border border-slate-100 z-10">
                <div className="w-full h-full bg-slate-100 rounded-xl overflow-hidden relative flex items-center justify-center border border-slate-200">
                  <img src="/42.png" alt="Right Card" className="w-full h-full object-cover" />
                </div>
              </div>
              
              {/* Center Card (Portrait) */}
              <div className="absolute left-1/2 top-[0%] lg:top-[0%] -translate-x-1/2 w-[200px] lg:w-[160px] xl:w-[210px] h-[265px] lg:h-[215px] xl:h-[280px] bg-white p-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-20 hover:scale-105 transition-all duration-500 border border-slate-100">
                <div className="w-full h-full bg-slate-100 rounded-xl overflow-hidden relative">
                  <img src="/cv_photo.png" alt="Portrait" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Filter Pills */}
        <div className="relative mb-10 group">
          {/* Left Scroll Button */}
          {showLeftScroll && (
            <div className="absolute left-0 top-0 bottom-2 w-24 flex items-center justify-start bg-gradient-to-r from-[#f5f7f9] via-[#f5f7f9]/90 to-transparent pointer-events-none z-10">
              <button 
                onClick={scrollLeft}
                className="pointer-events-auto w-[40px] h-[40px] shrink-0 bg-white border border-slate-200/80 rounded-full flex items-center justify-center text-slate-500 shadow-md hover:bg-slate-50 hover:text-slate-800 transition-colors -ml-1"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          )}

          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide items-center relative z-0"
          >
            <button 
              onClick={() => setActiveFilter('all')}
              className={`whitespace-nowrap px-5 py-2.5 flex items-center gap-2 text-[14px] font-semibold rounded-full border shadow-sm transition-colors ${
                activeFilter === 'all' 
                  ? 'bg-[#2563eb] text-white border-[#2563eb]' 
                  : 'bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50'
              }`}
            >
              <LayoutGrid className={`w-[18px] h-[18px] ${activeFilter === 'all' ? 'text-white' : 'text-[#2563eb]'}`} />
              Tất cả
            </button>
            {categories.map(cat => {
              const Icon = cat.tabIcon;
              return (
                <button 
                  key={cat.id} 
                  onClick={() => setActiveFilter(cat.id)}
                  className={`whitespace-nowrap px-5 py-2.5 flex items-center gap-2 text-[14px] font-semibold rounded-full border shadow-sm transition-colors ${
                    activeFilter === cat.id 
                      ? 'bg-[#2563eb] text-white border-[#2563eb]' 
                      : 'bg-white text-slate-600 border-slate-200/80 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-[18px] h-[18px] ${activeFilter === cat.id ? 'text-white' : 'text-slate-400'}`} />
                  {cat.label}
                </button>
              )
            })}
          </div>
          
          {/* Right Scroll Button */}
          {showRightScroll && (
            <div className="absolute right-0 top-0 bottom-2 w-24 flex items-center justify-end bg-gradient-to-l from-[#f5f7f9] via-[#f5f7f9]/90 to-transparent pointer-events-none z-10">
              <button 
                onClick={scrollRight}
                className="pointer-events-auto w-[40px] h-[40px] shrink-0 bg-white border border-slate-200/80 rounded-full flex items-center justify-center text-slate-500 shadow-md hover:bg-slate-50 hover:text-slate-800 transition-colors -mr-1"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* 3. Content Area */}
        <AnimatePresence mode="wait">
          {activeFilter === 'all' ? (
            <motion.div 
              key="all"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mb-12"
            >
              <div className="flex items-center justify-between mb-6 px-1">
                <div className="flex items-center gap-2">
                  <Flame className="w-[24px] h-[24px] text-[#ff5a1f] fill-[#ff5a1f]" />
                  <h2 className="text-[20px] md:text-[22px] font-bold text-slate-900 tracking-tight">Phổ biến nhất</h2>
                </div>
                <button className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-slate-200/80 bg-white text-[#2563eb] text-[13px] font-semibold hover:bg-slate-50 transition-colors shadow-sm">
                  Xem tất cả <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-5">
                {popularItems.map((item, index) => (
                  <div 
                    key={index}
                    className="group bg-white rounded-2xl border border-slate-200/60 hover:border-[#2563eb]/50 hover:shadow-[0_12px_40px_-12px_rgba(37,99,235,0.15)] transition-all duration-300 cursor-pointer overflow-hidden flex flex-col relative"
                  >
                    {/* Badge */}
                    {item.badge && (
                      <div className="absolute top-3 left-3 z-20">
                        <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider shadow-sm ${
                          item.badge === 'Mới' ? 'bg-emerald-500 text-white' :
                          item.badge === 'Hot' ? 'bg-red-500 text-white' :
                          'bg-blue-500 text-white'
                        }`}>
                          {item.badge}
                        </span>
                      </div>
                    )}

                    {/* Image Container (Template Preview) */}
                    <div className="aspect-[4/3] w-full bg-gradient-to-br from-slate-50 to-slate-100/80 relative flex items-center justify-center p-4 lg:p-6 border-b border-slate-100/50 overflow-hidden">
                      <div className="absolute inset-0 bg-[#2563eb]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>

                      {item.image ? (
                        <div className="relative w-full h-full flex items-center justify-center">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="max-w-[70%] max-h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)] group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 relative z-10" 
                          />
                        </div>
                      ) : (
                        <div className="w-[50%] aspect-[3/4] bg-white rounded-lg shadow-md border border-slate-200/80 flex flex-col items-center justify-center text-slate-300 group-hover:scale-110 group-hover:border-blue-200 group-hover:-translate-y-1 transition-all duration-500 relative z-10">
                          <FileBadge2 className="w-8 h-8 mb-3 opacity-40 group-hover:text-blue-500 group-hover:opacity-100 transition-colors" />
                          <div className="w-1/2 h-1 bg-slate-100 rounded-full mb-1.5 group-hover:bg-blue-50 transition-colors"></div>
                          <div className="w-1/3 h-1 bg-slate-100 rounded-full group-hover:bg-blue-50 transition-colors"></div>
                        </div>
                      )}
                    </div>
                    
                    {/* Content Area */}
                    <div className="p-4 flex flex-col flex-1 bg-white relative">
                      <h3 className="font-bold text-slate-800 text-[14px] lg:text-[15px] group-hover:text-[#2563eb] transition-colors line-clamp-1 mb-2">
                        {item.name}
                      </h3>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <div className="inline-flex items-center gap-1.5 bg-slate-100/80 px-2.5 py-1 rounded-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-blue-500 transition-colors"></span>
                          <p className="text-[12px] font-semibold text-slate-600">
                            {item.sub}
                          </p>
                        </div>
                        
                        <div className="w-7 h-7 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-[#2563eb] group-hover:border-[#2563eb] group-hover:text-white transition-all shadow-sm">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key={activeFilter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mb-12"
            >
              {(() => {
                const activeCat = categories.find(c => c.id === activeFilter);
                if (!activeCat) return null;
                const TabIcon = activeCat.tabIcon;
                
                return (
                  <>
                    <div className="flex items-center gap-2.5 mb-5 px-1">
                      <TabIcon className="w-[22px] h-[22px] text-[#0072d6]" />
                      <h2 className="text-[18px] md:text-[20px] font-bold text-slate-900 tracking-tight">{activeCat.label}</h2>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-5">
                      {activeCat.items.map((item, idx) => {
                        return (
                          <div key={idx} className="group bg-white rounded-2xl border border-slate-200/60 hover:border-[#2563eb]/50 hover:shadow-[0_12px_40px_-12px_rgba(37,99,235,0.15)] transition-all duration-300 cursor-pointer overflow-hidden flex flex-col relative">
                            {/* Image Container (Template Preview) */}
                            <div className="aspect-[4/3] w-full bg-gradient-to-br from-slate-50 to-slate-100/80 relative flex items-center justify-center p-4 lg:p-6 border-b border-slate-100/50 overflow-hidden">
                              <div className="absolute inset-0 bg-[#2563eb]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>

                              {/* Placeholder generic template card */}
                              <div className="w-[50%] aspect-[3/4] bg-white rounded-lg shadow-md border border-slate-200/80 flex flex-col items-center justify-center text-slate-300 group-hover:scale-110 group-hover:border-blue-200 group-hover:-translate-y-1 transition-all duration-500 relative z-10">
                                <TabIcon className="w-8 h-8 mb-3 opacity-40 group-hover:text-blue-500 group-hover:opacity-100 transition-colors" />
                                <div className="w-1/2 h-1 bg-slate-100 rounded-full mb-1.5 group-hover:bg-blue-50 transition-colors"></div>
                                <div className="w-1/3 h-1 bg-slate-100 rounded-full group-hover:bg-blue-50 transition-colors"></div>
                              </div>
                            </div>
                            
                            {/* Content Area */}
                            <div className="p-4 flex flex-col flex-1 bg-white relative">
                              <h3 className="font-bold text-slate-800 text-[14px] lg:text-[15px] group-hover:text-[#2563eb] transition-colors line-clamp-1 mb-2">
                                {item.name}
                              </h3>
                              <div className="flex items-center justify-between mt-auto">
                                <div className="inline-flex items-center gap-1.5 bg-slate-100/80 px-2.5 py-1 rounded-md">
                                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 group-hover:bg-blue-500 transition-colors"></span>
                                  <p className="text-[12px] font-semibold text-slate-600">
                                    {item.sub}
                                  </p>
                                </div>
                                <div className="w-7 h-7 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-[#2563eb] group-hover:border-[#2563eb] group-hover:text-white transition-all shadow-sm">
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
