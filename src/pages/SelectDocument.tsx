import { motion } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';

export function SelectDocument() {
  const navigate = useNavigate();

  const documents = [
    { title: "Passport / Hộ chiếu", size: "4x6 cm", desc: "Khổ hộ chiếu, nền trắng" },
    { title: "Visa Mỹ (US)", size: "2x2 inch (51x51 mm)", desc: "Nền trắng, không đeo kính" },
    { title: "Visa Châu Âu (Schengen)", size: "35x45 mm", desc: "Nền trắng/xám nhạt" },
    { title: "Hồ sơ xin việc / CV", size: "3x4 cm hoặc 4x6 cm", desc: "Trang phục lịch sự, nền xanh/trắng" },
    { title: "Thẻ căn cước / CMND", size: "3x4 cm", desc: "Nền trắng, nhìn thẳng" },
    { title: "Hồ sơ du học Nhật/Hàn", size: "3x4 cm hoặc 35x45 mm", desc: "Theo yêu cầu từng trường" },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Chọn loại giấy tờ</h1>
        <p className="text-muted-foreground text-lg">Hệ thống sẽ tự động căn chỉnh và xử lý theo đúng chuẩn bạn chọn.</p>
      </motion.div>

      <div className="max-w-2xl mx-auto mb-12 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input 
          placeholder="Tìm kiếm loại giấy tờ (vd: Visa Nhật, Passport...)" 
          className="pl-12 h-14 rounded-full text-base bg-white shadow-sm border-slate-200"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {documents.map((doc, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            onClick={() => navigate('/processing')}
          >
            <Card className="hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group bg-white">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">{doc.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="inline-flex items-center rounded-md bg-sky-50 px-2 py-1 text-xs font-medium text-sky-700 ring-1 ring-inset ring-sky-700/10">
                      {doc.size}
                    </span>
                    <span className="text-sm text-muted-foreground">{doc.desc}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
