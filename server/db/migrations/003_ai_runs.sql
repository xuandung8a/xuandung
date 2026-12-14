-- Kết quả xử lý ảnh do trình duyệt khách báo về. Ảnh được tách nền ngay trên máy khách nên máy chủ không có hàng đợi hay chi phí;
-- mỗi lượt chỉ ghi kết quả, thời gian và phiên bản bộ tách nền. Không lưu ảnh, mã khách hay thông tin cá nhân.
-- Số liệu do trình duyệt tự gửi nên có thể bị làm giả (như bảng events).
create table ai_runs (
  id bigint generated always as identity primary key,
  outcome text not null check (outcome in ('ok', 'fallback', 'error')),
  cause text check (cause in ('ai_unavailable', 'no_cutout', 'exception')),
  duration_ms int not null check (duration_ms between 0 and 600000),
  engine text not null check (char_length(engine) between 1 and 60),
  doc_name text not null check (char_length(doc_name) <= 120),
  size_label text not null check (char_length(size_label) <= 60),
  created_at timestamptz not null default now(),
  check ((outcome = 'ok') = (cause is null))
);
create index ai_runs_created on ai_runs (created_at desc);

insert into permission_catalog (module, action) values ('ai', 'view');
insert into role_permissions (role, module, action) values ('admin', 'ai', 'view');

alter table ai_runs enable row level security;
create policy ai_runs_insert on ai_runs for insert to pixaid_anon, pixaid_auth with check (true);
create policy ai_runs_read on ai_runs for select to pixaid_auth using (app_can('ai', 'view'));
grant insert (outcome, cause, duration_ms, engine, doc_name, size_label) on ai_runs to pixaid_anon, pixaid_auth;
grant select on ai_runs to pixaid_auth;

create function ai_runs_immutable() returns trigger language plpgsql as $$
begin
  raise exception 'Nhật ký xử lý AI không được sửa hoặc xóa.';
end $$;
create trigger ai_runs_immutable before update or delete on ai_runs for each row execute function ai_runs_immutable();
