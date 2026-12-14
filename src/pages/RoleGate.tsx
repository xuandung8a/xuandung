import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { backendReady, signOut, useAccount, type Role, type User } from '../lib/backend';

/** Chặn người không đủ quyền; trang bên trong tự có khung riêng. Chỉ ẩn/hiện giao diện, dữ liệu được chặn ở backend (server/). */
export function RoleGate({ allow, title, children }: { allow: Role[]; title: string; children: (user: User) => ReactNode }) {
  const { loading, user } = useAccount();
  const ok = user !== null && allow.includes(user.role);
  const message = !backendReady
    ? 'Chưa cấu hình máy chủ. Làm theo tệp docs/cai-dat-phan-quyen.md rồi chạy lại web.'
    : loading
      ? 'Đang kiểm tra quyền...'
      : !ok
        ? 'Bạn không có quyền mở trang này. Hãy đăng nhập bằng tài khoản được cấp quyền.'
        : null;

  if (!message) return <>{children(user!)}</>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fafafa] p-4 text-slate-800">
      <div className="w-full max-w-[520px] rounded-2xl border border-[#ececf0] bg-white p-6 text-center text-[15px] text-slate-700 shadow-sm">
        <p className="mb-3 text-[13px] font-semibold text-[#6c47e0]">PixaID · {title}</p>
        <p role="status">{message}</p>
        {backendReady && !loading && (
          <Link to="/login" className="mt-3 inline-block font-semibold text-[#6c47e0] hover:underline">
            Đến trang đăng nhập
          </Link>
        )}
        {user && (
          <button type="button" onClick={() => void signOut()} className="mt-3 block w-full text-[13px] text-slate-500 hover:text-slate-900">
            Đăng xuất {user.email}
          </button>
        )}
      </div>
    </div>
  );
}
