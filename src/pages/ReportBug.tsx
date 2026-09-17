import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, Loader2, ArrowRight, Mail, Tag, User, ShoppingCart, 
  MessageSquare, Paperclip, Image as ImageIcon, Send, Shield, Zap, Heart, Lock, ChevronDown
} from 'lucide-react';

export function ReportBug() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f4f7fe] font-sans text-slate-800 selection:bg-blue-600/20 pt-[100px] lg:pt-[140px] pb-24 relative overflow-hidden">
      
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="max-w-[700px] mx-auto w-full">
             
             {isSuccess ? (
                <div className="bg-white rounded-[40px] p-10 sm:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] text-center flex flex-col items-center">
                  <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-emerald-500" strokeWidth={2.5} />
                  </div>
                  <h2 className="text-[28px] font-bold text-[#0f172a] mb-4">Đã gửi thành công!</h2>
                  <p className="text-[15px] text-slate-500 max-w-[360px] mb-10 leading-relaxed">
                    Cảm ơn bạn đã báo lỗi/góp ý. Đội ngũ PixaID đã nhận được thông tin và sẽ kiểm tra & phản hồi qua email sớm nhất có thể.
                  </p>
                  <button onClick={() => setIsSuccess(false)} className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-blue-50 text-blue-600 font-bold rounded-xl hover:bg-blue-100 transition-colors">
                    Gửi thêm phản hồi khác
                  </button>
                </div>
             ) : (
                <div className="bg-white rounded-[40px] p-6 sm:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
                  
                  {/* Wavy shape top right */}
                  <div className="absolute top-0 right-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-[#eef2ff] rounded-bl-[150px] -z-0 opacity-80 pointer-events-none"></div>
                  
                  <div className="relative z-10">
                    {/* Form Header */}
                    <div className="flex items-center sm:items-start gap-4 sm:gap-5 mb-8 sm:mb-10">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 shadow-sm border border-blue-100/50">
                        <MessageSquare size={24} strokeWidth={2} />
                      </div>
                      <div>
                        <h2 className="text-[22px] sm:text-[26px] font-bold text-[#0f172a] mb-1.5">Gửi phản hồi của bạn</h2>
                        <p className="text-[14px] text-slate-500 leading-relaxed hidden sm:block">Hãy cho chúng tôi biết vấn đề bạn gặp phải hoặc những góp ý để PixaID ngày càng hoàn thiện hơn.</p>
                      </div>
                    </div>
                    <p className="text-[14px] text-slate-500 leading-relaxed mb-8 sm:hidden block">Hãy cho chúng tôi biết vấn đề bạn gặp phải hoặc những góp ý để PixaID ngày càng hoàn thiện hơn.</p>

                    {/* Form Fields */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                      
                      {/* Loại yêu cầu */}
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400">
                          <Tag size={18} />
                        </div>
                        <select required defaultValue="" className="w-full appearance-none bg-white border border-slate-200 text-slate-700 text-[14.5px] rounded-[20px] pl-12 pr-12 py-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 cursor-pointer hover:border-slate-300 transition-colors">
                          <option value="" disabled>Loại yêu cầu</option>
                          <option value="bug">Báo lỗi kỹ thuật</option>
                          <option value="feedback">Góp ý tính năng</option>
                          <option value="payment">Vấn đề thanh toán</option>
                          <option value="other">Khác</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none text-slate-400">
                          <ChevronDown size={18} />
                        </div>
                      </div>

                      {/* Tiêu đề */}
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400">
                          <User size={18} />
                        </div>
                        <input 
                          type="text" 
                          required 
                          placeholder="Tiêu đề phản hồi *" 
                          className="w-full bg-white border border-slate-200 text-slate-700 text-[14.5px] rounded-[20px] pl-12 pr-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 hover:border-slate-300 transition-colors placeholder:text-slate-400" 
                        />
                      </div>

                      {/* Email liên hệ */}
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-slate-400">
                          <Mail size={18} />
                        </div>
                        <input 
                          type="email" 
                          required 
                          placeholder="Email liên hệ *" 
                          className="w-full bg-white border border-slate-200 text-slate-700 text-[14.5px] rounded-[20px] pl-12 pr-5 py-4 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 hover:border-slate-300 transition-colors placeholder:text-slate-400" 
                        />
                      </div>

                      {/* Textarea */}
                      <div className="relative">
                        <div className="absolute top-4 left-0 pl-5 pointer-events-none text-slate-400">
                          <MessageSquare size={18} />
                        </div>
                        <textarea 
                          required 
                          maxLength={1000}
                          onChange={(e) => setCharCount(e.target.value.length)}
                          placeholder="Mô tả chi tiết vấn đề của bạn..." 
                          className="w-full bg-white border border-slate-200 text-slate-700 text-[14.5px] rounded-[24px] pl-12 pr-5 py-4 h-[140px] resize-none focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 hover:border-slate-300 transition-colors placeholder:text-slate-400"
                        ></textarea>
                        <div className="absolute bottom-4 right-5 text-[12px] text-slate-400">{charCount}/1000</div>
                      </div>

                      {/* Upload */}
                      <div className="pt-2">
                        <input 
                          type="file" 
                          id="file-upload"
                          className="hidden" 
                          accept="image/png, image/jpeg, image/webp"
                          onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                              setFileName(e.target.files[0].name);
                            }
                          }}
                        />
                        <label 
                          htmlFor="file-upload"
                          className="flex flex-col items-center justify-center w-full min-h-[140px] bg-slate-50/50 border-2 border-dashed border-slate-200 hover:border-blue-400 hover:bg-blue-50/30 rounded-[24px] cursor-pointer transition-all duration-300 group"
                        >
                          {fileName ? (
                            <div className="flex flex-col items-center gap-3 text-center px-4">
                              <div className="w-12 h-12 rounded-full bg-emerald-100/50 text-emerald-600 flex items-center justify-center shadow-sm">
                                <CheckCircle2 size={24} strokeWidth={2} />
                              </div>
                              <div>
                                <span className="block text-[14.5px] font-bold text-slate-700 truncate max-w-[240px] sm:max-w-xs">{fileName}</span>
                                <span className="block text-[13px] text-slate-400 mt-1">Nhấn để tải lên ảnh khác</span>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-3 text-center px-4">
                              <div className="w-12 h-12 rounded-full bg-white group-hover:bg-blue-100/50 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors shadow-sm border border-slate-100 group-hover:border-blue-200 group-hover:scale-110 duration-300">
                                <ImageIcon size={22} strokeWidth={1.5} />
                              </div>
                              <div>
                                <p className="text-[14.5px] font-bold text-slate-700 mb-1">
                                  Kéo thả ảnh hoặc <span className="text-blue-600">tải lên từ máy</span>
                                </p>
                                <p className="text-[13px] text-slate-400">PNG, JPG, WEBP (Tối đa 10MB)</p>
                              </div>
                            </div>
                          )}
                        </label>
                      </div>

                      {/* Submit */}
                      <div className="pt-2">
                        <button 
                          type="submit" 
                          disabled={isSubmitting} 
                          className="w-full bg-[#1d4ed8] hover:bg-blue-800 text-white font-semibold text-[16px] py-4 rounded-[20px] transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-[0_8px_20px_-6px_rgba(29,78,216,0.4)] hover:shadow-[0_12px_25px_-8px_rgba(29,78,216,0.5)] hover:-translate-y-0.5"
                        >
                          {isSubmitting ? (
                            <Loader2 size={20} className="animate-spin" />
                          ) : (
                            <>
                              <Send size={18} /> Gửi phản hồi <ArrowRight size={18} />
                            </>
                          )}
                        </button>
                      </div>
                      
                      <p className="flex flex-wrap items-center justify-center gap-1.5 text-[12px] text-slate-500 mt-4 text-center">
                        <Lock size={12} /> Bằng việc gửi, bạn đồng ý với <Link to="/privacy" className="text-blue-600 hover:underline font-medium">Chính sách bảo mật</Link> của chúng tôi.
                      </p>
                    </form>
                  </div>
                </div>
             )}
        </div>
      </main>
    </div>
  );
}

