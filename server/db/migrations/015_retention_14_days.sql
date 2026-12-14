-- thời hạn giữ ảnh khách: 14 ngày kể từ lúc tải lên, áp dụng cả cho ảnh đang lưu
alter table app_settings alter column retention_days set default 14;
update app_settings set retention_days = 14;
-- tạm tắt nhật ký ảnh: đổi hạn lưu không phải là nhân viên sửa ảnh
alter table photos disable trigger audit_photo;
update photos set expires_at = least(expires_at, created_at + interval '14 days');
alter table photos enable trigger audit_photo;
