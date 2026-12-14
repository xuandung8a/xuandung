-- Phân quyền theo module và hành động.
-- Thêm vai trò super_admin (toàn quyền, duy nhất được sửa ma trận quyền và tài khoản admin) và support (hỗ trợ khách).
-- Mọi quyền được kiểm tra trong chính cơ sở dữ liệu bằng app_can(), nên mã backend sót một bước kiểm tra cũng không lọt.

do $$ declare c text; begin
  for c in select conname from pg_constraint where conrelid = 'users'::regclass and contype = 'c' and pg_get_constraintdef(oid) ilike '%role%' loop
    execute format('alter table users drop constraint %I', c);
  end loop;
end $$;
alter table users add constraint users_role_check check (role in ('user', 'staff', 'support', 'admin', 'super_admin'));

-- danh mục quyền hợp lệ: module.hành động
create table permission_catalog (
  module text not null,
  action text not null,
  primary key (module, action)
);
insert into permission_catalog (module, action) values
  ('dashboard', 'view'),
  ('orders', 'view'), ('orders', 'update'), ('orders', 'refund'),
  ('customers', 'view'), ('customers', 'update'),
  ('images', 'view'), ('images', 'update'), ('images', 'delete'), ('images', 'photos'),
  ('roles', 'view'), ('roles', 'create'), ('roles', 'update'),
  ('audit', 'view');

-- super_admin không nằm trong bảng này: luôn có mọi quyền và không thể bị thu bớt
create table role_permissions (
  role text not null check (role in ('staff', 'support', 'admin')),
  module text not null,
  action text not null,
  primary key (role, module, action),
  foreign key (module, action) references permission_catalog (module, action)
);

-- mặc định: admin giữ nguyên quyền như trước (trừ sửa ma trận quyền và tài khoản admin); staff giữ quyền sửa ảnh; support chỉ xem
insert into role_permissions (role, module, action) values
  ('admin', 'dashboard', 'view'),
  ('admin', 'orders', 'view'), ('admin', 'orders', 'update'), ('admin', 'orders', 'refund'),
  ('admin', 'customers', 'view'), ('admin', 'customers', 'update'),
  ('admin', 'images', 'view'), ('admin', 'images', 'update'), ('admin', 'images', 'delete'), ('admin', 'images', 'photos'),
  ('admin', 'roles', 'view'), ('admin', 'roles', 'create'), ('admin', 'roles', 'update'),
  ('admin', 'audit', 'view'),
  ('staff', 'images', 'view'), ('staff', 'images', 'update'), ('staff', 'images', 'photos'),
  ('support', 'dashboard', 'view'),
  ('support', 'orders', 'view'),
  ('support', 'customers', 'view'),
  ('support', 'images', 'view');

create function app_can(m text, a text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from users u
    where u.id = app_uid() and not u.locked
      and (u.role = 'super_admin' or exists (select 1 from role_permissions rp where rp.role = u.role and rp.module = m and rp.action = a))
  )
$$;
revoke execute on function app_can(text, text) from public;
grant execute on function app_can(text, text) to pixaid_anon, pixaid_auth;

