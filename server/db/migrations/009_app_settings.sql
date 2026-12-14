-- Cấu hình bán hàng do Super Admin đổi trong trang quản trị. Mặc định đúng bằng mức đang chạy.
create table app_settings (
  id boolean primary key default true check (id),
  price_startup integer not null default 29000 check (price_startup between 1000 and 10000000),
  price_pro integer not null default 59000 check (price_pro between 1000 and 10000000),
  print_fee integer not null default 10000 check (print_fee between 0 and 10000000),
  ship_fee integer not null default 30000 check (ship_fee between 0 and 10000000),
  -- không quá 30 ngày vì chính sách đã cam kết với khách
  retention_days integer not null default 30 check (retention_days between 1 and 30),
  bank_id text not null default 'MB' check (bank_id ~ '^[A-Za-z0-9]{2,20}$'),
  bank_name text not null default 'MB Bank' check (char_length(bank_name) between 2 and 60),
  bank_account text not null default '0867143565' check (bank_account ~ '^[0-9]{6,20}$'),
  bank_holder text not null default 'LE XUAN DUNG' check (bank_holder ~ '^[A-Z ]{2,60}$'),
  updated_at timestamptz not null default now()
);
insert into app_settings default values;

create or replace function price_order() returns trigger language plpgsql security definer set search_path = public as $$
declare s app_settings;
begin
  select * into s from app_settings;
  new.total := case new.plan when 'startup' then s.price_startup else s.price_pro end * new.qty
    + case when new.delivery = 'print' then s.print_fee + s.ship_fee else 0 end;
  new.status := 'pending';
  new.paid_at := null;
  new.created_at := now();
  return new;
end $$;

create function photo_expiry() returns timestamptz language sql security definer set search_path = public as
$$ select now() + make_interval(days => retention_days) from app_settings $$;
alter table photos alter column expires_at set default photo_expiry();
