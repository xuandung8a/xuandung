/** Liên hệ khách để lại: số điện thoại (9–11 số, có thể có +) hoặc email. Dùng chung cho form và máy chủ. */
export function cleanContact(raw: string): string | null {
  const v = raw.trim();
  if (v.length > 120) return null;
  if (/^[^\s@<>?&#]+@[^\s@<>?&#]+\.[^\s@<>?&#]+$/.test(v)) return v;
  const phone = v.replace(/[\s.-]/g, '');
  return /^\+?\d{9,11}$/.test(phone) ? phone : null;
}
