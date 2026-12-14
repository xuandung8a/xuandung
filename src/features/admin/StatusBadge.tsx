/** Trạng thái đơn hàng và huy hiệu màu, dùng chung cho Dashboard, Đơn hàng và Khách hàng. */
export const ORDER_STATUS = {
  pending: 'Chờ thanh toán',
  paid: 'Đã nhận tiền',
  done: 'Hoàn thành',
  cancelled: 'Đã hủy',
  refunded: 'Đã hoàn tiền',
};

const TONE: Record<string, string> = {
  pending: 'bg-amber-50 text-amber-700',
  paid: 'bg-blue-50 text-blue-700',
  done: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-slate-100 text-slate-600',
  refunded: 'bg-red-50 text-red-700',
};

export const StatusBadge = ({ status }: { status: string }) => (
  <span className={`inline-flex whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ${TONE[status] ?? 'bg-slate-100 text-slate-600'}`}>
    {ORDER_STATUS[status as keyof typeof ORDER_STATUS] ?? status}
  </span>
);
