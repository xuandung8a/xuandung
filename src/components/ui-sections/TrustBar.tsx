import { useState } from 'react';
import { 
  Building2, GraduationCap, Globe2, Briefcase, FileText, 
  CarFront, Stamp, FileBadge2, Backpack, BookOpen, Image, Crop, Camera
} from 'lucide-react';

export function TrustBar() {
  const [isPaused, setIsPaused] = useState(false);
  const items = [
    { name: "Passport", img: "/doc-passport.png", color: "text-slate-900" },
    { name: "Visa", img: "/doc-visa.jpg", color: "text-blue-600" },
    { name: "Work Permit", img: "/workpermit.jfif", color: "text-emerald-600" },
    { name: "Hồ sơ xin việc", img: "/hosoxinviec.jfif", color: "text-amber-600" },
    { name: "CV", img: "/CV.png", color: "text-rose-600" },
    { name: "Hồ sơ lao động", img: "/hosolaodong.png", color: "text-indigo-600" },
    { name: "Giấy phép lái xe", img: "/doc-driver.png", color: "text-cyan-600" },
    { name: "Thẻ sinh viên", img: "/doc-student.png", color: "text-green-600" },
    { name: "Thẻ học sinh", img: "/thehocsinh.jfif", color: "text-fuchsia-600" },
    { name: "Hồ sơ học tập", img: "/hosohoctap.jfif", color: "text-violet-600" },
    { name: "Ảnh 2x3", img: "/id_2x3_photo.png", color: "text-slate-800" },
    { name: "Ảnh 4x6", img: "/id_4x6_photo.png", color: "text-slate-700" },
    { name: "Ảnh 3x4", img: "/3x4.jfif", color: "text-slate-900" }
  ];

  return (
    <section className="bg-white overflow-hidden relative z-10 border-y border-slate-200">
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="flex relative [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] py-2 md:py-3">
            <div className="flex gap-12 md:gap-20 group w-max">
              {[...Array(2)].map((_, idx) => (
                <div key={idx} className={`flex shrink-0 gap-12 md:gap-20 animate-marquee items-center ${isPaused ? '[animation-play-state:paused]' : 'group-hover:[animation-play-state:paused]'}`}>
                  {items.map((item, index) => {
                  return (
                    <div
                      key={index}
                      onClick={() => setIsPaused(!isPaused)}
                      className="group/item flex items-center gap-3 cursor-pointer whitespace-nowrap px-3 py-2 rounded-xl opacity-80 hover:opacity-100 hover:bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    >
                      <img src={item.img} alt={item.name} className="w-6 h-6 md:w-8 md:h-8 object-cover rounded-full shadow-sm border border-slate-200 group-hover/item:scale-110 group-hover/item:shadow-lg transition-all duration-300" />
                      <span className={`text-[14px] md:text-[15px] font-bold tracking-tight ${item.color || 'text-slate-900'} group-hover/item:brightness-110 transition-all duration-300`}>
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

