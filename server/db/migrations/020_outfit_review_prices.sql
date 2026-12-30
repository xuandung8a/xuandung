-- bảng giá mới: thay trang phục 15.000đ, thêm kiểm duyệt cộng 10.000đ; in và giao giữ nguyên
alter table app_settings alter column price_startup set default 10000;
alter table app_settings alter column price_ai set default 15000;
update app_settings set price_startup = 10000, price_ai = 15000;

-- đơn kiểm duyệt cho ảnh thay trang phục chưa trả tiền: cộng thêm tiền thay trang phục
alter table orders add column if not exists ai_outfit boolean not null default false;
grant insert (ai_outfit) on orders to pixaid_anon, pixaid_auth;

create or replace function price_order() returns trigger language plpgsql security definer set search_path = public as $$
declare s app_settings;
begin
  select * into s from app_settings;
  new.total := case when new.ai_credit then s.price_ai
    else case new.plan when 'startup' then s.price_startup else s.price_pro end * new.qty
      + case when new.plan = 'startup' and new.ai_outfit then s.price_ai else 0 end
      + case when new.delivery = 'print' then s.print_fee + s.ship_fee else 0 end
  end;
  new.status := 'pending';
  new.paid_at := null;
  new.created_at := now();
  return new;
end $$;
