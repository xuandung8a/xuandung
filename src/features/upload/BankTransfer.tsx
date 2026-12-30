/** Chuyển khoản bằng mã VietQR; nhân viên đối chiếu sao kê rồi đổi đơn sang "Đã nhận tiền" trong Admin. */
import { useEffect, useState, type ElementType, type ReactNode } from 'react';
import { Activity, Banknote, Check, Clock, Copy, CreditCard, FileText, Landmark, Loader2, User } from 'lucide-react';
import { fmt } from './orderUtils';
import { useSettings } from '../../lib/settings';

/** Chép nhanh một giá trị; đổi biểu tượng trong giây lát để khách biết đã chép. */
function CopyIcon({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      window.setTimeout(() => setDone(false), 1600);
    } catch {
      setDone(false);
    }
  };
  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={`Sao chép ${label}`}
      title={done ? 'Đã chép' : 'Sao chép'}
      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] border border-slate-200 bg-white text-slate-500 transition-colors hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
    >
      {done ? <Check className="h-3 w-3 text-emerald-600" strokeWidth={2.5} aria-hidden /> : <Copy className="h-3 w-3" aria-hidden />}
    </button>
  );
}

/** Đếm ngược từ số giây máy chủ báo; mỗi lần trang hỏi lại thì lấy số mới nên không lệch. */
function useCountdown(from: number | undefined) {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    setLeft(from);
    if (from === undefined) return;
    const end = Date.now() + from * 1000;
    const timer = window.setInterval(() => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000))), 1000);
    return () => window.clearInterval(timer);
  }, [from]);
  return left;
}

export function BankTransfer({ code, total, secondsLeft, extra }: { code: string; total: number; planName?: string; secondsLeft?: number; extra?: ReactNode }) {
  const left = useCountdown(secondsLeft);
  // nội dung chuyển khoản bỏ dấu gạch vì nhiều ngân hàng tự cắt
  const memo = code.replace(/-/g, '');
  const [broken, setBroken] = useState(false);
  const { loaded, bankId, bankName, bankAccount, bankHolder } = useSettings();
  // không đoán số tài khoản: chỉ hiện khi đã lấy được từ máy chủ
  if (!loaded) return <p className="mt-2 text-[14px] text-slate-600">Đang lấy thông tin tài khoản nhận tiền...</p>;
  const qr = `https://img.vietqr.io/image/${bankId}-${bankAccount}-compact2.png?${new URLSearchParams({ amount: String(total), addInfo: memo, accountName: bankHolder })}`;

  const rows: { icon: ElementType; label: string; value: string; copy?: string; strong?: boolean; badge?: boolean }[] = [
    { icon: Landmark, label: 'Ngân hàng', value: bankName },
    { icon: User, label: 'Chủ tài khoản', value: bankHolder },
    { icon: CreditCard, label: 'Số tài khoản', value: bankAccount, copy: bankAccount },
    { icon: Banknote, label: 'Số tiền', value: fmt(total), copy: String(total), strong: true },
    { icon: FileText, label: 'Nội dung CK', value: memo, copy: memo },
    { icon: Activity, label: 'Trạng thái', value: 'Chờ thanh toán', badge: true },
  ];

  return (
    <div className="rounded-[20px] border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] max-md:pt-4 sm:p-6">
      <div className="grid gap-6 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        {/* Trái: mã QR */}
        <div className="flex flex-col items-center">
          <h3 className="text-[19px] font-semibold text-slate-900 max-md:text-[17px]">Thanh toán đơn hàng</h3>
          <p className="mt-1 text-center text-[12.5px] text-slate-500">Quét mã QR bên dưới để hoàn tất thanh toán</p>
          {/* Điện thoại: trạng thái và giờ đếm ngược lên ngay dưới tiêu đề, một hàng */}
          <div role="status" className="mt-3 flex w-full items-center justify-between gap-3 rounded-[10px] bg-[#EEF3FF] px-3.5 py-2.5 text-[12.5px] md:hidden">
            <span className="flex items-center gap-2 whitespace-nowrap font-semibold text-[#1D4ED8]">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Đang chờ thanh toán
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-slate-600">
              <Clock className="h-4 w-4" aria-hidden />
              {left === undefined ? (
                'Tự cập nhật khi nhận tiền'
              ) : (
                <>
                  Tự hủy sau <b className="tabular-nums text-slate-900">{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</b>
                </>
              )}
            </span>
          </div>
          {broken ? (
            <p className="mt-4 w-full rounded-lg bg-slate-50 p-3 text-[13px] text-slate-600">Không tải được mã QR. Hãy chuyển khoản theo thông tin bên cạnh.</p>
          ) : (
            <img
              src={qr}
              alt={`Mã VietQR chuyển ${fmt(total)}, nội dung ${memo}`}
              referrerPolicy="no-referrer"
              onError={() => setBroken(true)}
              className="mt-3 w-full max-w-[17rem] rounded-lg"
            />
          )}
        </div>

        {/* Phải: thông tin đơn và tài khoản */}
        <div className="flex min-w-0 flex-col rounded-[16px] bg-[#F3F6FC] p-3">
          <dl className="flex flex-1 flex-col divide-y divide-slate-100 overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            {rows.map(({ icon: Icon, label, value, copy, strong, badge }) => (
              <div key={label} className={`flex flex-1 items-center gap-3 px-4 py-3 text-[13px] ${strong ? 'bg-[#EEF3FF]' : ''}`}>
                <Icon className="h-4 w-4 shrink-0 text-slate-500" strokeWidth={1.8} aria-hidden />
                <dt className="shrink-0 text-[12.5px] text-slate-500">{label}</dt>
                <dd className={`ml-auto min-w-0 break-words text-right font-semibold ${strong ? 'text-[16px] text-[#1D4ED8]' : 'text-slate-900'}`}>
                  {badge ? <span className="rounded-[8px] bg-amber-50 px-2 py-0.5 text-[12px] font-semibold text-amber-700">{value}</span> : <span className="select-all">{value}</span>}
                </dd>
                {copy && <CopyIcon value={copy} label={label.toLowerCase()} />}
              </div>
            ))}
            {extra}
          </dl>
        </div>
      </div>

      {/* Thanh trạng thái: giờ đếm ngược lấy từ máy chủ, hết giờ máy chủ tự hủy đơn */}
      <div role="status" className="mt-5 flex flex-wrap max-md:hidden items-center justify-between gap-x-4 gap-y-1 rounded-[10px] bg-[#EEF3FF] px-4 py-2.5 text-[13px]">
        <span className="flex items-center gap-2.5 font-semibold text-[#1D4ED8]">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Đang chờ thanh toán...
        </span>
        <span className="flex items-center gap-2 text-slate-600">
          <Clock className="h-4 w-4" aria-hidden />
          {left === undefined ? (
            'Trang tự cập nhật khi nhận được tiền'
          ) : (
            <>
              Đơn hàng sẽ tự hủy sau: <b className="tabular-nums text-slate-900">{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</b>
            </>
          )}
        </span>
      </div>
    </div>
  );
}
