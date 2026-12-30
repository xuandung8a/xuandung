import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FileBadge2, Globe2, CreditCard, Briefcase, 
  CarFront, Landmark, Search, GraduationCap,
  Package, Book, HeartPulse, ChevronRight, ChevronLeft, Flame, Paperclip, ArrowRight, CheckCircle2, LayoutGrid, ShieldCheck, Zap, Heart,
  FileText, Folder, FolderOpen, IdCard, Image as ImageIcon
} from 'lucide-react';

const popularItems = [
  { image: "/doc-passport.png", icon: FileBadge2, name: "Ảnh Hộ chiếu", sub: "35×45 mm", badge: "Hot", badgeType: "red" },
  { image: "/3x4.png", icon: Search, name: "Ảnh 3×4", sub: "3×4 cm" },
  { image: "/59.png", icon: Search, name: "Ảnh 4×6", sub: "4×6 cm" },
  { image: "/70.png", icon: Briefcase, name: "Ảnh xin việc", sub: "3×4 cm" },
  { image: "/68.png", icon: GraduationCap, name: "Ảnh thi THPT", sub: "4×6 cm", badge: "Phổ biến", badgeType: "blue" },
  { image: "/doc-visa.jpg", icon: Globe2, name: "Ảnh Visa", sub: "35×45 mm", badge: "Hot", badgeType: "red" },
  { image: "/71.png", icon: CarFront, name: "Giấy phép lái xe", sub: "2×3 cm" },
  { image: "/doc-student.png", icon: GraduationCap, name: "Thẻ sinh viên", sub: "2×3 cm", badge: "Mới", badgeType: "green" }
];

const categories = [
  {
    id: 'sizes',
    label: 'Kích thước ảnh',
    tabIcon: ImageIcon,
    iconColor: 'text-fuchsia-500',
    items: [
      { name: "2×3 cm", sub: "Kích thước thẻ", image: "/55.png" },
      { name: "3×4 cm", sub: "Phổ biến", image: "/3x4.png" },
      { name: "4 x 4 cm", sub: "Đặc thù", image: "/56.png" },
      { name: "4×6 cm", sub: "Phổ biến", image: "/id_4x6_photo.png" },
      { name: "5×5 cm", sub: "Passport/Visa", image: "/57.png" },
      { name: "35×45 mm", sub: "Visa Châu Âu", image: "/58.png" },
      { name: "50×50 mm", sub: "Visa Mỹ", image: "/59.png" },
      { name: "51×51 mm", sub: "Visa Quốc tế", image: "/60.png" },
      { name: "Passport Size", sub: "Hộ chiếu", image: "/doc-passport.png" },
      { name: "Visa Size", sub: "Thị thực", image: "/doc-visa.jpg" },
      { name: "Custom Size", sub: "Tùy chỉnh", image: "/61.png" }
    ]
  },
  {
    id: 'admin',
    label: 'Giấy tờ hành chính',
    tabIcon: FileBadge2,
    iconColor: 'text-orange-500',
    items: [
      { name: "Ảnh hộ chiếu", sub: "35×45 mm", image: "/doc-passport.png" },
      { name: "Ảnh Visa", sub: "35×45 mm", image: "/doc-visa.jpg" },
      { name: "CCCD", sub: "2×3 cm", image: "/47.png" },
      { name: "Thẻ tạm trú", sub: "2×3 cm", image: "/49.png" },
      { name: "Work Permit", sub: "3×4 cm", image: "/workpermit.jfif" }
    ]
  },
  {
    id: 'cards',
    label: 'Thẻ & giấy phép',
    tabIcon: IdCard,
    iconColor: 'text-purple-500',
    items: [
      { name: "Thẻ nhân viên", sub: "2×3 cm", image: "/72.png" },
      { name: "Giấy phép lái xe", sub: "2×3 cm", image: "/71.png" },
      { name: "Thẻ học sinh", sub: "2×3 cm", image: "/52.png" },
      { name: "Thẻ sinh viên", sub: "2×3 cm", image: "/53.png" }
    ]
  },
  {
    id: 'education',
    label: 'Hồ sơ học tập',
    tabIcon: GraduationCap,
    iconColor: 'text-emerald-500',
    items: [
      { name: "Ảnh đại học", sub: "3×4 cm", image: "/63.png" },
      { name: "Ảnh lớp 1", sub: "3×4 cm", image: "/62.png" },
      { name: "Ảnh THCS", sub: "3×4 cm", image: "/64.png" },
      { name: "Ảnh THPT", sub: "3×4 cm", image: "/65.png" },
      { name: "Ảnh du học", sub: "35×45 mm", image: "/66.png" },
      { name: "Ảnh ngoại ngữ", sub: "3×4 cm", image: "/67.png" },
      { name: "Ảnh thi THPT", sub: "4×6 cm", image: "/68.png" },
      { name: "Ảnh thi chứng chỉ", sub: "3×4 cm", image: "/69.png" }
    ]
  },
  {
    id: 'career',
    label: 'Hồ sơ xin việc',
    tabIcon: Briefcase,
    iconColor: 'text-blue-500',
    items: [
      { name: "CV", sub: "3×4 cm", image: "/73.png" },
      { name: "Ảnh xin việc", sub: "3×4 cm", image: "/70.png" },
      { name: "Ảnh lao động", sub: "3×4 cm", image: "/74.png" },
      { name: "Ảnh công chức", sub: "3×4 cm", image: "/75.png" },
      { name: "Ảnh XKLĐ", sub: "3×4 cm", image: "/76.png" },
      { name: "Ảnh định cư", sub: "35×45 mm", image: "/77.png" },
      { name: "Sơ yếu lý lịch", sub: "2×3 cm", image: "/78.png" }
    ]
  }
];

