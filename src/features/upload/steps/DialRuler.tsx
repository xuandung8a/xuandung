import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

export type DialItem<K extends string> = readonly [K, string, React.ComponentType<{ strokeWidth?: number; 'aria-hidden'?: boolean }>];

const signed = (v: number) => (v > 0 ? `+${v}` : String(v));

/** Nút tròn viền xám như iPhone; mục đang chọn tô xám, vòng vàng cho biết mức đã chỉnh. */
function Dial({ id, pct, max, text, active, label, onClick, children }: { id: string; pct: number; max: number; text: string; active: boolean; label: string; onClick: () => void; children: React.ReactNode }) {
  const C = 2 * Math.PI * 28.5;
  return (
    <button
      type="button"
      onClick={onClick}
      data-dial={id}
      aria-pressed={active}
      aria-label={label}
      title={label}
      className="group flex shrink-0 basis-[calc((100%-32px)/5)] justify-center rounded-[12px] py-0.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-slate-900"
    >
      <span className={`relative flex aspect-square w-full max-w-[52px] items-center justify-center rounded-full transition-colors ${active ? 'bg-[#c9c9c9]' : 'bg-[#f5f5f5] group-hover:bg-[#ececec]'}`}>
      <svg viewBox="0 0 60 60" aria-hidden className="absolute inset-0 h-full w-full" style={{ transform: pct < 0 ? 'rotate(-90deg) scaleY(-1)' : 'rotate(-90deg)' }}>
        <circle cx="30" cy="30" r="28.5" fill="none" strokeWidth="2.5" stroke={active ? '#c9c9c9' : '#b5b5b5'} />
        {pct !== 0 && <circle cx="30" cy="30" r="28.5" fill="none" strokeWidth="2.5" strokeLinecap="round" stroke="#f0a800" strokeDasharray={`${(Math.min(Math.abs(pct), max) / max) * C} ${C}`} />}
      </svg>
      <span className="relative flex h-[46%] w-[46%] items-center justify-center text-[#161616] [&>svg]:h-full [&>svg]:w-full">
        {pct !== 0 && active ? <span className="text-[13px] font-semibold tabular-nums">{text}</span> : children}
      </span>
      </span>
    </button>
  );
}

