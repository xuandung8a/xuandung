-- hình thức thanh toán: 'bank' chuyển khoản (giữ đơn 15 phút), 'cod' tiền mặt thu khi giao hàng (không tự hủy, nhân viên xác nhận đã thu)
alter table orders add column if not exists payment text not null default 'bank' check (payment in ('bank', 'cod'));
grant insert (payment) on orders to pixaid_anon, pixaid_auth;
