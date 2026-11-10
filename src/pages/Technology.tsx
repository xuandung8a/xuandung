import { motion } from 'framer-motion';
import { ArrowRight, Check, Cpu, CheckCircle2, Sparkles, ScanFace, Maximize, MoveVertical, Image as ImageIcon, Sun, Aperture, ShieldCheck, CheckCircle, Upload, Download, UploadCloud, Layers, CheckSquare, Printer } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
};

export function Technology() {
  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 selection:bg-blue-100/50">
      
      {/* 1. HERO SECTION */}
      <section className="pt-28 pb-10 md:pt-36 md:pb-14 px-4 lg:px-8 relative overflow-hidden bg-white border-b border-slate-100">
        {/* Tech Grid Background & Glow */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0"></div>
        <div className="absolute top-[-15%] right-[-5%] w-[600px] h-[600px] rounded-full bg-blue-100/40 blur-[80px] pointer-events-none z-0"></div>
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-indigo-50/50 blur-[60px] pointer-events-none z-0"></div>
        
        <div className="max-w-[1150px] mx-auto flex flex-col lg:flex-row-reverse items-center justify-between gap-12 lg:gap-12 relative z-10">
          
          {/* Cột Text (Bên phải) */}
          <motion.div 
            initial="hidden" animate="visible" variants={fadeUp}
            className="lg:w-[46%] text-center lg:text-left"
          >
            <h1 className="text-[30px] md:text-[36px] font-bold text-slate-800 leading-[1.3] mb-6 lg:whitespace-nowrap tracking-tight">
              Công nghệ đứng sau PixaID
            </h1>
            <p className="text-[16px] text-slate-600 leading-[1.7] text-left">
              Sức mạnh cốt lõi của PixaID nằm ở sự kết hợp giữa thuật toán Học sâu (Deep Learning) và công nghệ Thị giác máy tính (Computer Vision). Hệ thống có khả năng phân tích đa điểm theo thời gian thực, tự động chuẩn hóa và đối chiếu ảnh thẻ với các tiêu chuẩn quốc tế (như ICAO) với độ chính xác cao.
            </p>
          </motion.div>

          {/* Cột Ảnh (Bên trái) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-[50%] w-full max-w-lg mx-auto lg:max-w-none relative group cursor-pointer"
          >
            {/* Pulsing Soft background glow */}
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-300/30 rounded-full blur-[80px] -z-10 group-hover:bg-blue-400/40 transition-colors duration-500"
            ></motion.div>
            
            {/* Premium Floating Frame */}
            <motion.div 
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.08)] group-hover:shadow-[0_30px_80px_rgba(59,130,246,0.18)] transition-shadow duration-500"
            >
              <div className="rounded-[10px] overflow-hidden border border-slate-100 bg-slate-50 relative">
                <img src="/97.png" alt="Công nghệ phân tích hình ảnh PixaID" className="w-full h-auto object-cover block relative z-0" />
                
                {/* Khu vực Bounding Box */}
                <div className="absolute top-[15.5%] left-[18%] right-[28.5%] bottom-[16%] z-20 pointer-events-none">
                  {/* Bounding Box Corners */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-[2px] border-l-[2px] border-blue-500/80 rounded-tl-[8px] -translate-x-[2px] -translate-y-[2px]"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-[2px] border-r-[2px] border-blue-500/80 rounded-tr-[8px] translate-x-[2px] -translate-y-[2px]"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-[2px] border-l-[2px] border-blue-500/80 rounded-bl-[8px] -translate-x-[2px] translate-y-[2px]"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-[2px] border-r-[2px] border-blue-500/80 rounded-br-[8px] translate-x-[2px] translate-y-[2px]"></div>
                  
                  {/* Scanner Line */}
                  <div className="absolute inset-0 overflow-hidden rounded-lg">
                    <motion.div 
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 2.5, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
                      className="absolute left-0 right-0 h-[1.5px] bg-blue-400 shadow-[0_0_15px_rgba(59,130,246,1)] z-30"
                    >
                      <div className="absolute bottom-0 left-0 right-0 h-[30px] bg-gradient-to-t from-blue-500/20 to-transparent"></div>
                      <div className="absolute top-0 left-0 right-0 h-[30px] bg-gradient-to-b from-blue-500/20 to-transparent"></div>
                    </motion.div>
                  </div>

                  {/* Status Tag */}
                  <motion.div 
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 -translate-y-full bg-white/90 backdrop-blur-md border border-blue-200 text-blue-700 text-[9px] font-mono font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 tracking-wider shadow-sm whitespace-nowrap z-50"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                    FACE_LOCKED
                  </motion.div>
                </div>

                {/* Facial Landmarks (Các điểm nhận diện trên mặt) - Tính theo toàn bộ ảnh */}
                <div className="absolute inset-0 z-40 pointer-events-none">
                  {/* Trục dọc & ngang */}
                  <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 3, repeat: Infinity }} className="absolute top-[10%] bottom-[10%] left-[44.8%] w-[1px] bg-blue-400/50 border-l border-dashed border-blue-400/80 -translate-x-1/2"></motion.div>
                  <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 3, repeat: Infinity, delay: 0.5 }} className="absolute top-[45%] left-[15%] right-[25%] h-[1px] bg-blue-400/50 border-t border-dashed border-blue-400/80 -translate-y-1/2"></motion.div>

                  {/* Mắt trái */}
                  <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="absolute top-[45%] left-[36%] w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6] -translate-x-1/2 -translate-y-1/2"></motion.div>
                  <motion.div animate={{ scale: [1, 2.5, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0 }} className="absolute top-[45%] left-[36%] w-1.5 h-1.5 border border-blue-400 rounded-full -translate-x-1/2 -translate-y-1/2"></motion.div>
                  
                  {/* Mắt phải */}
                  <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="absolute top-[45%] left-[53.6%] w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6] -translate-x-1/2 -translate-y-1/2"></motion.div>
                  <motion.div animate={{ scale: [1, 2.5, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="absolute top-[45%] left-[53.6%] w-1.5 h-1.5 border border-blue-400 rounded-full -translate-x-1/2 -translate-y-1/2"></motion.div>
                  
                  {/* Mũi */}
                  <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="absolute top-[56%] left-[44.8%] w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6] -translate-x-1/2 -translate-y-1/2"></motion.div>
                  
                  {/* Cằm */}
                  <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="absolute top-[75%] left-[44.8%] w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_8px_#3b82f6] -translate-x-1/2 -translate-y-1/2"></motion.div>
                </div>

                {/* Glass reflection overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/30 pointer-events-none z-50"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. AI PHÂN TÍCH HÌNH ẢNH */}
      <section className="pt-10 pb-16 md:pt-16 md:pb-24 px-4 lg:px-8 border-b border-slate-100 relative overflow-hidden bg-white">
        {/* Abstract Mesh Gradient Background */}
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-50/60 blur-[100px] pointer-events-none z-0"></div>
        <div className="absolute bottom-[-10%] left-[5%] w-[400px] h-[400px] rounded-full bg-indigo-50/60 blur-[80px] pointer-events-none z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-white/60 to-white/90 pointer-events-none z-0"></div>
        
        <div className="max-w-[1150px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-12 relative z-10">
          
          {/* Cột Text (Bên trái) */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="lg:w-[46%] text-center lg:text-left"
          >
            <h2 className="text-[30px] md:text-[36px] font-bold text-slate-800 leading-[1.3] mb-6 lg:whitespace-nowrap tracking-tight">
              AI phân tích hình ảnh
            </h2>
            <p className="text-[16px] text-slate-600 leading-[1.7] text-left">
              PixaID sử dụng công nghệ nhận diện tiên tiến để đọc hiểu cấu trúc khuôn mặt với độ chính xác cao trong mọi bối cảnh ánh sáng. Hệ thống tự động xác định vị trí các điểm đặc trưng như mắt, mũi, miệng, đồng thời phân tích chi tiết tỷ lệ và kiểm tra bố cục (độ nghiêng, độ lệch) so với khung hình chuẩn.
            </p>
          </motion.div>

          {/* Cột Ảnh (Bên phải) */}
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="lg:w-[50%] w-full max-w-md mx-auto lg:max-w-none group cursor-pointer"
          >
            <div className="rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.08)] group-hover:shadow-[0_30px_80px_rgba(99,102,241,0.18)] group-hover:-translate-y-2 transition-all duration-500">
              <div className="rounded-[10px] overflow-hidden border border-slate-100 bg-slate-50 relative">
                <img src="/98.png" alt="AI phân tích hình ảnh" className="w-full h-auto block object-cover relative z-0 group-hover:scale-105 transition-transform duration-700 ease-out" />
                
                {/* Interactive HUD Overlay cho khối 2 (Chỉ hiện khi hover) */}
                <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                  {/* Grid overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.07)_1px,transparent_1px)] bg-[size:30px_30px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {/* Horizontal Scanner */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <motion.div 
                      animate={{ top: ['-10%', '110%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                      className="absolute left-0 right-0 h-[1.5px] bg-indigo-400 shadow-[0_0_15px_rgba(99,102,241,1)] z-30"
                    ></motion.div>
                  </div>
                  
                  {/* Data Match Card */}
                  <div className="absolute bottom-5 right-5 bg-white/95 backdrop-blur-md border border-slate-200/60 shadow-xl rounded-lg px-3 py-2 flex flex-col gap-0.5 z-30 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200">
                    <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Tỷ lệ chính xác</div>
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-xl font-extrabold text-slate-900 tracking-tight">99.8</span>
                      <span className="text-indigo-600 font-bold text-[13px]">%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. KIỂM TRA TIÊU CHUẨN ẢNH */}
      <section className="py-16 md:py-24 px-4 lg:px-8 border-b border-slate-100 bg-white relative overflow-hidden">
        {/* Beautiful Map Background */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center opacity-70">
          <div 
            className="w-[140%] h-[140%] md:w-[110%] md:h-[110%] bg-emerald-500/15" 
            style={{ 
              WebkitMaskImage: 'url(/world-map.svg)', 
              WebkitMaskSize: 'contain', 
              WebkitMaskPosition: 'center', 
              WebkitMaskRepeat: 'no-repeat', 
              maskImage: 'url(/world-map.svg)', 
              maskSize: 'contain', 
              maskPosition: 'center', 
              maskRepeat: 'no-repeat' 
            }}
          ></div>
        </div>
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50/30 via-white/40 to-white/90 z-0"></div>
        
        <div className="max-w-[1250px] mx-auto relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="max-w-3xl mx-auto text-center mb-20"
          >
            <h2 className="text-[32px] md:text-[36px] font-bold text-slate-800 tracking-tight mb-4">
              Kiểm tra tiêu chuẩn đa lớp
            </h2>
            <p className="text-[16px] md:text-[18px] text-slate-600 leading-[1.7] mb-6">
              Hệ thống không chỉ xử lý ảnh mà còn tự động đối chiếu với hàng chục yêu cầu kỹ thuật khắt khe, đảm bảo mọi bức ảnh đều vượt qua các tiêu chuẩn quốc tế.
            </p>
          </motion.div>

          <div className="relative mt-12 mb-10 hidden lg:block max-w-[1150px] mx-auto">
            {/* Horizontal Connecting Line */}
            <div className="absolute top-[28px] left-[5%] right-[5%] h-[2px] bg-gradient-to-r from-blue-200 via-emerald-200 to-blue-300 z-0 opacity-80 rounded-full"></div>

            <div className="grid grid-cols-8 gap-x-2 relative z-10">
              {[
                { title: "Kích thước & Tỷ lệ", desc: "Đảm bảo cắt cúp chuẩn xác theo yêu cầu đặc thù.", icon: Maximize, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" },
                { title: "Vị trí khuôn mặt", desc: "Định vị khuôn mặt nằm chính giữa, đúng tỷ lệ.", icon: ScanFace, color: "from-indigo-400 to-indigo-500", iconColor: "text-indigo-500" },
                { title: "Khoảng cách", desc: "Căn chỉnh lề chính xác từ đỉnh đầu đến cằm.", icon: MoveVertical, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" },
                { title: "Tiêu chuẩn ICAO", desc: "Khớp nối bộ tiêu chí kỹ thuật chuẩn toàn cầu.", icon: ShieldCheck, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" },
                { title: "Xử lý phông nền", desc: "Tự động phân tách và tạo phông màu đồng nhất.", icon: ImageIcon, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" },
                { title: "Ánh sáng", desc: "Phát hiện ngay vùng cháy sáng hoặc đổ bóng.", icon: Sun, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" },
                { title: "Độ sắc nét", desc: "Kiểm tra độ mờ và nhiễu hạt trước khi in ấn.", icon: Aperture, color: "from-indigo-400 to-indigo-500", iconColor: "text-indigo-500" },
                { title: "ICAO Compliant", desc: "Đảm bảo ảnh được chấp nhận 100% làm Visa.", icon: CheckCircle2, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }} 
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Node Graphic */}
                    <div className="relative w-[56px] h-[56px] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 z-10">
                      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-[14px] rotate-45 shadow-sm`}></div>
                      <div className="relative z-10 w-[42px] h-[42px] bg-white rounded-full shadow-inner flex items-center justify-center">
                        <Icon size={20} strokeWidth={2.5} className={item.iconColor} />
                      </div>
                    </div>

                    {/* Text Content */}
                    <div className="px-1">
                      <h3 className="text-[13px] font-bold text-slate-800 mb-2 leading-[1.3] group-hover:text-blue-600 transition-colors">{item.title}</h3>
                      <p className="text-[11px] text-slate-500 leading-[1.6]">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          
          {/* Mobile view fallback */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 lg:hidden mt-8 relative z-10">
             {[
                { title: "Kích thước & Tỷ lệ", desc: "Tự động cắt cúp chuẩn form.", icon: Maximize, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" },
                { title: "Vị trí khuôn mặt", desc: "Định vị khuôn mặt chuẩn giữa.", icon: ScanFace, color: "from-indigo-400 to-indigo-500", iconColor: "text-indigo-500" },
                { title: "Khoảng cách", desc: "Căn chỉnh lề trên và dưới.", icon: MoveVertical, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" },
                { title: "Tiêu chuẩn ICAO", desc: "Khớp nối tiêu chí kỹ thuật.", icon: ShieldCheck, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" },
                { title: "Xử lý phông nền", desc: "Tách và thay phông đồng nhất.", icon: ImageIcon, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" },
                { title: "Ánh sáng", desc: "Cảnh báo chói sáng, đổ bóng.", icon: Sun, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" },
                { title: "Độ sắc nét", desc: "Kiểm tra độ mờ, nhiễu hạt.", icon: Aperture, color: "from-indigo-400 to-indigo-500", iconColor: "text-indigo-500" },
                { title: "Hoàn thiện", desc: "Sẵn sàng cho in ấn & Visa.", icon: CheckCircle2, color: "from-blue-500 to-blue-600", iconColor: "text-blue-600" }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex flex-col items-center text-center">
                     <div className="relative w-[52px] h-[52px] flex items-center justify-center mb-4">
                        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-[12px] rotate-45 shadow-sm`}></div>
                        <div className="relative z-10 w-[38px] h-[38px] bg-white rounded-full shadow-inner flex items-center justify-center">
                          <Icon size={18} strokeWidth={2.5} className={item.iconColor} />
                        </div>
                     </div>
                     <h3 className="text-[13px] font-bold text-slate-800 mb-1 px-1">{item.title}</h3>
                     <p className="text-[11px] text-slate-500 px-2">{item.desc}</p>
                  </div>
                );
             })}
          </div>
        </div>
      </section>

      {/* 4. QUY TRÌNH CÔNG NGHỆ */}
      <section className="py-12 md:py-20 px-4 lg:px-8 border-b border-slate-100 bg-white">
        <div className="max-w-[1300px] mx-auto">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="mb-10 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 tracking-tight mb-2">
              Quy trình hoạt động
            </h2>
          </motion.div>

          <div className="relative h-[240px] hidden lg:block w-full mx-auto mt-4">
            {/* Center Horizontal Line */}
            <div className="absolute top-[80px] left-[5%] right-[5%] h-[2px] bg-gradient-to-r from-blue-100 via-indigo-200 to-emerald-100 rounded-full opacity-60"></div>

            <div className="grid grid-cols-6 relative h-full">
              {[
                { step: "01", title: "Tải ảnh", desc: "Input hình ảnh trực tiếp", icon: UploadCloud, color: "from-blue-500 to-blue-600", iconColor: "text-blue-500" },
                { step: "02", title: "AI phân tích", desc: "Đọc cấu trúc khuôn mặt", icon: ScanFace, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" },
                { step: "03", title: "Kiểm tra", desc: "Đối chiếu ICAO & ISO", icon: ShieldCheck, color: "from-indigo-500 to-indigo-600", iconColor: "text-indigo-500" },
                { step: "04", title: "Xử lý ảnh", desc: "Căn chỉnh, tách nền tự động", icon: Layers, color: "from-blue-400 to-blue-500", iconColor: "text-blue-500" },
                { step: "05", title: "Kiểm duyệt", desc: "Verification lớp cuối", icon: CheckSquare, color: "from-violet-500 to-violet-600", iconColor: "text-violet-500" },
                { step: "06", title: "Hoàn thiện", desc: "Output sẵn sàng in ấn", icon: Printer, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" }
              ].map((item, i) => {
                const isTop = i % 2 !== 0; 
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: isTop ? -10 : 10 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }} 
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative flex justify-center w-full"
                  >
                    {isTop ? (
                      // TOP NODE
                      <div className="absolute top-[10px] flex flex-col items-center">
                        {/* Node Graphic */}
                        <div className="relative w-[64px] h-[80px] flex flex-col items-center group cursor-pointer group-hover:-translate-y-1 transition-transform duration-300">
                          {/* Diamond Base */}
                          <div className={`absolute bottom-0 w-[48px] h-[48px] bg-gradient-to-br ${item.color} rotate-45 rounded-[12px] shadow-[0_8px_16px_rgba(0,0,0,0.1)] group-hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-shadow`}></div>
                          
                          {/* White Circle */}
                          <div className="absolute top-0 w-[58px] h-[58px] bg-white rounded-full flex items-center justify-center shadow-sm z-10 border-[3px] border-white">
                            <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center">
                               <Icon className={item.iconColor} size={22} strokeWidth={2.5} />
                            </div>
                          </div>
                          
                          {/* Text inside tip */}
                          <div className="absolute bottom-[4px] z-20 text-[11px] font-bold text-white tracking-widest">
                            {item.step}
                          </div>
                        </div>
                        
                        {/* Text Below Line */}
                        <div className="absolute top-[95px] text-center w-[150px]">
                          <h3 className="text-[13px] font-bold text-slate-800 mb-0.5 leading-tight group-hover:text-blue-600 transition-colors">{item.title}</h3>
                          <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    ) : (
                      // BOTTOM NODE
                      <div className="absolute top-[75px] flex flex-col items-center">
                        {/* Node Graphic */}
                        <div className="relative w-[64px] h-[80px] flex flex-col items-center group cursor-pointer group-hover:-translate-y-1 transition-transform duration-300">
                          <div className={`absolute bottom-0 w-[48px] h-[48px] bg-gradient-to-br ${item.color} rotate-45 rounded-[12px] shadow-[0_8px_16px_rgba(0,0,0,0.1)] group-hover:shadow-[0_12px_24px_rgba(0,0,0,0.15)] transition-shadow`}></div>
                          <div className="absolute top-0 w-[58px] h-[58px] bg-white rounded-full flex items-center justify-center shadow-sm z-10 border-[3px] border-white">
                            <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center">
                               <Icon className={item.iconColor} size={22} strokeWidth={2.5} />
                            </div>
                          </div>
                          <div className="absolute bottom-[4px] z-20 text-[11px] font-bold text-white tracking-widest">
                            {item.step}
                          </div>
                        </div>

                        {/* Text Below Node */}
                        <div className="mt-3 text-center w-[150px]">
                          <h3 className="text-[13px] font-bold text-slate-800 mb-0.5 leading-tight group-hover:text-blue-600 transition-colors">{item.title}</h3>
                          <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
          
          {/* Mobile Fallback */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:hidden mt-8 relative z-10">
             {[
                { step: "01", title: "Tải ảnh", desc: "Input hình ảnh", icon: UploadCloud, color: "from-blue-500 to-blue-600", iconColor: "text-blue-500" },
                { step: "02", title: "AI phân tích", desc: "Đọc cấu trúc", icon: ScanFace, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" },
                { step: "03", title: "Kiểm tra", desc: "Đối chiếu tiêu chuẩn", icon: ShieldCheck, color: "from-indigo-500 to-indigo-600", iconColor: "text-indigo-500" },
                { step: "04", title: "Xử lý ảnh", desc: "Căn chỉnh, tách nền", icon: Layers, color: "from-blue-400 to-blue-500", iconColor: "text-blue-500" },
                { step: "05", title: "Kiểm duyệt", desc: "Verification lớp cuối", icon: CheckSquare, color: "from-violet-500 to-violet-600", iconColor: "text-violet-500" },
                { step: "06", title: "Hoàn thiện", desc: "Output sẵn sàng in", icon: Printer, color: "from-emerald-400 to-emerald-500", iconColor: "text-emerald-500" }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex flex-col items-center text-center">
                    <div className="relative w-[56px] h-[72px] flex flex-col items-center mb-4">
                      <div className={`absolute bottom-0 w-[42px] h-[42px] bg-gradient-to-br ${item.color} rotate-45 rounded-[10px] shadow-sm`}></div>
                      <div className="absolute top-0 w-[50px] h-[50px] bg-white rounded-full flex items-center justify-center shadow-sm z-10 border-[2px] border-white">
                        <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center">
                           <Icon className={item.iconColor} size={18} strokeWidth={2.5} />
                        </div>
                      </div>
                      <div className="absolute bottom-[3px] z-20 text-[10px] font-bold text-white tracking-widest">{item.step}</div>
                    </div>
                    <h3 className="text-[14px] font-bold text-slate-800 mb-1 px-1">{item.title}</h3>
                    <p className="text-[12px] text-slate-500 px-2">{item.desc}</p>
                  </div>
                );
             })}
          </div>
        </div>
      </section>



    </div>
  );
}
