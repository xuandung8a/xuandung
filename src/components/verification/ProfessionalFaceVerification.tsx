import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  CheckCircle2, 
  Camera, 
  ScanFace, 
  ShieldCheck, 
  RotateCcw, 
  Sun,
  Check,
  ArrowRight,
  Activity,
  Layers
} from 'lucide-react';

export function ProfessionalFaceVerification() {
  const [scanStatus, setScanStatus] = useState<'scanning' | 'success'>('scanning');
  
  // Interactive 3D Spatial Tilt for the camera viewfinder box
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Auto-cycle state between scanning and verified for a dynamic, professional feel
  useEffect(() => {
    const timer = setInterval(() => {
      setScanStatus((prev) => (prev === 'scanning' ? 'success' : 'scanning'));
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div className="w-full flex flex-col">
      {/* Professional AI Viewfinder Scanner Card */}
      <div className="w-full bg-white rounded-[32px] p-4 sm:p-5 border border-slate-200/90 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.08)] relative overflow-hidden">
        
        {/* Scanner Viewport Top Bar (ĐƠN GIẢN, TINH TẾ) */}
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-800">
            <ScanFace className="w-4 h-4 text-blue-600" />
            <span>Mô phỏng Camera AI</span>
          </div>

          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-medium transition-colors ${
            scanStatus === 'scanning' 
              ? 'bg-blue-50 text-blue-700 border border-blue-100' 
              : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
              scanStatus === 'scanning' ? 'bg-blue-600 animate-ping' : 'bg-emerald-600'
            }`}></span>
            <span>{scanStatus === 'scanning' ? 'Đang quét...' : 'Đã kiểm tra'}</span>
          </span>
        </div>

        {/* 4D BIOMETRIC CAMERA VIEWFINDER BOX (CHUẨN ẢNH THẺ) */}
        <div 
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative w-full aspect-[4/4.3] rounded-2xl overflow-hidden bg-gradient-to-b from-[#040812] via-[#081226] to-[#040914] border-2 border-slate-800 shadow-2xl flex items-center justify-center group select-none cursor-pointer"
          style={{
            transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
            transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.45s ease-out',
            transformStyle: 'preserve-3d',
          }}
        >
          
          {/* 3D Holographic Dynamic Sheen Highlight */}
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-30"
            style={{
              background: isHovered
                ? `radial-gradient(circle at ${(tilt.y + 10) * 5}% ${(-tilt.x + 10) * 5}%, rgba(6,182,212,0.2) 0%, transparent 60%)`
                : 'radial-gradient(circle at center, rgba(6,182,212,0.08) 0%, transparent 70%)',
            }}
          />

          {/* Futuristic Cyber-Grid Background */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* 4D Biometric Rotating Holographic Radar Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-75">
            <svg className="w-[92%] h-[92%] animate-[spin_30s_linear_infinite]" viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="185" stroke="rgba(56, 189, 248, 0.22)" strokeWidth="1" strokeDasharray="6 12" fill="none" />
              <circle cx="200" cy="200" r="162" stroke="rgba(59, 130, 246, 0.28)" strokeWidth="1.5" strokeDasharray="30 20 6 20" fill="none" />
            </svg>
            <svg className="w-[82%] h-[82%] absolute animate-[spin_18s_linear_infinite_reverse]" viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="145" stroke="rgba(6, 182, 212, 0.35)" strokeWidth="1.5" strokeDasharray="14 42" fill="none" />
              <circle cx="200" cy="200" r="126" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="1" strokeDasharray="4 8" fill="none" />
            </svg>
          </div>

          {/* 4D CHUẨN ẢNH THẺ QUỐC TẾ & VIỆT NAM (ÁO SƠ MI TRẮNG, PHÔNG XANH, LƯỚI SINH TRẮC HỌC 4D) */}
          <div 
            className="relative w-[78%] h-[80%] rounded-[34px] overflow-hidden flex items-center justify-center bg-slate-950 border border-cyan-500/35 shadow-[0_0_35px_rgba(6,182,212,0.25)] z-10 transition-transform duration-500"
            style={{
              transform: 'translateZ(15px)',
            }}
          >
            {/* Ảnh Thẻ Chuẩn 4D Biometric */}
            <img 
              src="/id_photo_4d_blue.jpg" 
              alt="Ảnh thẻ chuẩn nhận diện sinh trắc học 4D PixaID" 
              className="w-full h-full object-cover scale-[1.03] transition-transform duration-700 group-hover:scale-[1.06]" 
            />

            {/* Subtle Vignette Frame */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#040812]/50 via-transparent to-[#040812]/20 pointer-events-none"></div>

            {/* 4D Temporal Liveness Pulse Ripple */}
            {scanStatus === 'scanning' && (
              <div className="absolute top-[48%] left-[50%] w-14 h-14 -ml-7 -mt-7 rounded-full border-2 border-cyan-400/70 animate-ping pointer-events-none opacity-40"></div>
            )}

            {/* Scanning Laser Beam (Pure Volumetric 4D Holographic Sweep, NO TEXT) */}
            {scanStatus === 'scanning' && (
              <div className="absolute left-0 right-0 h-[46%] bg-gradient-to-b from-transparent via-cyan-400/25 to-blue-500/40 border-b-2 border-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.85)] animate-[scan_2.4s_ease-in-out_infinite] z-20 pointer-events-none"></div>
            )}

            {/* 4D Biometric Landmark Nodes (Pure Visual Points, NO TEXT) */}
            <div className="absolute inset-0 pointer-events-none z-10">
              {/* Forehead Node */}
              <span className="absolute top-[22%] left-[50%] -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_cyan] animate-ping"></span>

              {/* Left Eye Node */}
              <span className="absolute top-[38%] left-[34%] w-2.5 h-2.5 rounded-full border border-emerald-400 bg-emerald-400/60 shadow-[0_0_8px_#10B981] animate-pulse"></span>

              {/* Right Eye Node */}
              <span className="absolute top-[38%] right-[34%] w-2.5 h-2.5 rounded-full border border-emerald-400 bg-emerald-400/60 shadow-[0_0_8px_#10B981] animate-pulse"></span>

              {/* Nose Tip Node */}
              <span className="absolute top-[52%] left-[50%] -translate-x-1/2 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_#3B82F6]"></span>

              {/* Mouth Alignment Segment */}
              <div className="absolute top-[65%] left-[44%] right-[44%] h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_8px_cyan]"></div>
            </div>

            {/* Verified Holographic State (Pure Glowing Checkmark, NO CLUTTER TEXT) */}
            {scanStatus === 'success' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.85 }} 
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-emerald-950/20 backdrop-blur-[0.5px] flex items-center justify-center z-20 pointer-events-none"
              >
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-[0_0_35px_rgba(16,185,129,0.9)] text-white border-2 border-white/80">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
              </motion.div>
            )}
          </div>

          {/* 4 Viewfinder Bracket Corners */}
          <div className="absolute top-3.5 left-3.5 w-6 h-6 border-t-[3px] border-l-[3px] border-cyan-400 rounded-tl-xl pointer-events-none shadow-[0_0_10px_rgba(6,182,212,0.6)]"></div>
          <div className="absolute top-3.5 right-3.5 w-6 h-6 border-t-[3px] border-r-[3px] border-cyan-400 rounded-tr-xl pointer-events-none shadow-[0_0_10px_rgba(6,182,212,0.6)]"></div>
          <div className="absolute bottom-3.5 left-3.5 w-6 h-6 border-b-[3px] border-l-[3px] border-cyan-400 rounded-bl-xl pointer-events-none shadow-[0_0_10px_rgba(6,182,212,0.6)]"></div>
          <div className="absolute bottom-3.5 right-3.5 w-6 h-6 border-b-[3px] border-r-[3px] border-cyan-400 rounded-br-xl pointer-events-none shadow-[0_0_10px_rgba(6,182,212,0.6)]"></div>

          {/* Oval Face Guide Mask Line */}
          <div className="absolute inset-7 rounded-[46%] border-2 border-dashed border-cyan-400/35 pointer-events-none"></div>

          {/* Live HUD Bottom Diagnostics Bar */}
          <div className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-cyan-500/25 flex items-center justify-between text-[11px] text-white/95 z-30 shadow-lg">
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${scanStatus === 'success' ? 'bg-emerald-400' : 'bg-cyan-400 animate-pulse'}`}></span>
              <span className="font-mono text-[10.5px]">
                {scanStatus === 'scanning' ? 'Ánh sáng: 98%' : 'Tỷ lệ: 78% (Đạt)'}
              </span>
            </div>
            <span className="text-white/25">|</span>
            <div className="font-mono text-cyan-300 text-[10.5px]">CHECK: OK</div>
            <span className="text-white/25">|</span>
            <div className="font-mono text-[10.5px]">
              {scanStatus === 'scanning' ? 'Đang phân tích' : 'Góc nhìn: 90°'}
            </div>
          </div>
        </div>

        {/* Viewfinder Footer: Toggle Button + Direct CTA */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setScanStatus((prev) => (prev === 'scanning' ? 'success' : 'scanning'))}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 hover:text-blue-600 transition-colors py-1.5 px-3 rounded-xl border border-slate-200/80"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>{scanStatus === 'scanning' ? 'Xem kết quả đạt' : 'Mô phỏng lại'}</span>
          </button>

          <Link
            to="/upload"
            className="inline-flex items-center gap-2 px-4.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold text-[13px] shadow-sm shadow-blue-500/25 transition-all"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Xác thực ngay</span>
          </Link>
        </div>

        {/* Subtle Tip Callout */}
        <div className="mt-3 py-2.5 px-3 rounded-xl bg-amber-50/80 border border-amber-200/80 max-md:bg-blue-50/80 max-md:border-blue-200/80 flex items-center gap-2 text-[12px] text-amber-950 max-md:text-slate-800">
          <Sun className="w-3.5 h-3.5 text-amber-600 max-md:text-[#1646E8] shrink-0" />
          <span className="leading-tight font-medium">Mẹo: Tăng độ sáng màn hình & lau sạch camera để AI nhận diện nhanh nhất.</span>
        </div>

      </div>
    </div>
  );
}
