-- Sổ giao dịch: mỗi lần đơn được ghi nhận đã nhận tiền hoặc hoàn tiền thì ghi một dòng.
-- Chưa nối cổng thanh toán nên cả hai việc đều do người có quyền bấm tay; cột method nói rõ điều đó.
-- Sổ chỉ thêm, không sửa hay xóa (như nhật ký), kể cả bằng SQL.
create table payments (
  id bigserial primary key,
  order_code text not null references orders (code),
  kind text not null check (kind in ('payment', 'refund')),
  amount int not null check (amount > 0),
  method text not null default 'manual' check (method in ('manual')),
  actor uuid references users (id),
  backfilled boolean not null default false,
  created_at timestamptz not null default now()
);
create index payments_created on payments (created_at desc);
create index payments_order on payments (order_code);

insert into permission_catalog (module, action) values ('payments', 'view');
insert into role_permissions (role, module, action) values ('admin', 'payments', 'view');

alter table payments enable row level security;
create policy payments_read on payments for select to pixaid_auth using (app_can('payments', 'view'));
grant select on payments to pixaid_auth;

create function payments_immutable() returns trigger language plpgsql as $$
begin
  raise exception 'Sổ giao dịch không được sửa hoặc xóa.';
end $$;
create trigger payments_immutable before update or delete on payments for each row execute function payments_immutable();

-- đơn đã có trước khi có sổ: ghi bù theo dữ liệu có sẵn, đánh dấu backfilled để phân biệt
insert into payments (order_code, kind, amount, actor, backfilled, created_at)
select code, 'payment', total, null, true, paid_at from orders where status in ('paid', 'done') and paid_at is not null and total > 0;

insert into payments (order_code, kind, amount, actor, backfilled, created_at)
select o.code, 'payment', o.total, null, true, a.at
from orders o
join lateral (select min(created_at) as at from audit_log where action in ('order:paid', 'order:done') and target = o.code) a on a.at is not null
where o.status = 'refunded' and o.total > 0;

insert into payments (order_code, kind, amount, actor, backfilled, created_at)
select o.code, 'refund', o.total, a.actor, true, a.at
from orders o
join lateral (select created_at as at, actor from audit_log where action = 'order:refunded' and target = o.code order by created_at desc limit 1) a on true
where o.status = 'refunded' and o.total > 0;

-- từ nay ghi sổ ngay khi đơn đổi trạng thái
create or replace function on_order_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'refunded' and old.status <> 'refunded' and not app_can('orders', 'refund') then
    raise exception 'forbidden';
  end if;
  new.paid_at := case when new.status in ('paid', 'done') then coalesce(old.paid_at, now()) end;
  if new.status in ('paid', 'done') and old.status not in ('paid', 'done') and new.total > 0 then
    insert into payments (order_code, kind, amount, actor) values (new.code, 'payment', new.total, app_uid());
  elsif new.status = 'refunded' and old.status in ('paid', 'done') and new.total > 0 then
    insert into payments (order_code, kind, amount, actor) values (new.code, 'refund', new.total, app_uid());
  end if;
  insert into audit_log (actor, action, target) values (app_uid(), 'order:' || new.status, new.code);
  return new;
end $$;
