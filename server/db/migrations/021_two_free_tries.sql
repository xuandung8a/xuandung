-- mỗi người được thử 2 lượt miễn phí; free_no đánh số lượt để hai yêu cầu cùng lúc không lấy quá
alter table ai_uses add column if not exists free_no smallint;
update ai_uses set free_no = 1 where order_code is null and free_no is null;
drop index if exists ai_uses_one_free;
create unique index if not exists ai_uses_free_no on ai_uses (visitor, free_no) where order_code is null;
