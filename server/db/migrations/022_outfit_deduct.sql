-- đơn Trọn gói được trừ tiền thay trang phục đã trả; mỗi đơn đã trả chỉ trừ được một lần, hủy đơn thì được dùng lại
alter table orders add column if not exists paid_from text;
create unique index if not exists orders_paid_from_once on orders (paid_from) where paid_from is not null and status in ('pending', 'paid', 'done');
