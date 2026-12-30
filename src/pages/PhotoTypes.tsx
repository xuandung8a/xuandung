import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Flame, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const tabs = ["Phổ biến", "Kích thước ảnh", "Giấy tờ hành chính", "Thẻ & giấy phép", "Hồ sơ học tập", "Hồ sơ xin việc"];

const photoCards = [
  { name: "Ảnh Hộ chiếu", img: "/doc-passport.png", hot: true },
  { name: "Ảnh 3x4", img: "/3x4.png", hot: true },
  { name: "Ảnh 4x6", img: "/id_4x6_photo.png", hot: true },
  { name: "Ảnh xin việc", img: "/cv_photo.png", hot: true },
  { name: "Ảnh thi THPT", img: "/doc-cccd.png" },
  { name: "Ảnh Visa", img: "/doc-visa.jpg" },
  { name: "Giấy phép lái xe", img: "/doc-driver.png" },
  { name: "Thẻ sinh viên", img: "/doc-student.png" },
];

const sizeCards = [
  { name: "2x3 cm", img: "/3x4.png" },
  { name: "3x4 cm", img: "/3x4.png", hot: true },
  { name: "4x4 cm", img: "/3x4.png" },
  { name: "4x6 cm", img: "/id_4x6_photo.png", hot: true },
  { name: "5x5 cm", img: "/3x4.png" },
  { name: "35x45 mm", img: "/3x4.png" },
  { name: "50x50 mm", img: "/id_4x6_photo.png" },
  { name: "51x51 mm", img: "/id_4x6_photo.png" },
  { name: "Custom Size", img: "/cv_photo.png" },
];

const adminCards = [
  { name: "Ảnh hộ chiếu", img: "/doc-passport.png", hot: true },
  { name: "Ảnh Visa", img: "/doc-visa.jpg" },
  { name: "CCCD", img: "/doc-cccd.png", hot: true },
  { name: "Thẻ tạm trú", img: "/id_2x3_photo.png" },
  { name: "Work Permit", img: "/new-person.png" },
];

const licenseCards = [
  { name: "Thẻ nhân viên", img: "/cv_photo.png" },
  { name: "Giấy phép lái xe", img: "/doc-driver.png", hot: true },
  { name: "Thẻ học sinh", img: "/doc-student.png" },
  { name: "Thẻ sinh viên", img: "/doc-student.png", hot: true },
];

const educationCards = [
  { name: "Ảnh đại học", img: "/cv_photo.png" },
  { name: "Ảnh lớp 1", img: "/id_4x6_photo.png" },
  { name: "Ảnh THCS", img: "/id_4x6_photo.png" },
  { name: "Ảnh THPT", img: "/3x4.png", hot: true },
  { name: "Ảnh du học", img: "/id_4x6_photo.png" },
  { name: "Ảnh ngoại ngữ", img: "/cv_photo.png" },
  { name: "Ảnh thi THPT", img: "/doc-cccd.png", hot: true },
  { name: "Ảnh thi chứng chỉ", img: "/doc-student.png" },
];

const jobCards = [
  { name: "CV", img: "/3x4.png", hot: true },
  { name: "Ảnh xin việc", img: "/cv_photo.png", hot: true },
  { name: "Ảnh lao động", img: "/3x4.png" },
  { name: "Ảnh công chức", img: "/3x4.png" },
  { name: "Ảnh XKLĐ", img: "/3x4.png" },
  { name: "Ảnh định cư", img: "/cv_photo.png" },
  { name: "Sơ yếu lý lịch", img: "/3x4.png" },
];

const allCards = [...photoCards, ...sizeCards, ...adminCards, ...licenseCards, ...educationCards, ...jobCards];
const uniqueCardsMap = new Map();
allCards.forEach(card => uniqueCardsMap.set(card.name.toLowerCase(), card));
const allUniqueCards = Array.from(uniqueCardsMap.values());

