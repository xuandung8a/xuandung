import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Phone, X } from 'lucide-react';

const PHONE = '0353102003';
const GRADIENT = 'linear-gradient(135deg, #1646E8 0%, #8B5CF6 100%)';

/**
 * Nút "Liên hệ" nổi bên phải màn hình (điện thoại và máy tính).
 * Bấm vào mở bảng Zalo, số điện thoại và TikTok; bấm lần nữa (hoặc ra ngoài) để đóng.
 * Khi thanh "Tạo ảnh miễn phí" cố định ở đáy hiện ra (trang chủ) thì nút nâng lên trên thanh.
 */
export function FloatingContactButton() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // đổi trang thì đóng bảng
  useEffect(() => setOpen(false), [pathname]);

  // bấm ra ngoài hoặc nhấn Esc thì đóng
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (pathname === '/lien-he') return null;

  const row = 'flex items-center gap-4 px-3 py-2.5 text-[16px] text-slate-700 active:bg-slate-50';
  const dot = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white';

  return (
    <div
      ref={rootRef}
      className="fixed right-3 bottom-4 z-[45] flex flex-col items-end transition-[bottom] duration-200 max-md:[html[data-sticky-cta]_&]:bottom-[92px] md:right-6 md:bottom-6"
    >
      {open && (
        <div className="relative mb-3 w-[230px] rounded-xl bg-white p-1.5 shadow-[0_8px_30px_rgba(15,23,42,0.18)]">
          <a href={`https://zalo.me/${PHONE}`} target="_blank" rel="noopener noreferrer" className={row}>
            <span className={`${dot} text-[11px] font-black`} style={{ background: GRADIENT }}>Zalo</span>
            Zalo chat
          </a>
          <a href={`tel:${PHONE}`} className={row}>
            <span className={dot} style={{ background: GRADIENT }}>
              <Phone className="h-5 w-5" strokeWidth={2.2} aria-hidden />
            </span>
            {PHONE}
          </a>
          <a href="https://tiktok.com/" target="_blank" rel="noopener noreferrer" className={row}>
            <span className={dot} style={{ background: GRADIENT }}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </span>
            TikTok
          </a>
          {/* mũi nhọn chỉ xuống nút */}
          <span className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 bg-white" aria-hidden />
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Đóng liên hệ' : 'Liên hệ'}
        aria-expanded={open}
        className="flex h-[60px] w-[60px] flex-col items-center justify-center rounded-full text-white shadow-[0_6px_16px_rgba(22,70,232,0.28)] transition-transform active:scale-95"
        style={{ background: GRADIENT }}
      >
        {open ? (
          <X className="h-6 w-6" strokeWidth={2.6} aria-hidden />
        ) : (
          <>
            <svg viewBox="0 0 24 24" className="mb-0.5 h-[22px] w-[22px] fill-white" aria-hidden>
              <path d="M20 2H8c-1.1 0-2 .9-2 2v2h8c1.1 0 2 .9 2 2v8h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
              <path d="M16 10H4c-1.1 0-2 .9-2 2v10l4-4h10c1.1 0 2-.9 2-2v-6c0-1.1-.9-2-2-2z" />
            </svg>
            <span className="text-[11px] font-bold leading-none">Liên hệ</span>
          </>
        )}
      </button>
    </div>
  );
}
