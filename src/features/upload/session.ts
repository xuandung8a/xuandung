/**
 * Giữ phiên làm ảnh đang dở để tải lại trang không phải làm lại từ đầu.
 * Ảnh chỉ nằm trong IndexedDB của trình duyệt này, gắn với tab đang mở, không gửi đi đâu.
 * Bản ghi bị xóa khi bỏ ảnh, làm ảnh mới, hoặc sau một ngày.
 */
import type { WorkData } from './wizard';

const DB = 'pixaid';
const STORE = 'wizard';
const ID_KEY = 'pixaid-session-id';
const MAX_AGE = 24 * 60 * 60 * 1000;

type CanvasKey = 'original' | 'restored' | 'cutout';
type StoredWork = Omit<WorkData, CanvasKey | 'dressed'> & Partial<Record<CanvasKey, Blob>> & { dressed: Record<string, Blob> };

export interface Session<S> {
  state: S;
  photo: Blob;
  work: WorkData;
}
interface Record_<S> {
  at: number;
  state: S;
  photo: Blob;
  work: StoredWork;
}

function tabId() {
  let id = sessionStorage.getItem(ID_KEY);
  if (!id) sessionStorage.setItem(ID_KEY, (id = `${Date.now()}-${Math.random().toString(36).slice(2)}`));
  return id;
}

function openDb() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, work: (s: IDBObjectStore) => IDBRequest<T>) {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = work(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

/** Xóa ảnh của các tab đã đóng từ lâu. */
async function purge() {
  const db = await openDb();
  const tx = db.transaction(STORE, 'readwrite');
  const cursor = tx.objectStore(STORE).openCursor();
  cursor.onsuccess = () => {
    const c = cursor.result;
    if (!c) return;
    if (Date.now() - (c.value as { at: number }).at > MAX_AGE) c.delete();
    c.continue();
  };
  tx.oncomplete = () => db.close();
}

// canvas sau khi xử lý không bị vẽ đè, nên mỗi tấm chỉ cần nén một lần
const encoded = new WeakMap<HTMLCanvasElement, Promise<Blob>>();
function toBlob(c: HTMLCanvasElement) {
  let job = encoded.get(c);
  if (!job) {
    job = new Promise<Blob>((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob'))), 'image/png'));
    encoded.set(c, job);
  }
  return job;
}

async function toCanvas(blob: Blob) {
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas');
  c.width = bmp.width;
  c.height = bmp.height;
  c.getContext('2d')!.drawImage(bmp, 0, 0);
  bmp.close();
  encoded.set(c, Promise.resolve(blob));
  return c;
}

const optional = <A, B>(v: A | null | undefined, f: (a: A) => Promise<B>) => (v ? f(v) : Promise.resolve(undefined));

async function encodeWork(w: WorkData): Promise<StoredWork> {
  const [original, restored, cutout] = await Promise.all([w.original, w.restored, w.cutout].map((c) => optional(c, toBlob)));
  const dressed = await Promise.all(Object.entries(w.dressed).map(async ([k, c]) => [k, await toBlob(c!)] as const));
  return { ...w, original, restored, cutout, dressed: Object.fromEntries(dressed) };
}

async function decodeWork(w: StoredWork): Promise<WorkData> {
  const [original, restored, cutout] = await Promise.all([w.original, w.restored, w.cutout].map((b) => optional(b, toCanvas)));
  const dressed = await Promise.all(Object.entries(w.dressed).map(async ([k, b]) => [k, await toCanvas(b)] as const));
  return { ...w, original: original ?? null, restored: restored ?? null, cutout: cutout ?? null, dressed: Object.fromEntries(dressed) };
}

// chỉ khôi phục khi chính trang tạo ảnh được tải lại (hoặc quay lại bằng nút Back);
// bấm vào "Tạo ảnh" từ trang khác vẫn bắt đầu mới như trước
function reloaded() {
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  return !!nav && (nav.type === 'reload' || nav.type === 'back_forward') && new URL(nav.name).pathname === location.pathname;
}

let fresh = true;
let pending: Promise<unknown> | undefined;
let latest = 0;

async function read<S>(): Promise<Session<S> | null> {
  try {
    await purge();
    const r = await run<Record_<S> | undefined>('readonly', (s) => s.get(tabId()));
    if (!r) return null;
    return { state: r.state, photo: r.photo, work: await decodeWork(r.work) };
  } catch {
    return null; // trình duyệt chặn lưu trữ hoặc bản ghi hỏng: làm như phiên mới
  }
}

export function openSession<S>(): Promise<Session<S> | null> {
  pending ??= fresh && reloaded() ? read<S>() : Promise.resolve(null);
  return pending as Promise<Session<S> | null>;
}

/** `data` null nghĩa là không còn ảnh nào để giữ. */
export async function saveSession<S>(data: Session<S> | null) {
  fresh = false;
  pending = undefined;
  const turn = ++latest;
  try {
    if (!data) {
      await run('readwrite', (s) => s.delete(tabId()));
      return;
    }
    const work = await encodeWork(data.work);
    if (turn !== latest) return; // đã có thay đổi mới hơn
    await run('readwrite', (s) => s.put({ at: Date.now(), state: data.state, photo: data.photo, work } satisfies Record_<S>, tabId()));
  } catch {
    /* không lưu được thì tải lại sẽ bắt đầu từ đầu */
  }
}
