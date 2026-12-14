-- PixaID: lược đồ và luật phân quyền. Chạy bằng `npm run db:setup`.
-- Backend kết nối bằng tài khoản chủ bảng; mỗi yêu cầu chuyển sang vai trò pixaid_anon hoặc pixaid_auth
-- và đặt pixaid.uid, nên luật theo hàng bên dưới chặn cả khi mã backend sót một bước kiểm tra.

do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'pixaid_anon') then create role pixaid_anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname = 'pixaid_auth') then create role pixaid_auth nologin; end if;
end $$;

create table users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email) and char_length(email) <= 200),
  password_hash text not null,
  full_name text check (char_length(full_name) <= 120),
  role text not null default 'user' check (role in ('user', 'staff', 'admin')),
  locked boolean not null default false,
  created_at timestamptz not null default now()
);

create table sessions (
  token_hash text primary key,
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '7 days'
);

create table orders (
  code text primary key check (code ~ '^[A-Za-z0-9-]{1,40}$'),
  owner uuid references users (id),
  doc_name text not null check (char_length(doc_name) <= 120),
  size_label text not null check (char_length(size_label) <= 60),
  plan text not null check (plan in ('startup', 'pro')),
  qty int not null check (qty between 1 and 1000),
  total int not null default 0,
  delivery text not null check (delivery in ('digital', 'print')),
  address text check (char_length(address) <= 500),
  notes text check (char_length(notes) <= 1000),
  status text not null default 'pending' check (status in ('pending', 'paid', 'done', 'cancelled', 'refunded')),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create table photos (
  id uuid primary key,
  owner uuid references users (id),
  order_code text check (char_length(order_code) <= 40),
  doc_name text not null check (char_length(doc_name) <= 120),
  size_label text not null check (char_length(size_label) <= 60),
  settings jsonb not null,
  consent_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '30 days',
  edited_at timestamptz,
  edited_by uuid,
  created_at timestamptz not null default now()
);

create table events (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('visit', 'photo_created', 'photo_saved')),
  visitor uuid not null,
  created_at timestamptz not null default now()
);

create table audit_log (
  id bigint generated always as identity primary key,
  actor uuid,
  action text not null,
  target text not null,
  created_at timestamptz not null default now()
);

create function app_uid() returns uuid language sql stable as
$$ select nullif(current_setting('pixaid.uid', true), '')::uuid $$;

-- tài khoản bị khóa coi như không có vai trò
create function app_role() returns text
language sql stable security definer set search_path = public as
$$ select role from users where id = app_uid() and not locked $$;

-- admin không tự hạ quyền hay tự khóa mình
create function guard_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.id = app_uid() and (new.role <> old.role or new.locked <> old.locked) then
    raise exception 'Không thể tự đổi quyền hoặc tự khóa tài khoản của mình';
  end if;
  if new.locked or new.password_hash <> old.password_hash then
    delete from sessions where user_id = new.id;
  end if;
  insert into audit_log (actor, action, target)
  values (app_uid(), 'user:' || new.role || case when new.locked then ':locked' else '' end
    || case when new.password_hash <> old.password_hash then ':password' else '' end, new.email);
  return new;
end $$;
create trigger guard_user before update on users for each row execute function guard_user();

-- giá do máy chủ tính (khớp PLANS trong src/features/upload/wizard.tsx), đơn mới luôn chờ thanh toán
create function price_order() returns trigger language plpgsql as $$
begin
  new.total := case new.plan when 'startup' then 29000 else 59000 end * new.qty;
  new.status := 'pending';
  new.paid_at := null;
  new.created_at := now();
  return new;
end $$;
create trigger price_order before insert on orders for each row execute function price_order();

create function on_order_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.paid_at := case when new.status in ('paid', 'done') then coalesce(old.paid_at, now()) end;
  insert into audit_log (actor, action, target) values (app_uid(), 'order:' || new.status, new.code);
  return new;
end $$;
create trigger on_order_status before update on orders for each row execute function on_order_status();

