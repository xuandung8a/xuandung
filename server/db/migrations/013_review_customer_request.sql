-- lý do "khách yêu cầu sửa": ảnh đã đạt được trả về cho nhân viên chỉnh lại theo ý khách
alter table photo_reviews drop constraint photo_reviews_reason_check;
alter table photo_reviews add constraint photo_reviews_reason_check
  check (reason in ('blurry', 'lighting', 'background', 'edges', 'face', 'size', 'other', 'customer'));
