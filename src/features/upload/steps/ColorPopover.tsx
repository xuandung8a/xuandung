import { useEffect, useRef, useState } from 'react';
import { Pipette } from 'lucide-react';

type Hsv = { h: number; s: number; v: number };
type EyeDropperCtor = new () => { open: () => Promise<{ sRGBHex: string }> };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

function toHex({ h, s, v }: Hsv) {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round(255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1))))
      .toString(16)
      .padStart(2, '0');
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`.toUpperCase();
}

function toHsv(hex: string): Hsv {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s: max ? d / max : 0, v: max };
}

/** Bảng chọn màu gọn, thay cho bảng màu của trình duyệt (không chỉnh cỡ được). */
export function ColorPopover({ value, onChange, onClose }: { value: string; onChange: (hex: string) => void; onClose: () => void }) {
  const [hsv, setHsv] = useState(() => toHsv(value));
  const box = useRef<HTMLDivElement>(null);
  const Dropper = (window as { EyeDropper?: EyeDropperCtor }).EyeDropper;

  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    // bấm ra ngoài ô màu hoặc nhấn Esc thì đóng
    const down = (e: PointerEvent) => {
      if (!box.current?.parentElement?.contains(e.target as Node)) closeRef.current();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
    };
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('keydown', key);
    };
  }, []);

  const pick = (next: Hsv) => {
    setHsv(next);
    onChange(toHex(next));
  };
  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pick({ h: hsv.h, s: clamp((e.clientX - r.left) / r.width), v: 1 - clamp((e.clientY - r.top) / r.height) });
  };
  const fromKey = (e: React.KeyboardEvent) => {
    const step: Record<string, [number, number]> = { ArrowLeft: [-0.04, 0], ArrowRight: [0.04, 0], ArrowUp: [0, 0.04], ArrowDown: [0, -0.04] };
    const d = step[e.key];
    if (!d) return;
    e.preventDefault();
    pick({ h: hsv.h, s: clamp(hsv.s + d[0]), v: clamp(hsv.v + d[1]) });
  };
  const color = toHex(hsv);

  return (
    <div ref={box} role="dialog" aria-label="Chọn màu nền tùy ý" className="absolute left-0 top-full z-20 mt-1.5 w-[184px] rounded-[8px] border border-slate-200 bg-white p-2 text-left shadow-lg">
      <div
        role="slider"
        tabIndex={0}
        aria-label="Độ đậm và độ sáng"
        aria-valuenow={Math.round(hsv.s * 100)}
        aria-valuetext={color}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) fromPointer(e);
        }}
        onKeyDown={fromKey}
        className="relative h-[92px] cursor-crosshair touch-none rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h} 100% 50%))` }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.45)]"
          style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: color }}
        />
      </div>
      <div className="mt-2 flex items-center gap-2">
        {Dropper && (
          <button
            type="button"
            aria-label="Lấy màu trên màn hình"
            title="Lấy màu trên màn hình"
            onClick={() => {
              new Dropper()
                .open()
                .then((r) => pick(toHsv(r.sRGBHex)))
                .catch(() => {});
            }}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <Pipette aria-hidden className="h-4 w-4" />
          </button>
        )}
        <span aria-hidden className="h-6 w-6 shrink-0 rounded-[4px] border border-slate-300" style={{ background: color }} />
        <input
          type="range"
          min={0}
          max={359}
          value={Math.round(hsv.h)}
          aria-label="Sắc màu"
          // màu xám/trắng không đổi khi kéo sắc, nên đẩy lên mức nhìn thấy được
          onChange={(e) => pick({ h: Number(e.target.value), s: hsv.s < 0.05 ? 0.6 : hsv.s, v: hsv.v < 0.2 ? 0.9 : hsv.v })}
          className="h-2 min-w-0 flex-1 cursor-pointer appearance-none rounded-[4px] [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-2 [&::-moz-range-thumb]:rounded-[2px] [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[2px] [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-slate-500 [&::-webkit-slider-thumb]:bg-white"
          style={{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
        />
      </div>
    </div>
  );
}
