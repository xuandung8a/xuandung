import { useState } from 'react';
import { 
  Building2, GraduationCap, Globe2, Briefcase, FileText, 
  CarFront, Stamp, FileBadge2, Backpack, BookOpen, Image, Crop, Camera
} from 'lucide-react';

export function TrustBar() {
  const [isPaused, setIsPaused] = useState(false);
  const items = [
    { name: "Passport", img: "/doc-passport.png" },
    { name: "Visa", img: "/doc-visa.jpg" },
    { name: "Work Permit", img: "/workpermit.jfif" },
    { name: "Hồ sơ xin việc", img: "/75.png" },
    { name: "CV", img: "/74.png" },
    { name: "Hồ sơ lao động", img: "/73.png" },
    { name: "Giấy phép lái xe", img: "/71.png" },
    { name: "Thẻ sinh viên", img: "/58.png" },
    { name: "Thẻ học sinh", img: "/64.png" },
    { name: "Hồ sơ học tập", img: "/63.png" },
    { name: "Ảnh 2x3", img: "/id_2x3_photo.png" },
    { name: "Ảnh 4x6", img: "/id_4x6_photo.png" },
    { name: "Ảnh 3x4", img: "/3x4.png" }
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
                      <span className="text-[14.5px] font-semibold text-slate-800 group-hover/item:text-slate-900 transition-colors duration-300">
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

