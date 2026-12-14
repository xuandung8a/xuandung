import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Eraser, Hand, Paintbrush, Undo2 } from 'lucide-react';
import { applyStroke, withStrokes, type BrushMode, type Stroke } from './brush';
import { fillBg, type Box, type Pt } from './imageTools';

type Tool = BrushMode | 'move';

interface Props {
  /** ảnh đã tách nền đang xem (chưa gồm nét sửa) */
  cut: HTMLCanvasElement;
  original: HTMLCanvasElement;
  /** vùng ảnh gốc đang nằm trong khung ảnh thẻ */
  view: Box;
  bgColor: string;
  enhance: { brightness: number; contrast: number } | null;
  initial: Stroke[];
  onCancel: () => void;
  onDone: (strokes: Stroke[]) => void;
}

const VIEW_W = 720;
const TOOLS = [
  { id: 'erase', label: 'Xóa', Icon: Eraser },
  { id: 'restore', label: 'Khôi phục', Icon: Paintbrush },
  { id: 'move', label: 'Di chuyển', Icon: Hand },
] as const;

export function BrushEditor({ cut, original, view, bgColor, enhance, initial, onCancel, onDone }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const workRef = useRef<HTMLCanvasElement | null>(null);
  const live = useRef<Stroke | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>(initial);
  const [tool, setTool] = useState<Tool>('erase');
  const [size, setSize] = useState(22); // bán kính cọ tính trên màn hình
  const [zoom, setZoom] = useState(1);
  const [cursor, setCursor] = useState<Pt | null>(null);
  const viewH = Math.round((VIEW_W * view.h) / view.w);

  const paint = useCallback(() => {
    const cv = canvasRef.current;
    const work = workRef.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !work || !ctx) return;
    fillBg(ctx, bgColor, cv.width, cv.height);
    const draw = (img: HTMLCanvasElement) => ctx.drawImage(img, view.x, view.y, view.w, view.h, 0, 0, cv.width, cv.height);
    // đang khôi phục thì hiện mờ ảnh gốc để biết chỗ nào lấy lại được
    if (tool === 'restore') {
      ctx.globalAlpha = 0.35;
      draw(original);
      ctx.globalAlpha = 1;
    }
    if (enhance) ctx.filter = `brightness(${enhance.brightness}) contrast(${enhance.contrast})`;
    draw(work);
    ctx.filter = 'none';
  }, [bgColor, enhance, original, tool, view]);

  useEffect(() => {
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  }, []);

  // dựng lại từ đầu mỗi khi danh sách nét đổi (xong một nét, hoàn tác, xóa hết)
  useEffect(() => {
    workRef.current = withStrokes(cut, original, strokes);
    paint();
  }, [cut, original, strokes, paint]);

  const toSource = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    const fy = (e.clientY - r.top) / r.height;
    return { point: { x: view.x + fx * view.w, y: view.y + fy * view.h }, radius: (size / r.width) * view.w, screen: { x: fx, y: fy } };
  };

  const draw = (points: Pt[], radius: number, mode: BrushMode) => {
    const ctx = workRef.current?.getContext('2d');
    if (ctx) applyStroke(ctx, original, { mode, radius, points });
    paint();
  };

  const down = (e: PointerEvent<HTMLCanvasElement>) => {
    if (tool === 'move' || e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId); // giữ nét khi kéo ra ngoài khung
    } catch {
      /* vài trình duyệt không cho giữ con trỏ */
    }
    const { point, radius } = toSource(e);
    live.current = { mode: tool, radius, points: [point] };
    draw([point], radius, tool);
  };
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    const { point, screen } = toSource(e);
    setCursor(screen);
    const s = live.current;
    if (!s) return;
    const last = s.points[s.points.length - 1];
    s.points.push(point);
    draw([last, point], s.radius, s.mode);
  };
  const up = () => {
    const s = live.current;
    if (!s) return;
    live.current = null;
    setStrokes((list) => [...list, s]);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Sửa nền bằng cọ"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      className="m-auto flex max-h-[100dvh] w-[min(560px,100vw)] flex-col gap-3 overflow-hidden rounded-2xl bg-white p-4 text-[#0F1B26] backdrop:bg-black/80"
    >
      <div>
        <h2 className="text-[16px] font-semibold">Sửa nền bằng cọ</h2>
        <p className="mt-0.5 text-[12.5px] leading-snug text-slate-600">Xóa: quét lên chỗ còn dính nền. Khôi phục: quét lại chỗ tóc, vai bị cắt mất.</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {TOOLS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={tool === id}
            onClick={() => setTool(id)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-[8px] border px-3 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-[#5146D9] ${tool === id ? 'border-[#5146D9] bg-[#5146D9] text-white' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'}`}
          >
            <Icon className="h-4 w-4" aria-hidden /> {label}
          </button>
        ))}
        <button
          type="button"
          disabled={!strokes.length}
          onClick={() => setStrokes((list) => list.slice(0, -1))}
          className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-slate-300 bg-white px-3 text-[13px] font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
        >
          <Undo2 className="h-4 w-4" aria-hidden /> Hoàn tác
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 text-[12.5px] text-slate-700">
        <label className="flex items-center gap-2">
          <span className="shrink-0">Cỡ cọ</span>
          <input type="range" min={5} max={60} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full accent-[#5146D9]" />
        </label>
        <label className="flex items-center gap-2">
          <span className="shrink-0">Phóng to</span>
          <input type="range" min={1} max={4} step={0.25} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-[#5146D9]" />
        </label>
      </div>

      <div className="min-h-0 flex-1 overflow-auto rounded-lg border border-slate-300 bg-slate-100">
        {/* khung ảnh: bề ngang vừa chiều cao còn lại của màn hình, nhân với mức phóng */}
        <div className="relative mx-auto" style={{ width: `calc(min(100%, max(280px, 100dvh - 300px) * ${view.w / view.h}) * ${zoom})` }}>
          <canvas
            ref={canvasRef}
            width={VIEW_W}
            height={viewH}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onPointerLeave={() => setCursor(null)}
            className={`block h-auto w-full select-none ${tool === 'move' ? 'cursor-grab' : 'cursor-crosshair touch-none'}`}
            aria-label="Ảnh đang sửa"
          />
          {cursor && tool !== 'move' && (
            <span
              aria-hidden
              className="pointer-events-none absolute rounded-full border-2 border-[#5146D9] shadow-[0_0_0_1px_#fff]"
              style={{ width: size * 2, height: size * 2, left: `${cursor.x * 100}%`, top: `${cursor.y * 100}%`, transform: 'translate(-50%, -50%)' }}
            />
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button type="button" disabled={!strokes.length} onClick={() => setStrokes([])} className="h-10 rounded-[8px] px-2 text-[13px] font-semibold text-slate-600 underline-offset-4 hover:underline disabled:opacity-40">
          Bỏ hết nét sửa
        </button>
        <div className="flex gap-2">
          <button type="button" onClick={onCancel} className="h-10 rounded-[8px] border border-slate-300 bg-white px-4 text-[13px] font-semibold text-slate-700 hover:bg-slate-50">
            Hủy
          </button>
          <button type="button" onClick={() => onDone(strokes)} className="h-10 rounded-[8px] bg-[#5146D9] px-5 text-[13px] font-semibold text-white hover:bg-[#463BC6]">
            Xong
          </button>
        </div>
      </div>
    </dialog>
  );
}
