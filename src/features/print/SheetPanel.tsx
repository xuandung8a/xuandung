import { useEffect, useRef } from 'react';
import { renderSheet } from './export';
import type { SheetPlan, SheetSettings } from './layout.ts';
import { PAPER_SIZES, type PrintSize } from './sizes.ts';

interface Props {
  /** ảnh thẻ đã dựng đúng khổ, chính là ảnh sẽ được in */
  photo: HTMLCanvasElement | null;
  size: PrintSize;
  plan: SheetPlan;
  value: SheetSettings;
  onChange: (v: SheetSettings) => void;
}

export function SheetPanel({ photo, size, plan, value, onChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const count = plan.slots.length;

  // xem trước đúng tờ sẽ tải về, màn hình chỉ thu nhỏ khi hiển thị
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv || !photo || !count) return;
    const sheet = renderSheet(photo, plan, value.guides);
    // thu nhỏ có làm mịn để vạch cắt 1 điểm ảnh không bị mất lác đác trên màn hình
    cv.width = Math.round(sheet.width / 2);
    cv.height = Math.round(sheet.height / 2);
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sheet, 0, 0, cv.width, cv.height);
  }, [photo, plan, value.guides, count]);

  const select = (label: string, key: 'gapMm' | 'marginMm', options: number[]) => (
    <label className="flex items-center gap-2">
      {label}
      <select value={value[key]} onChange={(e) => onChange({ ...value, [key]: Number(e.target.value) })} className="h-9 rounded-lg border border-slate-300 bg-white px-2 text-[14px]">
        {options.map((mm) => (
          <option key={mm} value={mm}>
            {mm} mm
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 max-md:mt-0 max-md:border-0 max-md:bg-transparent max-md:p-0">
      <div className="hidden flex-wrap items-center gap-x-5 gap-y-3 text-[14px] text-slate-700">
        {select('Khoảng cách ảnh', 'gapMm', [0, 1, 2, 3, 5])}
        {select('Lề cắt', 'marginMm', [0, 3, 5, 8])}
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={value.guides} onChange={(e) => onChange({ ...value, guides: e.target.checked })} className="h-4 w-4 accent-[#E5497B]" />
          Vạch cắt
        </label>
      </div>

      {count ? (
        <>
          <p className="mt-3 text-[14px] font-semibold text-slate-900 hidden" role="status">
            {count} ảnh {size.label} trên giấy {PAPER_SIZES.p10x15.label} ({plan.orientation === 'portrait' ? 'dọc' : 'ngang'}) · {plan.widthPx}×{plan.heightPx} px
          </p>
          <canvas ref={canvasRef} role="img" aria-label={`Xem trước tờ in ${count} ảnh`} className={`mx-auto mt-3 block h-auto w-full border border-slate-300 shadow-sm ${plan.orientation === 'portrait' ? 'max-w-[300px]' : 'max-w-[440px]'}`} />
          <p className="mt-3 text-[13px] leading-snug text-slate-600">
            Khi in, chọn giấy 10×15 cm và in đúng kích thước thật (100%), tắt “vừa khung giấy”. Chế độ in tràn viền có thể phóng nhẹ làm ảnh lệch khổ.
          </p>
        </>
      ) : (
        <p className="mt-3 text-[14px] text-amber-800" role="status">
          Khổ {size.label} không xếp vừa tờ 10×15 cm với lề và khoảng cách đang chọn.
        </p>
      )}
    </div>
  );
}
