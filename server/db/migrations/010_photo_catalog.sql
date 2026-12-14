-- Khổ ảnh, màu nền và trang phục admin thêm hoặc ẩn. Rỗng = đúng danh sách có sẵn trong mã nguồn.
alter table app_settings add column catalog jsonb not null default '{"sizes":[],"hiddenSizes":[],"backgrounds":[],"hiddenBackgrounds":[],"hiddenOutfits":[]}';
