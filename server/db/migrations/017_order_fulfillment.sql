-- tiến độ in và giao của đơn in: nhân viên bấm từng bước, khách thấy trạng thái thật
alter table orders add column if not exists fulfillment text check (fulfillment in ('printed', 'shipping', 'delivered'));
grant update (fulfillment) on orders to pixaid_auth;
