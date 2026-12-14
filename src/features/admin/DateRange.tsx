/** Bộ chọn khoảng ngày trên thanh đầu trang, dùng chung cho các màn quản trị. */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendarDays } from 'lucide-react';
import { DAY, dayKey, field } from '../dashboard/ui';
import { RANGES } from '../dashboard/Overview';

/** initial = -1: có thêm lựa chọn "Mọi thời gian"; báo cáo truyền số ngày mặc định vì luôn cần một khoảng. */
export function useDateRange(initial = -1) {
  // days: -1 là mọi thời gian, 0 là khoảng tùy chọn
  const [days, setDays] = useState(initial);
  const [today] = useState(() => Date.now());
  const [custom, setCustom] = useState(() => ({ from: dayKey(Date.now() - 29 * DAY), to: dayKey(Date.now()) }));
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById('admin-header-slot')), []);

  /** tham số lọc danh sách; rỗng là không lọc */
  const range = days < 0 ? { from: '', to: '' } : days === 0 ? custom : { from: dayKey(today - (days - 1) * DAY), to: dayKey(today) };
  /** khoảng cho thẻ số liệu: chọn "mọi thời gian" thì lấy 30 ngày gần nhất */
  const stats = {
    from: range.from || dayKey(today - 29 * DAY),
    to: range.to || dayKey(today),
    label: days < 0 ? '30 ngày qua' : days === 0 ? 'khoảng đã chọn' : RANGES.find(([, d]) => d === days)![0],
  };
  const picker =
    slot &&
    createPortal(
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative flex items-center">
          <span className="sr-only">Khoảng thời gian</span>
          <CalendarDays className="pointer-events-none absolute left-2.5 h-4 w-4 text-[color:var(--ad-muted,#64748b)]" aria-hidden />
          <select className={`${field} !w-auto !pl-8`} value={days} onChange={(e) => setDays(Number(e.target.value))}>
            {initial < 0 && <option value={-1}>Mọi thời gian</option>}
            {RANGES.map(([text, d]) => (
              <option key={d} value={d}>
                {text}
              </option>
            ))}
          </select>
        </label>
        {days === 0 && (
          <>
            <input
              type="date"
              aria-label="Từ ngày"
              className={`${field} !w-auto`}
              value={custom.from}
              max={dayKey(today)}
              onChange={(e) => e.target.value && setCustom({ from: e.target.value, to: custom.to < e.target.value ? e.target.value : custom.to })}
            />
            <input
              type="date"
              aria-label="Đến ngày"
              className={`${field} !w-auto`}
              value={custom.to}
              min={custom.from}
              max={dayKey(today)}
              onChange={(e) => e.target.value && setCustom({ ...custom, to: e.target.value })}
            />
          </>
        )}
      </div>,
      slot,
    );
  return { range, stats, picker };
}
