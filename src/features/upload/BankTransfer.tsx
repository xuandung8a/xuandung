/** Chuyển khoản bằng mã VietQR; nhân viên đối chiếu sao kê rồi đổi đơn sang "Đã nhận tiền" trong Admin. */
import { useState } from 'react';
import { fmt } from './orderUtils';
import { useSettings } from '../../lib/settings';

export function BankTransfer({ code, total }: { code: string; total: number }) {
  // nội dung chuyển khoản bỏ dấu gạch vì nhiều ngân hàng tự cắt
  const memo = code.replace(/-/g, '');
  const [broken, setBroken] = useState(false);
  const { loaded, bankId, bankName, bankAccount, bankHolder } = useSettings();
  // không đoán số tài khoản: chỉ hiện khi đã lấy được từ máy chủ
  if (!loaded) return <p className="mt-2 text-[14px] text-slate-600">Đang lấy thông tin tài khoản nhận tiền...</p>;
  const qr = `https://img.vietqr.io/image/${bankId}-${bankAccount}-compact2.png?${new URLSearchParams({ amount: String(total), addInfo: memo, accountName: bankHolder })}`;
  return (
    <div className="mt-2 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-[15px] font-semibold text-slate-900">Chuyển khoản để nhận ảnh</h3>
      <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        {broken ? (
          <p className="w-52 shrink-0 rounded-lg bg-slate-50 p-3 text-[13px] text-slate-600">Không tải được mã QR. Hãy chuyển khoản theo thông tin bên cạnh.</p>
        ) : (
          <img src={qr} alt={`Mã VietQR chuyển ${fmt(total)}, nội dung ${memo}`} referrerPolicy="no-referrer" onError={() => setBroken(true)} className="w-52 shrink-0 rounded-lg" />
        )}
        <dl className="w-full space-y-2 text-[14px]">
          {[
            ['Ngân hàng', bankName],
            ['Số tài khoản', bankAccount],
            ['Chủ tài khoản', bankHolder],
            ['Số tiền', fmt(total)],
            ['Nội dung', memo],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="text-slate-500">{k}</dt>
              <dd className="select-all text-right font-semibold text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 rounded-lg bg-amber-50 p-3 text-[13.5px] leading-relaxed text-amber-900">
        Chuyển xong, hãy <strong>giữ nguyên trang này</strong>. PixaID kiểm tra và xác nhận thủ công, sau đó nút tải ảnh tự mở khóa. Đóng hoặc tải lại trang sẽ mất ảnh đang xử lý.
      </p>
    </div>
  );
}
