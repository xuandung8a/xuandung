import { 
  Building2, GraduationCap, Globe2, Briefcase, FileText, 
  CarFront, Stamp, FileBadge2, Backpack, BookOpen, Image, Crop, Camera
} from 'lucide-react';

export function TrustBar() {
  const items = [
    { name: "Passport", icon: Globe2 },
    { name: "Visa", icon: Stamp },
    { name: "Hộ chiếu", icon: FileBadge2 },
    { name: "Work Permit", icon: Briefcase },
    { name: "Hồ sơ xin việc", icon: FileText },
    { name: "CV", icon: FileText },
    { name: "Hồ sơ lao động", icon: Building2 },
    { name: "Giấy phép lái xe", icon: CarFront },
    { name: "Thẻ sinh viên", icon: GraduationCap },
    { name: "Thẻ học sinh", icon: Backpack },
    { name: "Hồ sơ học tập", icon: BookOpen },
    { name: "Ảnh 2x3", icon: Crop },
    { name: "Ảnh 4x6", icon: Image },
    { name: "Ảnh 3x4", icon: Camera }
  ];

  return (
    <section className="bg-white overflow-hidden relative z-10 border-b border-slate-100 shadow-sm">
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="flex relative [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] py-4 md:py-5">
            <div className="flex gap-12 md:gap-20 group w-max">
              {[...Array(2)].map((_, idx) => (
                <div key={idx} className="flex shrink-0 gap-12 md:gap-20 animate-marquee items-center">
                  {items.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-2 cursor-default whitespace-nowrap opacity-70 hover:opacity-100 transition-opacity duration-300"
                    >
                      <Icon className="w-4 h-4 md:w-[18px] md:h-[18px] stroke-[2.5] text-slate-900" />
                      <span className="text-[14px] md:text-[15px] font-bold tracking-tight text-slate-900">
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

