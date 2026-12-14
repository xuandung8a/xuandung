-- Thêm loại sự kiện "photo_saved": khách bấm tải ảnh về máy. Chỉ nới ràng buộc, không đổi dữ liệu cũ.
alter table events drop constraint if exists events_kind_check;
alter table events add constraint events_kind_check check (kind in ('visit', 'photo_created', 'photo_saved'));
