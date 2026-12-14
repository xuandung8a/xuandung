-- ảnh nào đã được gửi qua email cho khách. Bảng riêng vì mọi lần cập nhật photos đều bị ghi là "nhân viên sửa ảnh".
-- Chỉ máy chủ đọc và ghi, nên không cấp quyền cho pixaid_anon, pixaid_auth.
create table photo_mails (
  photo_id uuid primary key references photos (id) on delete cascade,
  sent_at timestamptz not null default now()
);
alter table photo_mails enable row level security;
