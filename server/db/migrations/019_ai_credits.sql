-- ảnh AI thay trang phục: mỗi người được thử một lượt miễn phí; lượt sau và lưu ảnh sạch phải trả price_ai
alter table app_settings add column if not exists price_ai integer not null default 12000 check (price_ai between 1000 and 10000000);
alter table orders add column if not exists ai_credit boolean not null default false;
grant insert (ai_credit) on orders to pixaid_anon, pixaid_auth;

-- mỗi dòng là một lượt AI đã dùng: order_code rỗng là lượt thử, có mã là lượt đã trả tiền
create table ai_uses (
  id bigserial primary key,
  visitor text not null,
  user_id uuid,
  ip text not null,
  order_code text unique,
  created_at timestamptz not null default now()
);
create unique index ai_uses_one_free on ai_uses (visitor) where order_code is null;
-- chỉ máy chủ đọc và ghi
alter table ai_uses enable row level security;

create or replace function price_order() returns trigger language plpgsql security definer set search_path = public as $$
declare s app_settings;
begin
  select * into s from app_settings;
  new.total := case when new.ai_credit then s.price_ai
    else case new.plan when 'startup' then s.price_startup else s.price_pro end * new.qty
      + case when new.delivery = 'print' then s.print_fee + s.ship_fee else 0 end
  end;
  new.status := 'pending';
  new.paid_at := null;
  new.created_at := now();
  return new;
end $$;
