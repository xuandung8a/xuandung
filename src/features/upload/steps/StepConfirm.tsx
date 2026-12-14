import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, Minus, Plus } from 'lucide-react';
import { BG_OPTIONS } from '../docTypes';
import { PLANS, useWizard } from '../wizard';
import { fmt, renderCurrent } from '../orderUtils';
import { priceOf, useSettings } from '../../../lib/settings';

export function StepConfirm() {
  const W = useWizard();
  const settings = useSettings();
  const { printFee, shipFee } = settings;
  const { doc, size, outPx, bg, crop, outfit, version, work, plan, qty, setQty, delivery, setDelivery, review, setReview, checks, req, jump } = W;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const thumb = useRef<HTMLCanvasElement>(null);

  const isFree = plan === 'free';
  const quantity = plan === 'startup' ? qty : 1;
  const method = isFree ? 'digital' : delivery.method;
  const total = priceOf(settings, plan) * quantity + (method === 'print' ? printFee + shipFee : 0);

  useEffect(() => {
    const cv = thumb.current;
    if (!cv || !outPx) return;
    const out = renderCurrent(work.current, outPx, 220, bg, crop, true, outfit);
    if (!out) return;
    cv.width = out.width;
    cv.height = out.height;
    cv.getContext('2d')?.drawImage(out, 0, 0);
  }, [bg, crop, outfit, version, outPx, work]);

  const checkList = (checks ?? []).filter((c) => c.id !== 'overall');
  const needReview = checkList.some((c) => c.status === 'warn' || c.status === 'na');

  const proceed = () => {
    const e: Record<string, string> = {};
    if (method === 'print') {
      if (delivery.name.trim().length < 2) e.name = 'Nhập họ và tên người nhận.';
      if (!/^(0|\+84)\d{8,10}$/.test(delivery.phone.replace(/\s/g, ''))) e.phone = 'Nhập số điện thoại hợp lệ.';
      if (delivery.address.trim().length < 8) e.address = 'Nhập địa chỉ nhận hàng đầy đủ.';
    }
    setErrors(e);
    if (Object.keys(e).length === 0) jump(8);
  };

  return (
    <section aria-labelledby="step-title">
      <h1 id="step-title" className="text-[28px] font-bold leading-tight tracking-tight text-slate-900 md:text-[34px]">
        Kiểm duyệt và xác nhận đơn hàng.
      </h1>
      <p className="mt-2 max-w-[620px] text-[16px] leading-relaxed text-slate-600">Xem lại chất lượng ảnh, chọn gói dịch vụ, số lượng và cách nhận ảnh.</p>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          {/* chất lượng */}
          <div>
            <h2 className="text-[15px] font-semibold text-slate-900">Kết quả kiểm tra chất lượng</h2>
            <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {checkList.length === 0 && <li className="p-4 text-[14px] text-slate-600">Chưa có kết quả kiểm tra.</li>}
              {checkList.map((c) => (
                <li key={c.id} className="flex items-start gap-3 p-3.5 text-[14px]">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      c.status === 'pass' ? 'bg-emerald-50 text-emerald-700' : c.status === 'na' ? 'bg-slate-100 text-slate-500' : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {c.status === 'pass' ? <Check className="h-3 w-3" strokeWidth={3} aria-hidden /> : c.status === 'na' ? <Minus className="h-3 w-3" aria-hidden /> : <AlertTriangle className="h-3 w-3" aria-hidden />}
                  </span>
                  <span className="flex-1 text-slate-800">{c.label}</span>
                  <span className="text-slate-500">{c.status === 'pass' ? 'Đạt' : c.status === 'na' ? 'Chưa kiểm tra được' : 'Cần cải thiện'}</span>
                </li>
              ))}
            </ul>

            {isFree ? (
              <p className="mt-3 text-[13px] leading-snug text-slate-600">Kiểm duyệt thủ công áp dụng cho đơn có phí. Chọn gói Start up hoặc Pro để sử dụng.</p>
            ) : (
              <label className={`mt-3 flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${review ? 'border-[#E5497B] bg-white' : 'border-slate-200 bg-white'}`}>
                <input type="checkbox" checked={review} onChange={(e) => setReview(e.target.checked)} className="mt-1 h-4 w-4 accent-[#E5497B]" />
                <span>
                  <span className="block text-[15px] font-semibold text-slate-900">Nhờ chuyên viên PixaID kiểm duyệt ảnh (sắp ra mắt)</span>
                  <span className="block text-[13px] leading-snug text-slate-600">
                    Chuyên viên xem lại ảnh và yêu cầu riêng của bạn trước khi giao.{needReview ? ' Nên chọn vì một số mục ở trên cần cải thiện hoặc chưa kiểm tra tự động được.' : ''}
                  </span>
                </span>
              </label>
            )}
          </div>

          {/* gói đã chọn ở bảng Nâng cấp: chỉ nhắc lại, không hỏi chọn lại */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <p className="text-[13px] text-slate-500">Gói đã chọn</p>
              <p className="mt-0.5 text-[16px] font-semibold text-slate-900">
                {PLANS[plan].name}
                <span className="ml-2 text-[14px] font-normal text-slate-500">
                  {fmt(priceOf(settings, plan))} / {PLANS[plan].unit}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('pixaid:open-upgrade', { detail: { free: true } }))}
              className="h-9 shrink-0 rounded-[8px] border border-slate-300 px-3 text-[14px] font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8]"
            >
              Đổi gói
            </button>
          </div>

          {plan === 'startup' && (
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[14px] font-semibold text-slate-900">Số lượng ảnh</p>
              <div className="flex items-center gap-3">
                <button type="button" aria-label="Giảm số lượng" onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#E5497B]">
                  <Minus className="h-4 w-4" aria-hidden />
                </button>
                <span className="w-6 text-center text-[16px] font-semibold" aria-live="polite">{qty}</span>
                <button type="button" aria-label="Tăng số lượng" onClick={() => setQty(Math.min(10, qty + 1))} className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-[#E5497B]">
                  <Plus className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>
          )}

          {/* cách nhận */}
          <fieldset>
            <legend className="text-[15px] font-semibold text-slate-900">Cách nhận ảnh</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {(
                [
                  ['digital', 'File ảnh kỹ thuật số', 'Tải về để nộp trực tuyến.'],
                  ['print', 'In ảnh và giao tận nhà', `Thêm ${fmt(printFee)} tiền in và ${fmt(shipFee)} phí giao.`],
                ] as const
              ).map(([id, t, d]) => {
                const disabled = isFree && id === 'print';
                return (
                  <label key={id} className={`rounded-xl border bg-white p-4 transition-colors ${disabled ? 'cursor-not-allowed border-slate-200 opacity-50' : method === id ? 'cursor-pointer border-[#E5497B] ring-1 ring-[#E5497B]' : 'cursor-pointer border-slate-200 hover:border-slate-300'}`}>
                    <input type="radio" name="delivery" className="sr-only" disabled={disabled} checked={method === id} onChange={() => setDelivery({ ...delivery, method: id })} />
                    <span className="block text-[15px] font-semibold text-slate-900">{t}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-slate-600">{disabled ? 'Gói Miễn phí chỉ nhận file kỹ thuật số.' : d}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {method === 'print' && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[15px] font-semibold text-slate-900">Thông tin nhận hàng</p>
              {(
                [
                  ['name', 'Họ và tên', 'text'],
                  ['phone', 'Số điện thoại', 'tel'],
                  ['address', 'Địa chỉ nhận hàng', 'text'],
                ] as const
              ).map(([k, label, type]) => (
                <label key={k} className="block">
                  <span className="text-[14px] text-slate-700">{label}</span>
                  <input
                    type={type}
                    value={delivery[k]}
                    onChange={(e) => setDelivery({ ...delivery, [k]: e.target.value })}
                    aria-invalid={!!errors[k]}
                    className={`mt-1 h-11 w-full rounded-lg border px-3 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-[#E5497B] ${errors[k] ? 'border-red-300' : 'border-slate-300'}`}
                  />
                  {errors[k] && <span role="alert" className="mt-1 block text-[13px] text-red-600">{errors[k]}</span>}
                </label>
              ))}
            </div>
          )}
        </div>

        <aside className="self-start rounded-xl border border-slate-200 bg-white p-5 md:sticky md:top-28">
          <h2 className="text-[16px] font-semibold text-slate-900">Đơn hàng</h2>
          <div className="mt-4 flex gap-4">
            <canvas ref={thumb} className="h-auto w-[84px] shrink-0 self-start rounded-md border border-slate-200" role="img" aria-label="Ảnh thẻ đã chọn" />
            <div className="min-w-0 text-[14px]">
              <p className="font-semibold text-slate-900">{doc?.name}</p>
              <p className="text-slate-600">{size?.label}</p>
              <p className="text-slate-600">{req.country}</p>
              <p className="mt-1 text-slate-600">Nền {bg === 'original' ? 'gốc' : BG_OPTIONS[bg].label.toLowerCase()}</p>
            </div>
          </div>
          <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-[14px]">
            <div className="flex justify-between"><dt className="text-slate-600">Gói</dt><dd className="font-medium text-slate-900">{PLANS[plan].name}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Số lượng</dt><dd className="font-medium text-slate-900">{quantity} {PLANS[plan].unit}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-600">Nhận ảnh</dt><dd className="font-medium text-slate-900">{method === 'print' ? 'In và giao' : 'File số'}</dd></div>
            {method === 'print' && (
              <>
                <div className="flex justify-between"><dt className="text-slate-600">Tiền in</dt><dd className="font-medium text-slate-900">{fmt(printFee)}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-600">Phí giao</dt><dd className="font-medium text-slate-900">{fmt(shipFee)}</dd></div>
              </>
            )}
            <div className="flex justify-between border-t border-slate-100 pt-3 text-[16px]"><dt className="font-semibold text-slate-900">Tổng cộng</dt><dd className="font-bold text-[#CC3A6A]">{fmt(total)}</dd></div>
          </dl>
          {method === 'print' && <p className="mt-2 text-[12.5px] leading-snug text-slate-500">Chưa gồm phí in và giao hàng.</p>}
          <button
            type="button"
            onClick={proceed}
            className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#E5497B] text-[15px] font-semibold text-white transition-colors hover:bg-[#CC3A6A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5497B]"
          >
            Tiếp tục thanh toán
          </button>
        </aside>
      </div>
    </section>
  );
}
