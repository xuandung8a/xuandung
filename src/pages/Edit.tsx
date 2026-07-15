import { useState } from 'react';
import { Check, Undo2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Link } from 'react-router-dom';

export function Edit() {
  const [bg, setBg] = useState('white');
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" size="icon" asChild className="rounded-full">
          <Link to="/result"><Undo2 className="w-5 h-5" /></Link>
        </Button>
        <h1 className="text-2xl font-bold">Tùy chỉnh ảnh</h1>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Editor Preview */}
        <div className="flex-1 bg-slate-50 rounded-3xl border flex items-center justify-center p-8 min-h-[500px]">
          <div 
            className={`w-64 aspect-[3/4] shadow-2xl transition-colors duration-500 rounded-sm relative overflow-hidden flex items-end justify-center pb-8
              ${bg === 'white' ? 'bg-white' : ''}
              ${bg === 'blue' ? 'bg-[#0f62fe]' : ''}
              ${bg === 'red' ? 'bg-[#da1e28]' : ''}
              ${bg === 'gray' ? 'bg-slate-200' : ''}
            `}
          >
             {/* Fake Person Silhouette */}
             <div className="w-32 h-40 bg-slate-800 rounded-t-full opacity-10 absolute bottom-0"></div>
          </div>
        </div>

        {/* Tools Panel */}
        <div className="w-full md:w-[350px]">
          <Tabs defaultValue="background" className="w-full">
            <TabsList className="w-full grid grid-cols-2 mb-6">
              <TabsTrigger value="background">Màu nền</TabsTrigger>
              <TabsTrigger value="outfit">Trang phục</TabsTrigger>
            </TabsList>
            
            <TabsContent value="background" className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setBg('white')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${bg === 'white' ? 'border-primary' : 'border-transparent hover:border-slate-200'}`}
                >
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm border flex items-center justify-center">
                    {bg === 'white' && <Check className="w-5 h-5 text-primary" />}
                  </div>
                  <span className="text-sm font-medium">Trắng</span>
                </button>
                <button 
                  onClick={() => setBg('blue')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${bg === 'blue' ? 'border-primary' : 'border-transparent hover:border-slate-200'}`}
                >
                  <div className="w-12 h-12 rounded-full bg-[#0f62fe] shadow-sm flex items-center justify-center">
                    {bg === 'blue' && <Check className="w-5 h-5 text-white" />}
                  </div>
                  <span className="text-sm font-medium">Xanh dương</span>
                </button>
                <button 
                  onClick={() => setBg('red')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${bg === 'red' ? 'border-primary' : 'border-transparent hover:border-slate-200'}`}
                >
                  <div className="w-12 h-12 rounded-full bg-[#da1e28] shadow-sm flex items-center justify-center">
                    {bg === 'red' && <Check className="w-5 h-5 text-white" />}
                  </div>
                  <span className="text-sm font-medium">Đỏ</span>
                </button>
                <button 
                  onClick={() => setBg('gray')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${bg === 'gray' ? 'border-primary' : 'border-transparent hover:border-slate-200'}`}
                >
                  <div className="w-12 h-12 rounded-full bg-slate-200 shadow-sm flex items-center justify-center">
                    {bg === 'gray' && <Check className="w-5 h-5 text-slate-700" />}
                  </div>
                  <span className="text-sm font-medium">Xám</span>
                </button>
              </div>
            </TabsContent>
            
            <TabsContent value="outfit">
              <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
                Tính năng thay trang phục AI <br/> đang được cập nhật
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-12 pt-6 border-t flex gap-4">
            <Button variant="outline" className="flex-1 rounded-full">Hủy</Button>
            <Button className="flex-1 rounded-full" asChild>
              <Link to="/result">Áp dụng</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