-- chỉ super_admin đổi được ma trận quyền; mọi thay đổi ghi nhật ký
create function set_permission(p_role text, p_module text, p_action text, p_granted boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(app_role(), '') <> 'super_admin' then raise exception 'forbidden'; end if;
  if p_role not in ('staff', 'support', 'admin') then raise exception 'Không đổi được quyền của vai trò này.'; end if;
  if p_granted then
    insert into role_permissions (role, module, action) values (p_role, p_module, p_action) on conflict do nothing;
  else
    delete from role_permissions where role = p_role and module = p_module and action = p_action;
  end if;
  insert into audit_log (actor, action, target)
  values (app_uid(), 'perm:' || case when p_granted then 'grant' else 'revoke' end, p_role || ':' || p_module || '.' || p_action);
end $$;
revoke execute on function set_permission(text, text, text, boolean) from public;
grant execute on function set_permission(text, text, text, boolean) to pixaid_auth;

alter table permission_catalog enable row level security;
alter table role_permissions enable row level security;
grant select on permission_catalog, role_permissions to pixaid_auth;
create policy catalog_read on permission_catalog for select to pixaid_auth using (app_can('roles', 'view'));
create policy role_permissions_read on role_permissions for select to pixaid_auth using (app_can('roles', 'view'));

-- hàm cũ chuyển sang kiểm tra theo quyền
create or replace function log_view(photo uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not app_can('images', 'photos') then raise exception 'forbidden'; end if;
  insert into audit_log (actor, action, target) values (app_uid(), 'photo:view', photo::text);
end $$;

create or replace function admin_stats(p_days int default null) returns json
language plpgsql stable security definer set search_path = public as $$
declare since timestamptz := case when p_days is null then '-infinity'::timestamptz else now() - make_interval(days => p_days) end;
begin
  if not app_can('dashboard', 'view') then raise exception 'forbidden'; end if;
  return json_build_object(
    'revenue', (select coalesce(sum(total), 0) from orders where status in ('paid', 'done') and paid_at >= since),
    'pending', (select coalesce(sum(total), 0) from orders where status = 'pending' and created_at >= since),
    'visitors', (select count(distinct visitor) from events where kind = 'visit' and created_at >= since),
    'creators', (select count(distinct visitor) from events where kind = 'photo_created' and created_at >= since),
    'created', (select count(*) from events where kind = 'photo_created' and created_at >= since),
    'stored', (select count(*) from photos where created_at >= since)
  );
end $$;

-- hoàn tiền cần quyền riêng, kể cả khi có quyền sửa đơn
create or replace function on_order_status() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'refunded' and old.status <> 'refunded' and not app_can('orders', 'refund') then
    raise exception 'forbidden';
  end if;
  new.paid_at := case when new.status in ('paid', 'done') then coalesce(old.paid_at, now()) end;
  insert into audit_log (actor, action, target) values (app_uid(), 'order:' || new.status, new.code);
  return new;
end $$;

-- luật theo hàng: thay các luật cũ chỉ theo vai trò bằng luật theo quyền
drop policy users_read on users;
drop policy users_create on users;
drop policy users_update on users;
-- khách: ai có quyền xem khách, đơn hoặc ảnh đều thấy; tài khoản nội bộ: cần quyền xem phân quyền
create policy users_read on users for select to pixaid_auth using (
  id = app_uid()
  or (role = 'user' and (app_can('customers', 'view') or app_can('orders', 'view') or app_can('images', 'view')))
  or (role <> 'user' and app_can('roles', 'view'))
);
-- tài khoản admin và super_admin chỉ super_admin được tạo
create policy users_create on users for insert to pixaid_auth with check (
  app_can('roles', 'create') and (role not in ('admin', 'super_admin') or app_role() = 'super_admin')
);
-- sửa: khách cần quyền sửa khách, tài khoản nội bộ cần quyền sửa phân quyền; admin và super_admin chỉ super_admin sửa được (riêng mình thì guard_user chặn đổi quyền, khóa)
create policy users_update on users for update to pixaid_auth
  using (
    id = app_uid()
    or app_role() = 'super_admin'
    or (role = 'user' and app_can('customers', 'update'))
    or (role not in ('user', 'admin', 'super_admin') and app_can('roles', 'update'))
  )
  with check (
    id = app_uid()
    or app_role() = 'super_admin'
    or (role = 'user' and app_can('customers', 'update'))
    or (role not in ('user', 'admin', 'super_admin') and app_can('roles', 'update'))
  );

drop policy orders_read on orders;
drop policy orders_update on orders;
create policy orders_read on orders for select to pixaid_auth using (app_can('orders', 'view'));
create policy orders_update on orders for update to pixaid_auth using (app_can('orders', 'update')) with check (app_can('orders', 'update'));

drop policy photos_read on photos;
drop policy photos_update on photos;
drop policy photos_delete on photos;
create policy photos_read on photos for select to pixaid_auth using (app_can('images', 'view'));
create policy photos_update on photos for update to pixaid_auth using (app_can('images', 'update')) with check (app_can('images', 'update'));
create policy photos_delete on photos for delete to pixaid_auth using (app_can('images', 'delete'));

drop policy events_read on events;
drop policy audit_read on audit_log;
create policy events_read on events for select to pixaid_auth using (app_can('dashboard', 'view'));
create policy audit_read on audit_log for select to pixaid_auth using (app_can('audit', 'view'));

-- nhật ký không ai sửa hoặc xóa được, kể cả khi có quyền ghi vào bảng
create function audit_immutable() returns trigger language plpgsql as $$
begin
  raise exception 'Nhật ký hoạt động không được sửa hoặc xóa.';
end $$;
create trigger audit_immutable before update or delete on audit_log for each row execute function audit_immutable();

-- đã có admin từ trước: người tạo sớm nhất thành super_admin để còn ai sửa được ma trận quyền
update users set role = 'super_admin'
where id = (select id from users where role = 'admin' order by created_at limit 1)
  and not exists (select 1 from users where role = 'super_admin');
