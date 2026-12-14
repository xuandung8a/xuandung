/**
 * Gọi backend của PixaID (thư mục server/). Không đặt VITE_BACKEND=1 thì web chạy như cũ và không gửi gì đi.
 * Quyền được kiểm ở backend; giao diện chỉ ẩn/hiện cho tiện.
 */
import { useEffect, useState } from 'react';

export const backendReady = import.meta.env.VITE_BACKEND === '1';

/** Gọi /api, ném lỗi kèm câu báo của máy chủ. `body` là FormData hoặc đối tượng gửi dạng JSON. */
export async function api<T = unknown>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const form = body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    method,
    headers: body && !form ? { 'Content-Type': 'application/json' } : undefined,
    body: form ? body : body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error ?? 'Không kết nối được máy chủ.');
  return data as T;
}

export type Role = 'user' | 'staff' | 'support' | 'admin' | 'super_admin';
export interface User {
  id: string;
  email: string;
  role: Role;
  /** quyền dạng "module.hành động" do máy chủ trả về; chỉ để ẩn/hiện giao diện, quyền thật nằm ở backend */
  perms?: string[];
}
/** Vai trò vào được trang quản trị */
export const ADMIN_ROLES: Role[] = ['support', 'admin', 'super_admin'];
export const canDo = (user: Pick<User, 'role' | 'perms'> | null | undefined, perm: string) => !!user && (user.role === 'super_admin' || !!user.perms?.includes(perm));

const CHANGED = 'pixaid-auth';
const changed = () => window.dispatchEvent(new Event(CHANGED));

export async function signIn(email: string, password: string) {
  const user = await api<User>('/auth/login', 'POST', { email, password });
  changed();
  return user;
}
export async function signUp(name: string, email: string, password: string) {
  const user = await api<User>('/auth/register', 'POST', { name, email, password });
  changed();
  return user;
}
export async function signOut() {
  await api('/auth/logout', 'POST', {});
  changed();
}

export function useAccount() {
  const [account, setAccount] = useState<{ loading: boolean; user: User | null }>({ loading: backendReady, user: null });
  useEffect(() => {
    if (!backendReady) return;
    let alive = true;
    const load = () =>
      void api<User | null>('/auth/me')
        .catch(() => null)
        .then((user) => alive && setAccount({ loading: false, user }));
    load();
    window.addEventListener(CHANGED, load);
    return () => {
      alive = false;
      window.removeEventListener(CHANGED, load);
    };
  }, []);
  return account;
}

/* ---------- báo kết quả xử lý ảnh (chỉ kết quả và thời gian, không gửi ảnh) ---------- */
export interface AiRun {
  outcome: 'ok' | 'fallback' | 'error';
  cause?: 'ai_unavailable' | 'no_cutout' | 'exception';
  durationMs: number;
  engine: string;
  docName: string;
  sizeLabel: string;
}
export function reportAiRun(run: AiRun) {
  if (!backendReady) return;
  void api('/ai-runs', 'POST', run).catch(() => {});
}

/* ---------- đếm lượt truy cập và lượt tạo ảnh ---------- */
/** Ghi một sự kiện ẩn danh. `once` giới hạn một lần mỗi ngày trên trình duyệt này. Lỗi thì bỏ qua. */
export function track(kind: 'visit' | 'photo_created' | 'photo_saved' | 'saved_file' | 'saved_print', once = false) {
  if (!backendReady) return;
  try {
    const mark = `pixaid-${kind}-day`;
    const today = new Date().toDateString();
    if (once && localStorage.getItem(mark) === today) return;
    localStorage.setItem(mark, today);
    let visitor = localStorage.getItem('pixaid-visitor');
    if (!visitor) localStorage.setItem('pixaid-visitor', (visitor = crypto.randomUUID()));
    void api('/events', 'POST', { kind, visitor }).catch(() => {});
  } catch {
    /* trình duyệt chặn lưu trữ thì không đếm */
  }
}
