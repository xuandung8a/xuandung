import { motion } from 'framer-motion';
import { 
  FileBadge2, Globe2, CreditCard, GraduationCap, Briefcase, 
  CarFront, Home, FileText, Award, BookOpen, Landmark, Search
} from 'lucide-react';

const documentTypes = [
  { icon: FileBadge2, name: "Hộ chiếu", sub: "195 Quốc gia" },
  { icon: Globe2, name: "Visa", sub: "Châu Âu, Mỹ, Anh..." },
  { icon: CreditCard, name: "Căn cước / CMT", sub: "Cấp Quốc gia" },
  { icon: GraduationCap, name: "Thẻ sinh viên", sub: "Đại học & Trường học" },
  { icon: Briefcase, name: "Hồ sơ xin việc", sub: "Ảnh chân dung" },
  { icon: CarFront, name: "Bằng lái xe", sub: "Tiêu chuẩn toàn cầu" },
  { icon: Home, name: "Thẻ cư trú", sub: "Nhập cư" },
  { icon: FileText, name: "Giấy phép lao động", sub: "Doanh nghiệp" },
  { icon: Award, name: "IELTS / TOEFL", sub: "Thi ngoại ngữ" },
  { icon: BookOpen, name: "Học bổng", sub: "Học thuật" },
  { icon: Landmark, name: "Mẫu đơn nhà nước", sub: "Giấy tờ chính thức" },
  { icon: Search, name: "Hơn 100 loại khác", sub: "Nhiều kích thước" }
];

export function DocumentTypeGrid() {
  return (
    <section className="py-24 md:py-32 bg-transparent relative overflow-hidden z-10">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-6">
            Các loại giấy tờ hỗ trợ
          </h2>
          <p className="text-[17px] text-slate-500 font-medium">
            AI của chúng tôi được huấn luyện về các yêu cầu sinh trắc học, màu phông nền và tỷ lệ khuôn mặt chính xác của hơn 100 loại giấy tờ khác nhau trên toàn thế giới.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {documentTypes.map((doc, i) => {
            const Icon = doc.icon;
            const isLast = i === documentTypes.length - 1;
            
            return (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group relative flex flex-col p-6 rounded-3xl bg-white border shadow-[0_2px_10px_rgb(0,0,0,0.02)] transition-all duration-300 ${isLast ? 'border-primary/20 bg-[#F8FAFF] hover:shadow-[0_12px_40px_rgba(41,98,255,0.12)]' : 'border-[#E5E7EB] hover:border-blue-300 hover:shadow-[0_12px_40px_rgba(59,130,246,0.12)]'}`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-colors duration-300 ${isLast ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-md shadow-primary/20' : 'bg-slate-50 text-slate-400 border border-slate-100 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-secondary group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-primary/20'}`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className={`text-[17px] font-bold mb-1 ${isLast ? 'text-primary' : 'text-slate-900'}`}>
                  {doc.name}
                </h3>
                <p className="text-[13px] text-slate-500 font-medium">
                  {doc.sub}
                </p>
                
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

