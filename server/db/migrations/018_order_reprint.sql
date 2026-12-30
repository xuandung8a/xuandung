-- đơn in lại từ ảnh của một đơn đã trả tiền: không tính lại tiền gói, chỉ tiền in và giao. Mỗi đơn gốc được dùng một lần.
alter table orders add column if not exists reprint_of text;
create unique index if not exists orders_reprint_once on orders (reprint_of) where reprint_of is not null and status in ('pending', 'paid', 'done');
