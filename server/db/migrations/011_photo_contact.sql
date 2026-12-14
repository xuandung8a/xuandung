-- Số điện thoại hoặc email khách để lại khi đồng ý lưu ảnh, để báo chụp lại. Bị xóa cùng ảnh khi hết hạn lưu.
alter table photos add column contact text check (char_length(contact) <= 120);
grant insert (contact) on photos to pixaid_anon, pixaid_auth;
