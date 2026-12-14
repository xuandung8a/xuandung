import { useSettings } from '../lib/settings';
import { Download, ArrowRight, Printer, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Link } from 'react-router-dom';

export function Export() {
  const { pricePro } = useSettings();
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-500" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Sẵn sàng xuất file!</h1>
        <p className="text-muted-foreground">Ảnh của bạn đã đạt chuẩn và sẵn sàng để tải về hoặc in ấn.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Digital Download */}
        <Card className="border-primary/20 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              File kỹ thuật số
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-xl border flex gap-4 items-center">
               <div className="w-16 h-20 bg-white border shadow-sm"></div>
               <div>
                 <p className="font-medium text-foreground">File HD 300 DPI</p>
                 <p className="text-sm text-muted-foreground">Phù hợp nộp hồ sơ online</p>
               </div>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-xl border flex gap-4 items-center">
               <div className="w-24 h-16 bg-white border shadow-sm flex flex-wrap gap-1 p-1">
                 <div className="w-4 h-5 bg-slate-200"></div><div className="w-4 h-5 bg-slate-200"></div>
                 <div className="w-4 h-5 bg-slate-200"></div><div className="w-4 h-5 bg-slate-200"></div>
               </div>
               <div>
                 <p className="font-medium text-foreground">Layout in A4 (8 ảnh)</p>
                 <p className="text-sm text-muted-foreground">Để tự mang ra tiệm in</p>
               </div>
            </div>

            <Button className="w-full rounded-full h-12 text-base">
              Tải xuống tất cả (.zip)
            </Button>
          </CardContent>
        </Card>

        {/* Print & Delivery */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Printer className="w-5 h-5 text-primary" />
              In & Giao tận nhà
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Dịch vụ in và giao ảnh đang được phát triển, hiện chưa mở.
            </p>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b text-sm">
                <span>Số lượng: 8 ảnh (4x6)</span>
                <span className="font-medium">39.000đ</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b text-sm">
                <span>Phí giao hàng (Hỏa tốc)</span>
                <span className="font-medium">20.000đ</span>
              </div>
              <div className="flex justify-between items-center py-2 text-base font-bold text-primary">
                <span>Tổng cộng</span>
                <span>{pricePro.toLocaleString('vi-VN')}đ</span>
              </div>
            </div>

            <Button variant="default" className="w-full rounded-full h-12 text-base" asChild>
              <Link to="/checkout">Tiến hành đặt in <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-12 text-center">
        <Button variant="link" className="text-muted-foreground" asChild>
          <Link to="/">Quay về trang chủ</Link>
        </Button>
      </div>
    </div>
  );
}
