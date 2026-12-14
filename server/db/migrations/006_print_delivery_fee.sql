-- Đơn in và giao cộng 10.000đ tiền in và 30.000đ phí giao cho mỗi đơn. Đơn đã có giữ nguyên giá.
-- Hai mức này phải khớp PRINT_FEE và SHIP_FEE trong src/features/upload/wizard.tsx.
create or replace function price_order() returns trigger language plpgsql as $$
begin
  new.total := case new.plan when 'startup' then 29000 else 59000 end * new.qty
    + case when new.delivery = 'print' then 10000 + 30000 else 0 end;
  new.status := 'pending';
  new.paid_at := null;
  new.created_at := now();
  return new;
end $$;
