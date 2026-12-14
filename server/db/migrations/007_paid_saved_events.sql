-- Tách lượt tải ảnh của đơn trả phí: file số và in giao. 'photo_saved' vẫn là của gói Free.
alter table events drop constraint if exists events_kind_check;
alter table events add constraint events_kind_check check (kind in ('visit', 'photo_created', 'photo_saved', 'saved_file', 'saved_print'));