/** Hàng nút tròn chọn mục và thước kéo để chỉnh mức, dùng chung cho Độ sáng và Làm đẹp. */
export function DialRuler<K extends string>({ items, values, min: minOf, max: maxOf, step = 1, stepPx = 8, format = signed, toggles, onChange }: {
  items: readonly DialItem<K>[];
  values: Record<K, number>;
  /** một số cho mọi mục, hoặc tính riêng theo mục */
  min: number | ((key: K) => number);
  max: number | ((key: K) => number);
  /** bước khi bấm phím mũi tên */
  step?: number;
  /** số điểm ảnh phải kéo cho một đơn vị */
  stepPx?: number;
  format?: (v: number, key: K) => string;
  /** mục bật/tắt: bấm nút để đổi, không có thước */
  toggles?: readonly K[];
  onChange: (key: K, value: number) => void;
}) {
  const [key, setKey] = useState<K>(items[0][0]);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const row = useRef<HTMLDivElement>(null);
  // chuột không cuộn ngang được nên cho kéo cả hàng nút; cảm ứng thì trình duyệt tự cuộn
  const pan = useRef({ x: 0, left: 0, down: false, moved: false });
  // đưa mục đang chọn vào giữa hàng như iPhone
  useEffect(() => {
    const box = row.current;
    const el = box?.querySelector<HTMLElement>(`[data-dial="${key}"]`);
    if (box && el) box.scrollTo({ left: el.offsetLeft - 2 * (el.clientWidth + 8), behavior: 'smooth' });
  }, [key]);
  const current = values[key];
  const min = typeof minOf === 'function' ? minOf(key) : minOf;
  const max = typeof maxOf === 'function' ? maxOf(key) : maxOf;
  const label = items.find(([id]) => id === key)![1];

  const set = (v: number) => {
    const next = Math.max(min, Math.min(max, Math.round(v)));
    if (next !== current) onChange(key, next);
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, start: current };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  // kéo thước sang trái thì giá trị tăng, giống iPhone
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) set(drag.current.start + (drag.current.x - e.clientX) / stepPx);
  };
  const up = () => {
    drag.current = null;
  };
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    const to = { ArrowRight: current + step, ArrowUp: current + step, ArrowLeft: current - step, ArrowDown: current - step, Home: min, End: max }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    set(to);
  };

  return (
    <div className="bg-white pt-1">
      <div
        ref={row}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') return;
          pan.current = { x: e.clientX, left: e.currentTarget.scrollLeft, down: true, moved: false };
        }}
        onPointerMove={(e) => {
          const g = pan.current;
          if (!g.down) return;
          if (!g.moved && Math.abs(e.clientX - g.x) < 5) return;
          if (!g.moved) e.currentTarget.setPointerCapture(e.pointerId);
          g.moved = true;
          e.currentTarget.scrollLeft = g.left - (e.clientX - g.x);
        }}
        onPointerUp={() => (pan.current.down = false)}
        onPointerCancel={() => (pan.current.down = false)}
        onPointerLeave={() => {
          if (!pan.current.moved) pan.current.down = false;
        }}
        onClickCapture={(e) => {
          // vừa kéo xong thì không tính là bấm chọn
          if (pan.current.moved) e.stopPropagation();
          pan.current.moved = false;
        }}
        onWheel={(e) => {
          e.currentTarget.scrollLeft += e.deltaY;
        }}
        className={`relative flex cursor-grab gap-2 overflow-x-auto select-none [scrollbar-width:none] active:cursor-grabbing ${items.length <= 5 ? 'justify-center' : ''}`}
      >
        {items.map(([id, name, Icon]) => (
          <Dial key={id} id={id} pct={values[id]} max={typeof maxOf === 'function' ? maxOf(id) : maxOf} text={format(values[id], id)} active={key === id} label={name} onClick={() => {
            setKey(id);
            if (toggles?.includes(id)) onChange(id, values[id] ? 0 : 1);
          }}>
            <Icon strokeWidth={1.5} aria-hidden />
          </Dial>
        ))}
      </div>

      <div
        role="slider"
        hidden={toggles?.includes(key)}
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={current}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={keys}
        onDoubleClick={() => set(0)}
        className="relative mt-3 h-10 cursor-ew-resize touch-none select-none rounded-[8px] focus-visible:outline-2 focus-visible:outline-slate-900"
      >
        {/* vạch thước lặp vô hạn nên luôn kín chiều ngang; cứ mười vạch có một vạch đậm.
            Viết thẳng vào style để không phụ thuộc lớp CSS sinh tự động. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-1 h-3.5"
          style={{
            backgroundImage:
              'linear-gradient(to right, transparent 39px, #6e6e6e 39px, #6e6e6e 41px, transparent 41px), linear-gradient(to right, transparent 3px, #ababab 3px, #ababab 5px, transparent 5px)',
            backgroundSize: '80px 100%, 8px 100%',
            backgroundRepeat: 'repeat-x',
            backgroundPositionX: `calc(50% - ${current * stepPx}px), calc(50% - ${current * stepPx}px)`,
          }}
        />
        <span aria-hidden className="absolute bottom-1 left-1/2 h-8 w-[2.5px] -translate-x-1/2 bg-[#111]" />
      </div>
      <p className="mt-1.5 text-center text-[12px] font-medium text-slate-600" aria-hidden>
        {label}
        {(current !== 0 || toggles?.includes(key)) && <span className="ml-1.5 tabular-nums text-slate-900">{format(current, key)}</span>}
      </p>
    </div>
  );
}