export function PhotoTypes() {
  const [activeTab, setActiveTab] = useState("Phổ biến"); // Default to Phổ biến
  const [searchQuery, setSearchQuery] = useState("");

  let displayCards = photoCards;

  if (searchQuery.trim() !== "") {
    displayCards = allUniqueCards.filter(card => card.name.toLowerCase().includes(searchQuery.toLowerCase()));
  } else {
    if (activeTab === "Kích thước ảnh") displayCards = sizeCards;
    if (activeTab === "Giấy tờ hành chính") displayCards = adminCards;
    if (activeTab === "Thẻ & giấy phép") displayCards = licenseCards;
    if (activeTab === "Hồ sơ học tập") displayCards = educationCards;
    if (activeTab === "Hồ sơ xin việc") displayCards = jobCards;
  }

  return (
    <main className="flex-1 w-full flex flex-col bg-white min-h-screen pt-[120px] max-md:pt-[88px] max-md:overflow-x-clip pb-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center">

        {/* ================= HERO SECTION ================= */}
        <div className="w-full flex flex-col md:flex-row gap-12 items-center justify-between mb-16 max-md:mb-8 max-md:gap-2 relative">

          {/* Left Content */}
          <div className="flex-1 z-10 max-w-[500px] max-md:w-full max-md:pt-4">
            <h1 className="text-[32px] md:text-[40px] leading-[1.2] font-bold text-slate-900 mb-4 max-md:mb-6 max-md:text-center max-md:text-[26px] max-md:font-medium max-md:leading-[1.25] max-md:[text-wrap:balance]">
              Bạn cần ảnh thẻ cho<br className="md:hidden" /> giấy tờ nào?
            </h1>
            <p className="text-slate-500 text-[15px] mb-8 max-md:hidden">
              Tìm kiếm hơn 120+ loại ảnh thẻ theo đúng quy định
            </p>

            {/* Search bar */}
            <div className="relative w-full shadow-[0_0_40px_rgba(6,182,212,0.15)] rounded-full bg-white flex items-center max-md:rounded-[14px] max-md:border max-md:border-slate-200 max-md:shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
              <div className="pl-5 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 w-full pl-3 pr-4 py-4 max-md:py-3 border-0 rounded-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none text-[15px]"
                placeholder="Tìm kiếm loại ảnh thẻ, giấy tờ..."
              />
              <div className="flex items-center pr-1.5 h-[40px]">
                <div className="w-[1px] h-6 bg-slate-200 mr-2"></div>
                <button className="h-[40px] w-[40px] rounded-full max-md:rounded-[10px] bg-[#475569] flex items-center justify-center text-white hover:bg-slate-800 transition-colors shrink-0">
                   <Search className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Decorative Illustration */}
          <div className="relative w-[450px] h-[350px] hidden md:flex max-md:flex max-md:w-full max-md:h-[300px] items-center justify-center z-10 mt-6 max-md:mt-2 md:mt-0">
             {/* Modern Colorful Background Blobs */}
             <motion.div
               animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4], rotate: [0, 90, 0] }}
               transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-[5%] right-[15%] w-[250px] h-[250px] bg-gradient-to-tr from-[#3B82F6] to-[#8B5CF6] rounded-full blur-[60px] mix-blend-multiply"
             />
             <motion.div
               animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], rotate: [0, -90, 0] }}
               transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
               className="absolute bottom-[5%] left-[5%] w-[220px] h-[220px] bg-gradient-to-tr from-[#06B6D4] to-[#10B981] rounded-full blur-[60px] mix-blend-multiply"
             />
             <motion.div
               animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
               transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
               className="absolute top-[30%] left-[25%] w-[180px] h-[180px] bg-gradient-to-tr from-[#F43F5E] to-[#D946EF] rounded-full blur-[60px] mix-blend-multiply"
             />

             {/* Base platform */}
             <div className="absolute bottom-[5%] w-[380px] h-[35px] bg-gradient-to-r from-transparent via-slate-300/40 to-transparent rounded-[100%] blur-[4px]"></div>

             {/* Floating Elements (Sparkles) */}
             <motion.div
               animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="absolute top-[15%] left-[20%] text-yellow-400"
             >
               <Sparkles className="w-5 h-5" />
             </motion.div>
             <motion.div
               animate={{ y: [0, -15, 0], opacity: [0.4, 0.8, 0.4] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-[20%] right-[10%] text-blue-400"
             >
               <Sparkles className="w-6 h-6" />
             </motion.div>

             {/* Mock stacked cards */}
             <div className="relative h-full w-full flex justify-center items-center">
                {/* Passport */}
                <motion.img
                  initial={{ y: 20, opacity: 0, rotate: -25 }}
                  animate={{ y: 0, opacity: 1, rotate: -15 }}
                  transition={{ duration: 0.8, delay: 0.1, type: 'spring' }}
                  src="/doc-passport.png"
                  alt="Passport"
                  className="absolute left-[5%] top-[15%] w-[160px] rounded-[16px] shadow-[0_20px_40px_rgba(15,23,42,0.2)] z-10 border-[5px] border-white object-cover transition-transform duration-500 hover:scale-110 hover:-rotate-6 hover:z-30 cursor-pointer"
                />

                {/* Man (Right) */}
                <motion.img
                  initial={{ y: 20, opacity: 0, rotate: 25 }}
                  animate={{ y: 0, opacity: 1, rotate: 15 }}
                  transition={{ duration: 0.8, delay: 0.2, type: 'spring' }}
                  src="/3x4.png"
                  alt="Man"
                  className="absolute right-[5%] bottom-[15%] w-[150px] rounded-[16px] shadow-[0_20px_40px_rgba(15,23,42,0.15)] z-10 border-[5px] border-white object-cover transition-transform duration-500 hover:scale-110 hover:rotate-6 hover:z-30 cursor-pointer"
                />

                {/* Woman (Center Top) */}
                <motion.img
                  initial={{ y: 30, opacity: 0, scale: 0.8 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, type: 'spring' }}
                  src="/cv_photo.png"
                  alt="Woman"
                  className="absolute left-[30%] top-[2%] w-[170px] rounded-[20px] shadow-[0_25px_50px_rgba(37,99,235,0.25)] z-20 border-[6px] border-white object-cover transition-transform duration-500 hover:scale-[1.12] hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(37,99,235,0.4)] cursor-pointer"
                />
             </div>
          </div>
        </div>

        {/* ================= CONTENT SECTION ================= */}
        <div className="w-full">

          {/* Tabs */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 border-b border-slate-200 mb-10 max-md:mb-6 pb-[1px] w-full max-md:flex-nowrap max-md:gap-x-7 max-md:overflow-x-auto max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden">
            {tabs.map((tab, idx) => {
              const isActive = activeTab === tab && searchQuery.trim() === "";
              return (
                <button
                  key={idx}
                  onClick={(e) => { setActiveTab(tab); setSearchQuery(""); { const b = e.currentTarget; const c = b.parentElement as HTMLElement; c.scrollTo({ left: c.scrollLeft + b.getBoundingClientRect().left - c.getBoundingClientRect().left - (c.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); } }}
                  className={`pb-4 text-[15px] font-semibold transition-colors relative flex items-center gap-1.5 max-md:shrink-0 max-md:whitespace-nowrap ${isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  {tab === "Phổ biến" && <Flame className={`w-4 h-4 ${isActive ? 'text-orange-500 animate-pulse' : 'text-slate-400'}`} />}
                  {tab}
                  {isActive && (
                    <motion.div
                      layoutId="activePageTab"
                      className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#FBBF24]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6 max-md:gap-2.5">
            {displayCards.map((card, idx) => (
              <Link
                to={`/upload?type=${encodeURIComponent(card.name)}`}
                key={idx}
                className="relative flex flex-col items-center pt-8 pb-6 px-6 max-md:pt-6 max-md:pb-3 max-md:px-2 rounded-2xl border border-slate-100 bg-white hover:border-blue-200 hover:shadow-[0_8px_30px_rgba(37,99,235,0.08)] hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
              >
                {/* Popular Badge */}
                {card.hot && (
                  <div className="absolute top-3 left-3 max-md:top-1.5 max-md:left-1.5 max-md:px-1.5 max-md:py-0.5 max-md:text-[8px] bg-gradient-to-r from-orange-500 to-red-500 text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-md shadow-red-500/20 z-20">
                    <Flame className="w-3 h-3 animate-pulse" />
                    Phổ biến
                  </div>
                )}

                <div className="w-[120px] h-[160px] max-md:w-full max-md:h-[84px] mb-6 max-md:mb-2 flex items-center justify-center overflow-hidden relative rounded-lg">
                   <img
                     src={card.img}
                     alt={card.name}
                     className="max-w-full max-h-full object-contain drop-shadow-sm group-hover:scale-[1.05] transition-transform duration-500"
                     onError={(e) => { (e.target as HTMLImageElement).src = '/3x4.png'; }}
                   />

                   {/* Hover Overlay */}
                   <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center z-10 backdrop-blur-[2px]">
                      <span className="text-white text-[14px] font-bold bg-[#2563EB] px-5 py-2.5 rounded-full shadow-[0_8px_25px_rgba(37,99,235,0.5)] transform scale-90 group-hover:scale-100 transition-transform duration-300 flex items-center justify-center">
                        Tạo ảnh
                      </span>
                   </div>
                </div>
                <span className="text-[15px] max-md:text-[12.5px] font-bold text-slate-800 text-center group-hover:text-[#2563EB] transition-colors">{card.name}</span>
              </Link>
            ))}
          </div>

        </div>

      </div>
    </main>
  );
}