create function audit_photo() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then
    insert into audit_log (actor, action, target) values (app_uid(), 'photo:delete', old.id::text);
    return old;
  end if;
  new.edited_at := now();
  new.edited_by := app_uid();
  insert into audit_log (actor, action, target) values (app_uid(), 'photo:edit', new.id::text);
  return new;
end $$;
create trigger audit_photo before update or delete on photos for each row execute function audit_photo();

create function log_view(photo uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(app_role(), '') not in ('staff', 'admin') then raise exception 'forbidden'; end if;
  insert into audit_log (actor, action, target) values (app_uid(), 'photo:view', photo::text);
end $$;

-- p_days null = từ đầu
create function admin_stats(p_days int default null) returns json
language plpgsql stable security definer set search_path = public as $$
declare since timestamptz := case when p_days is null then '-infinity'::timestamptz else now() - make_interval(days => p_days) end;
begin
  if coalesce(app_role(), '') <> 'admin' then raise exception 'forbidden'; end if;
  return json_build_object(
    'revenue', (select coalesce(sum(total), 0) from orders where status in ('paid', 'done') and paid_at >= since),
    'pending', (select coalesce(sum(total), 0) from orders where status = 'pending' and created_at >= since),
    'visitors', (select count(distinct visitor) from events where kind = 'visit' and created_at >= since),
    'creators', (select count(distinct visitor) from events where kind = 'photo_created' and created_at >= since),
    'created', (select count(*) from events where kind = 'photo_created' and created_at >= since),
    'stored', (select count(*) from photos where created_at >= since)
  );
end $$;

alter table users enable row level security;
alter table sessions enable row level security;
alter table orders enable row level security;
alter table photos enable row level security;
alter table events enable row level security;
alter table audit_log enable row level security;

grant usage on schema public to pixaid_anon, pixaid_auth;
revoke execute on all functions in schema public from public;
grant execute on function app_uid(), app_role() to pixaid_anon, pixaid_auth;
grant execute on function admin_stats(int), log_view(uuid) to pixaid_auth;

-- mật khẩu băm không bao giờ đọc được qua hai vai trò này
grant select (id, email, full_name, role, locked, created_at) on users to pixaid_auth;
grant insert (email, password_hash, full_name, role) on users to pixaid_auth;
grant update (role, locked, password_hash) on users to pixaid_auth;
grant insert (code, owner, doc_name, size_label, plan, qty, delivery, address, notes) on orders to pixaid_anon, pixaid_auth;
grant select on orders to pixaid_auth;
grant update (status) on orders to pixaid_auth;
grant insert (id, owner, order_code, doc_name, size_label, settings) on photos to pixaid_anon, pixaid_auth;
grant select, delete on photos to pixaid_auth;
grant update (settings) on photos to pixaid_auth;
grant insert (kind, visitor) on events to pixaid_anon, pixaid_auth;
grant select on events, audit_log to pixaid_auth;

create policy users_read on users for select to pixaid_auth using (id = app_uid() or app_role() = 'admin');
create policy users_create on users for insert to pixaid_auth with check (app_role() = 'admin');
create policy users_update on users for update to pixaid_auth using (app_role() = 'admin') with check (app_role() = 'admin');

create policy orders_insert on orders for insert to pixaid_anon, pixaid_auth with check (owner is not distinct from app_uid());
create policy orders_read on orders for select to pixaid_auth using (app_role() = 'admin');
create policy orders_update on orders for update to pixaid_auth using (app_role() = 'admin') with check (app_role() = 'admin');

create policy photos_insert on photos for insert to pixaid_anon, pixaid_auth with check (owner is not distinct from app_uid());
create policy photos_read on photos for select to pixaid_auth using (app_role() in ('staff', 'admin'));
create policy photos_update on photos for update to pixaid_auth using (app_role() in ('staff', 'admin')) with check (app_role() in ('staff', 'admin'));
create policy photos_delete on photos for delete to pixaid_auth using (app_role() = 'admin');

create policy events_insert on events for insert to pixaid_anon, pixaid_auth with check (true);
create policy events_read on events for select to pixaid_auth using (app_role() = 'admin');
create policy audit_read on audit_log for select to pixaid_auth using (app_role() = 'admin');
