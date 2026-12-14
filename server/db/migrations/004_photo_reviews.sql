-- Kiểm duyệt ảnh: mỗi lần người kiểm duyệt phê duyệt, từ chối hoặc đánh dấu "cần chỉnh lại" thì ghi một dòng.
-- Dòng mới nhất là trạng thái hiện tại của ảnh; ảnh chưa có dòng nào là "chờ kiểm duyệt". Lịch sử chỉ thêm, không sửa hay xóa.
-- Ảnh được xử lý trên máy khách nên hệ thống không tự chạy lại AI; "cần chỉnh lại" chỉ đánh dấu để nhân viên sửa ở trang sửa ảnh.
create table photo_reviews (
  id bigint generated always as identity primary key,
  photo_id uuid not null references photos (id) on delete cascade,
  verdict text not null check (verdict in ('approved', 'rejected', 'redo')),
  reason text check (reason in ('blurry', 'lighting', 'background', 'edges', 'face', 'size', 'other')),
  note text check (char_length(note) <= 300),
  reviewer uuid references users (id),
  created_at timestamptz not null default now(),
  check ((verdict = 'approved') or reason is not null)
);
create index photo_reviews_photo on photo_reviews (photo_id, created_at desc);
create index photo_reviews_created on photo_reviews (created_at desc);

insert into permission_catalog (module, action) values ('quality', 'view'), ('quality', 'update');
insert into role_permissions (role, module, action) values
  ('admin', 'quality', 'view'), ('admin', 'quality', 'update'),
  ('staff', 'quality', 'view'), ('staff', 'quality', 'update');

alter table photo_reviews enable row level security;
create policy photo_reviews_read on photo_reviews for select to pixaid_auth using (app_can('quality', 'view'));
create policy photo_reviews_insert on photo_reviews for insert to pixaid_auth with check (app_can('quality', 'update') and reviewer = app_uid());
grant select on photo_reviews to pixaid_auth;
grant insert (photo_id, verdict, reason, note, reviewer) on photo_reviews to pixaid_auth;

-- người ghi là người đang đăng nhập; mọi lần kiểm duyệt vào nhật ký hoạt động
create function on_photo_review() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.reviewer := app_uid();
  insert into audit_log (actor, action, target) values (app_uid(), 'review:' || new.verdict, new.photo_id::text);
  return new;
end $$;
create trigger on_photo_review before insert on photo_reviews for each row execute function on_photo_review();

-- chỉ chặn sửa; xóa ảnh thì lịch sử đi theo qua khóa ngoại
create function photo_reviews_no_update() returns trigger language plpgsql as $$
begin
  raise exception 'Lịch sử kiểm duyệt không được sửa.';
end $$;
create trigger photo_reviews_no_update before update on photo_reviews for each row execute function photo_reviews_no_update();
