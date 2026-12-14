/** Thông báo nhỏ góc dưới phải. Gọi `toast('...')` từ bất kỳ đâu trong trang admin; `<Toaster />` đặt một lần ở khung trang. */
import { useEffect, useState } from 'react';

type Item = { id: number; text: string; tone: 'ok' | 'err' };
const listeners = new Set<(item: Item) => void>();
let counter = 0;

export const toast = (text: string, tone: Item['tone'] = 'ok') => listeners.forEach((l) => l({ id: ++counter, text, tone }));

export function Toaster() {
  const [items, setItems] = useState<Item[]>([]);
  useEffect(() => {
    const add = (item: Item) => {
      setItems((all) => [...all, item]);
      setTimeout(() => setItems((all) => all.filter((x) => x.id !== item.id)), 4000);
    };
    listeners.add(add);
    return () => void listeners.delete(add);
  }, []);
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {items.map((i) => (
        <p
          key={i.id}
          role={i.tone === 'err' ? 'alert' : 'status'}
          className={`pointer-events-auto max-w-sm rounded-lg border bg-white px-4 py-3 text-sm shadow-lg ${i.tone === 'err' ? 'border-red-200 text-red-700' : 'border-[color:var(--ad-border,#e2e8f0)] text-[color:var(--ad-fg,#0f172a)]'}`}
        >
          {i.text}
        </p>
      ))}
    </div>
  );
}
