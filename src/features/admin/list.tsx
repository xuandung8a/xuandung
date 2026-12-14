/** Danh sách phân trang phía máy chủ: ô tìm có chờ gõ xong, đổi bộ lọc thì về trang 1, bỏ qua kết quả của lần hỏi cũ. */
import { useEffect, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../../lib/backend';

export const PAGE_SIZE = 20;

export function useDebounced<T>(value: T, ms = 300) {
  const [out, setOut] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setOut(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return out;
}

export interface Page<T> {
  items: T[];
  total: number;
  /** tổng hợp theo bộ lọc, nếu API trả về */
  summary?: Record<string, number>;
}

export function useServerList<T>(path: string, params: Record<string, string>, size = PAGE_SIZE) {
  const key = JSON.stringify(params);
  const [at, setAt] = useState({ key, page: 1 });
  const page = at.key === key ? at.page : 1;
  const [tick, setTick] = useState(0);
  const [state, setState] = useState<{
    data: Page<T> | null;
    error: string | null;
    loading: boolean;
  }>({ data: null, error: null, loading: true });

  useEffect(() => {
    let old = false;
    setState((s) => ({ ...s, loading: true }));
    const qs = new URLSearchParams({
      ...params,
      page: String(page),
      size: String(size),
    });
    api<Page<T>>(`${path}?${qs}`)
      .then((data) => !old && setState({ data, error: null, loading: false }))
      .catch((e: Error) => !old && setState((s) => ({ ...s, error: e.message, loading: false })));
    return () => {
      old = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `key` đã mã hóa `params`
  }, [path, key, page, tick, size]);

  return {
    ...state,
    page,
    setPage: (p: number) => setAt({ key, page: p }),
    reload: () => setTick((t) => t + 1),
  };
}

export function Pager({ page, total, onPage, size = PAGE_SIZE }: { page: number; total: number; onPage: (p: number) => void; size?: number }) {
  const pages = Math.max(1, Math.ceil(total / size));
  const from = total ? (page - 1) * size + 1 : 0;
  const to = Math.min(total, page * size);
  // luôn hiện trang đầu, trang cuối và hai bên trang đang xem; chỗ bỏ qua ghi dấu …
  const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  const step =
    'inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-[color:var(--ad-border,#e2e8f0)] bg-white px-2 text-sm font-medium text-[color:var(--ad-fg2,#334155)] hover:bg-[var(--ad-accent,#f1f5f9)] disabled:opacity-40 disabled:hover:bg-white';
  const current = 'inline-flex h-8 min-w-8 items-center justify-center rounded-md border border-transparent bg-[var(--ad-primary,#1d8fe1)] px-2 text-sm font-semibold text-white';
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[color:var(--ad-muted,#64748b)]">
      <span>
        Hiển thị {from}–{to} trong {total.toLocaleString('vi-VN')}
      </span>
      <nav aria-label="Phân trang" className="flex items-center gap-1.5">
        <button type="button" aria-label="Trang trước" className={step} disabled={page <= 1} onClick={() => onPage(page - 1)}>
          <ChevronLeft className="h-4 w-4" />
        </button>
        {numbers.map((n, i) => (
          <span key={n} className="flex items-center gap-1.5">
            {i > 0 && n - numbers[i - 1] > 1 && <span aria-hidden>…</span>}
            <button type="button" aria-label={`Trang ${n}`} aria-current={n === page ? 'page' : undefined} className={n === page ? current : step} onClick={() => onPage(n)}>
              {n}
            </button>
          </span>
        ))}
        <button type="button" aria-label="Trang sau" className={step} disabled={page >= pages} onClick={() => onPage(page + 1)}>
          <ChevronRight className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}

/** Khối hiện đúng một trạng thái: đang tải, lỗi, trống hoặc nội dung. */
export function ListState<T>({ loading, error, data, empty, children }: { loading: boolean; error: string | null; data: Page<T> | null; empty: string; children: (page: Page<T>) => ReactNode }) {
  if (error)
    return (
      <p role="alert" className="my-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
        {error}
      </p>
    );
  if (!data) return <p className="py-10 text-center text-sm text-[color:var(--ad-muted,#64748b)]">Đang tải...</p>;
  if (!data.items.length) return <p className="py-10 text-center text-sm text-[color:var(--ad-muted,#64748b)]">{loading ? 'Đang tải...' : empty}</p>;
  return <div className={loading ? 'opacity-60 transition-opacity' : ''}>{children(data)}</div>;
}
