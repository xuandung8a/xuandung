import { canDo, useAccount } from '../../lib/backend';

/** Ẩn nút theo quyền của người đang đăng nhập. Chỉ là giao diện: backend và cơ sở dữ liệu mới là nơi chặn thật. */
export function useCan() {
  const { user } = useAccount();
  return (perm: string) => canDo(user, perm);
}
