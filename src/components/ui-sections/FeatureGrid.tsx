import { motion } from 'framer-motion';
import { Scan, Scissors, Move, ImageMinus, Sun, Activity, Shirt, FileSpreadsheet, HardDriveDownload } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function FeatureGrid() {
  const features = [
    { icon: <Scan className="w-5 h-5 text-primary" />, title: "Face Detection & Landmark", desc: "Nhận diện mắt, mũi, miệng, cằm, viền khuôn mặt, vai, cổ." },
    { icon: <Scissors className="w-5 h-5 text-primary" />, title: "Smart Crop", desc: "Tự động căn giữa khuôn mặt, điều chỉnh kích thước đầu, khoảng cách đỉnh đầu." },
    { icon: <Move className="w-5 h-5 text-primary" />, title: "Pose Validation", desc: "Kiểm tra góc xoay đầu, độ nghiêng, hướng mặt, nhìn thẳng camera." },
    { icon: <ImageMinus className="w-5 h-5 text-primary" />, title: "Background AI", desc: "Xóa nền cũ và thay bằng nền trắng, xanh, xám hoặc nền theo chuẩn quốc gia." },
    { icon: <Sun className="w-5 h-5 text-primary" />, title: "Lighting Enhancement", desc: "Sửa lỗi thiếu sáng, chói sáng, cân bằng trắng, màu da và xóa bóng đổ." },
    { icon: <Activity className="w-5 h-5 text-primary" />, title: "Quality Assessment", desc: "Phát hiện ảnh mờ, nhiễu hạt, độ phân giải thấp, sắc nét kém." },
    { icon: <Shirt className="w-5 h-5 text-primary" />, title: "Clothing AI", desc: "Tùy chọn thay trang phục: áo sơ mi, vest, đồng phục, áo dài, trang phục công sở." },
    { icon: <FileSpreadsheet className="w-5 h-5 text-primary" />, title: "Compliance Score", desc: "Chấm điểm chuẩn xác định vị trí mặt, độ nghiêng, ánh sáng, nền, chất lượng tổng thể." },
    { icon: <HardDriveDownload className="w-5 h-5 text-primary" />, title: "Export System", desc: "Xuất file 2x3, 3x4, 4x6, 35x45mm, 51x51mm, layout in A4, 300/600 DPI." },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border-slate-100 bg-slate-50/50 hover:bg-white group cursor-default">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