const allItemsList = (() => {
  const map = new Map();
  popularItems.forEach(item => map.set(item.name, item));
  categories.forEach(cat => {
    cat.items.forEach(item => {
      if (!map.has(item.name)) {
        map.set(item.name, { ...item, icon: cat.tabIcon });
      }
    });
  });
  return Array.from(map.values());
})();

const SEARCH_PLACEHOLDERS = [
  "Tìm kiếm loại ảnh thẻ, giấy tờ...",
  "Bạn cần làm ảnh Hộ chiếu?",
  "Kích thước ảnh Visa Mỹ?",
  "Quy định chụp ảnh thẻ CCCD?"
];

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 350, damping: 25 } }
};

export function DocumentTypeGrid() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState("");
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
    <section className="relative w-full bg-transparent overflow-hidden pt-0 pb-4 lg:pb-8">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-50/40 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4 pointer-events-none"></div>
      
      <div className="max-w-[960px] mx-auto px-5 lg:px-8">
        
        {/* 1. Hero Search Banner */}
        <div className="relative mb-10 lg:mb-12 pt-0 pb-2 flex flex-col lg:flex-row items-center gap-10 max-md:gap-2 lg:gap-12 xl:gap-20">
          
          {/* Gentle background glow */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[600px] bg-blue-50/50 blur-[120px] rounded-full pointer-events-none -z-10"></div>

          {/* Left Content */}
          <div className="flex-1 relative z-10 w-full lg:pr-6 xl:pr-12 max-md:pt-6">
            <h1 className="text-[#111827] text-[28px] md:text-[32px] font-medium leading-[1.25] mb-2 whitespace-normal sm:whitespace-nowrap max-md:mb-8 max-md:text-center max-md:text-[26px] max-md:leading-[1.25] max-md:[text-wrap:balance]">
              Bạn cần ảnh thẻ cho<br className="md:hidden" /> giấy tờ nào?
            </h1>
            
            <p className="text-slate-600 text-[13.5px] md:text-[14px] font-normal mb-8 xl:mb-10 w-full text-center max-md:hidden max-md:mx-auto max-md:mb-6 max-md:max-w-[300px] max-md:text-[16px] max-md:leading-[1.6] max-md:text-[#4b5563] max-md:[text-wrap:balance]">
              Tìm kiếm hơn 120+ loại ảnh thẻ theo đúng quy định
            </p>
            
            {/* Animated Search Bar */}
            <div className="relative w-full max-w-[640px] mx-auto lg:mx-0 mb-8 max-md:mb-0 group">
              {/* Animated Glow Behind */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 rounded-[22px] opacity-20 blur-md group-hover:opacity-40 transition-opacity duration-500 animate-pulse pointer-events-none max-md:hidden"></div>
              
              <div className="relative bg-white rounded-[16px] p-1.5 pl-4 md:pl-5 flex items-center shadow-[0_8px_24px_rgba(0,0,0,0.04)] border border-slate-100 max-md:rounded-[14px] max-md:border-slate-200 max-md:shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-all focus-within:shadow-[0_0_25px_rgba(59,130,246,0.15)]">
                <Search className="w-[18px] h-[18px] text-slate-600 shrink-0 group-focus-within:text-blue-500 transition-colors" strokeWidth={1.5} />
                
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={placeholderText} 
                  className="flex-1 bg-transparent border-none h-[36px] max-md:h-[40px] max-md:text-[15px] text-[13.5px] lg:text-[14px] text-slate-700 placeholder:text-slate-600 focus:outline-none focus:ring-0 px-2 md:px-3 min-w-[100px]"
                />
                
                <div className="w-[1px] h-4 bg-slate-200 mx-1 md:mx-2 hidden sm:block shrink-0"></div>
                
                <button className="relative overflow-hidden bg-[#4b5563] text-white w-[36px] h-[36px] max-md:h-[40px] max-md:w-[40px] max-md:rounded-[10px] rounded-lg hover:bg-[#374151] transition-colors shrink-0 ml-1 flex items-center justify-center shadow-sm">
                  <Search className="w-4 h-4 relative z-10" strokeWidth={2.5} /> 
                </button>
              </div>
            </div>

          </div>
          
          {/* Right Side Graphics */}
          <div className="w-full lg:w-[380px] xl:w-[460px] shrink-0 relative h-[310px] lg:h-[260px] xl:h-[330px] flex items-center justify-center z-10 mt-6 max-md:mt-2 lg:mt-0">
            {/* Abstract Background Elements (Matching Reference) */}
            <div className="absolute inset-0 -z-20">
              {/* Left Purple/Lilac Solid Blob */}
              <div className="absolute top-[5%] left-[-2%] w-[200px] h-[200px] bg-gradient-to-br from-[#e0e7ff] to-[#f3e8ff] rounded-full shadow-sm"></div>
              
              {/* Right Blue Solid Blob */}
              <div className="absolute bottom-[15%] right-[-10%] w-[200px] h-[200px] bg-gradient-to-tr from-[#bfdbfe] to-[#e0e7ff] rounded-full shadow-sm"></div>
            </div>
            
            {/* 3D Pedestal Stage */}
            <div className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-[110%] lg:w-[320px] xl:w-[420px] h-[60px] lg:h-[50px] xl:h-[75px] -z-10">
              {/* Bottom shadow/base */}
              <div className="absolute inset-0 top-3 lg:top-4 bg-[#cbd5e1]/40 rounded-[100%] shadow-[0_15px_30px_rgba(0,0,0,0.05)]"></div>
              {/* Middle ring */}
              <div className="absolute inset-0 top-1 lg:top-2 bg-gradient-to-r from-[#e2e8f0] via-[#ffffff] to-[#e2e8f0] rounded-[100%]"></div>
              {/* Top Surface */}
              <div className="absolute inset-0 bottom-3 lg:bottom-4 bg-[#f8fafc] rounded-[100%] border-2 border-white shadow-[inset_0_-5px_15px_rgba(226,232,240,0.6)]"></div>
              {/* Inner Surface */}
              <div className="absolute inset-4 lg:inset-6 bottom-6 lg:bottom-8 bg-[#ffffff] rounded-[100%] shadow-[inset_0_2px_10px_rgba(226,232,240,0.4)] border border-white"></div>
            </div>

            <div className="relative w-full h-full max-w-[400px] mx-auto translate-y-2 lg:translate-y-4 xl:scale-95 origin-bottom">
              {/* Back Left Card (Passport) */}
              <div className="absolute left-[0%] lg:left-[2%] top-[15%] lg:top-[15%] w-[160px] lg:w-[130px] xl:w-[170px] h-[210px] lg:h-[170px] xl:h-[230px] bg-white p-2.5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] -rotate-[8deg] hover:rotate-0 hover:z-30 transition-all duration-500 border border-slate-100 z-10">
                <div className="w-full h-full bg-slate-100 rounded-xl overflow-hidden relative border border-slate-200">
                  <img src="/doc-passport.png" alt="Passport" className="w-full h-full object-cover" />
                </div>
              </div>
              
              {/* Back Right Card */}
              <div className="absolute right-[2%] lg:right-[4%] xl:right-[2%] top-[15%] lg:top-[15%] w-[160px] lg:w-[130px] xl:w-[170px] h-[210px] lg:h-[170px] xl:h-[230px] bg-white p-2.5 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.08)] rotate-[8deg] hover:rotate-0 hover:z-30 transition-all duration-500 border border-slate-100 z-10">
                <div className="w-full h-full bg-slate-100 rounded-xl overflow-hidden relative flex items-center justify-center border border-slate-200">
                  <img src="/42.png" alt="Right Card" className="w-full h-full object-cover" />
                </div>
              </div>
              
              {/* Center Card (Portrait) */}
              <div className="absolute left-1/2 top-[0%] lg:top-[0%] -translate-x-1/2 w-[180px] lg:w-[150px] xl:w-[190px] h-[240px] lg:h-[200px] xl:h-[255px] bg-white p-2.5 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-20 hover:scale-105 transition-all duration-500 border border-slate-100">
                <div className="w-full h-full bg-slate-100 rounded-xl overflow-hidden relative">
                  <img src="/cv_photo.png" alt="Portrait" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Filter Tabs */}
        <div className="relative mb-10 group border-b border-slate-200">

          <div 
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex justify-between max-md:justify-start max-md:gap-7 w-full overflow-x-auto pb-0 scrollbar-hide items-center relative z-0 -mb-[1px]"
          >
            <button 
              onClick={(e) => { setActiveFilter('all'); setSearchQuery(''); { const b = e.currentTarget; const c = b.parentElement as HTMLElement; c.scrollTo({ left: c.scrollLeft + b.getBoundingClientRect().left - c.getBoundingClientRect().left - (c.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); } }}
              className={`whitespace-nowrap shrink-0 py-3.5 text-base max-md:text-[15px] tracking-tight transition-colors duration-300 border-b-2 ${
                activeFilter === 'all' && !searchQuery
                  ? 'text-slate-900 font-semibold border-[#ffb800]' 
                  : 'text-slate-600 font-medium border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              Phổ biến
            </button>
            {categories.map(cat => {
              const isActive = activeFilter === cat.id && !searchQuery;
              return (
                <button 
                  key={cat.id} 
                  onClick={(e) => { setActiveFilter(cat.id); setSearchQuery(''); { const b = e.currentTarget; const c = b.parentElement as HTMLElement; c.scrollTo({ left: c.scrollLeft + b.getBoundingClientRect().left - c.getBoundingClientRect().left - (c.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); } }}
                  className={`whitespace-nowrap shrink-0 py-3.5 text-base max-md:text-[15px] tracking-tight transition-colors duration-300 border-b-2 ${
                    isActive 
                      ? 'text-slate-900 font-semibold border-[#ffb800]' 
                      : 'text-slate-600 font-medium border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* 3. Content Area */}
        <AnimatePresence mode="wait">
          {(() => {
            let itemsToDisplay: any[] = [];
            let fallbackIcon = FileBadge2;
            let isSearch = false;

            if (searchQuery.trim() !== '') {
              isSearch = true;
              const normalizedQuery = searchQuery.toLowerCase().trim().replace(/×/g, 'x').replace(/\s+/g, '');
              itemsToDisplay = allItemsList.filter(item => {
                const nameStr = item.name.toLowerCase().replace(/×/g, 'x').replace(/\s+/g, '');
                const subStr = item.sub ? item.sub.toLowerCase().replace(/×/g, 'x').replace(/\s+/g, '') : '';
                return nameStr.includes(normalizedQuery) || subStr.includes(normalizedQuery);
              });
            } else if (activeFilter === 'all') {
              itemsToDisplay = popularItems;
            } else {
              const activeCat = categories.find(c => c.id === activeFilter);
              if (activeCat) {
                itemsToDisplay = activeCat.items;
                fallbackIcon = activeCat.tabIcon;
              }
            }

            return (
              <motion.div 
                key={isSearch ? 'search' : activeFilter}
                variants={listVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="mb-4"
              >
                {isSearch && itemsToDisplay.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-slate-600">Không tìm thấy kết quả phù hợp cho "{searchQuery}"</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-2.5 sm:gap-4 lg:gap-5">
                    {itemsToDisplay.map((item, idx) => {
                      const Icon = (item as any).icon || fallbackIcon;
                      return (
                        <motion.div 
                          variants={cardVariants}
                          key={idx} 
                          onClick={() => navigate('/upload')}
                          className="relative overflow-hidden group bg-white border border-slate-100 rounded-[24px] hover:border-blue-200 hover:shadow-[0_20px_40px_-10px_rgba(37,99,235,0.12)] hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col items-center p-2 sm:p-4 md:p-5 max-md:rounded-[16px]"
                        >
                          {/* Shine Effect */}
                          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-60 group-hover:translate-x-full transition-all duration-1000 z-10 pointer-events-none"></div>

                          <div className="w-full h-[84px] sm:h-[130px] md:h-[150px] flex items-center justify-center mb-2 sm:mb-3 md:mb-4">
                            {item.image ? (
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="max-w-[90%] max-h-[90%] object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.08)] group-hover:scale-110 group-hover:-rotate-2 group-hover:drop-shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-all duration-500" 
                              />
                            ) : (
                              <div className="w-[60%] aspect-[3/4] bg-white rounded-lg shadow-sm border border-slate-200/80 flex flex-col items-center justify-center text-slate-300 group-hover:scale-110 group-hover:-rotate-2 group-hover:shadow-md transition-all duration-500">
                                <Icon className="w-8 h-8 mb-3 opacity-40 group-hover:text-blue-500 group-hover:opacity-100 transition-colors" />
                                <div className="w-1/2 h-1 bg-slate-100 rounded-full mb-1.5"></div>
                                <div className="w-1/3 h-1 bg-slate-100 rounded-full"></div>
                              </div>
                            )}
                          </div>
                          
                          <div className="relative z-10 w-full text-center mt-auto px-0.5 sm:px-2">
                            <h3 className="font-semibold text-slate-900 text-[12.5px] sm:text-[15px] lg:text-[16px] leading-tight group-hover:text-[#2563eb] transition-colors line-clamp-2">
                              {item.name}
                            </h3>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            );
          })()}
        </AnimatePresence>

      </div>
    </section>
  );
}
