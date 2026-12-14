-- khóa đi kèm mã đơn: mã đơn đánh số tăng dần nên chỉ người được cấp mã (giữ khóa) mới tạo đơn hay gắn ảnh vào mã đó
create table order_keys (
  code text primary key,
  key_hash text not null
);
-- liên kết đặt lại mật khẩu: chỉ lưu mã băm, dùng một lần
create table password_resets (
  token_hash text primary key,
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '30 minutes'
);
-- chỉ máy chủ đọc và ghi, không cấp quyền cho pixaid_anon, pixaid_auth
alter table order_keys enable row level security;
alter table password_resets enable row level security;
