import { skinLit } from '../skinLight';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Check, Download, Lock } from 'lucide-react';
import { PLANS, useWizard, type Order, type TrackStep } from '../wizard';
import { cropRect } from '../imageTools';
import { BG_OPTIONS } from '../docTypes';
import { api, backendReady, track } from '../../../lib/backend';
import { BankTransfer } from '../BankTransfer';
import { priceOf, useSettings } from '../../../lib/settings';
import { sendOrder, sendPhoto } from '../../staff/store';
import { downloadBlob, encodePrintFile, renderSheet, type FileFormat } from '../../print/export';
import { DEFAULT_SHEET, planSheet } from '../../print/layout.ts';
import { SheetPanel } from '../../print/SheetPanel';
import { MIN_PRINT_DPI, PRINT_DPI, effectiveDpi } from '../../print/sizes.ts';
import { cleanContact } from '../contact';
import { PhotoCheck } from '../PhotoCheck';
import { currentCut, fmt, newCode, renderCurrent, saveOrder } from '../orderUtils';

function Timeline({ steps }: { steps: TrackStep[] }) {
  return (
    <ol className="mt-4 space-y-0" aria-label="Trạng thái đơn hàng">
      {steps.map((s, i) => (
        <li key={s.label} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
                s.state === 'done' ? 'bg-emerald-600 text-white' : s.state === 'current' ? 'bg-[#E5497B] text-white ring-4 ring-[#FBD3DF]' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {s.state === 'done' ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : i + 1}
            </span>
            {i < steps.length - 1 && <span aria-hidden className={`w-0.5 flex-1 ${s.state === 'done' ? 'bg-emerald-300' : 'bg-slate-200'}`} style={{ minHeight: 22 }} />}
          </div>
          <p className={`pb-4 text-[14px] ${s.state === 'pending' ? 'text-slate-500' : 'font-semibold text-slate-900'}`}>
            {s.label}
            {s.state === 'current' && <span className="ml-2 text-[13px] font-medium text-[#CC3A6A]">Đang ở bước này</span>}
          </p>
        </li>
      ))}
    </ol>
  );
}

export function StepPay() {
  const W = useWizard();
  const settings = useSettings();
  const { printFee, shipFee } = settings;
  const { doc, size, outPx, bg, crop, outfit, version, work, plan, qty, delivery, review, req, order, setOrder, reset, back } = W;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [format, setFormat] = useState<FileFormat>('jpg');
  const [mode, setMode] = useState<'single' | 'sheet'>('single');
  const [sheet, setSheet] = useState(DEFAULT_SHEET);
  // đồng ý cho lưu ảnh lên máy chủ: mặc định không
  const [keep, setKeep] = useState(false);
  const [contact, setContact] = useState('');
  const [sync, setSync] = useState<string | null>(null);
  // đơn theo máy chủ: chỉ mời chuyển khoản khi máy chủ đã thật sự ghi nhận đơn
  const [server, setServer] = useState<{ code: string; status: string; total: number } | null>(null);

  const waiting = order?.status === 'Chờ thanh toán' ? order : null;
  useEffect(() => {
    if (!waiting || !backendReady) return;
    let stop = false;
    const check = async () => {
      try {
        const now = await api<{ status: string; total: number }>(`/orders/${waiting.code}/status`);
        if (stop) return;
        setServer({ code: waiting.code, ...now });
        if (now.status === 'paid' || now.status === 'done') {
          setOrder({
            ...waiting,
            status: 'Đã thanh toán',
            track: waiting.track.map((t, i) => ({ ...t, state: i < 2 ? 'done' : i === 2 ? 'current' : 'pending' })),
          });
        }
      } catch {
        /* chưa gửi xong hoặc mất mạng: lần sau hỏi lại */
      }
    };
    const first = setTimeout(check, 1500);
    const again = setInterval(check, 8000);
    return () => {
      stop = true;
      clearTimeout(first);
      clearInterval(again);
    };
  }, [waiting, setOrder]);

  // ảnh thẻ đúng khổ, dùng chung cho tải ảnh đơn, xem trước tờ in và tờ in
  const outW = outPx?.w;
  const outH = outPx?.h;
  const photo = useMemo(() => {
    void version; // ảnh đang xử lý nằm trong ref, version đổi nghĩa là phải dựng lại
    return outW && outH ? renderCurrent(work.current, { w: outW, h: outH }, outW, bg, crop, false, outfit) : null;
  }, [work, outW, outH, bg, crop, outfit, version]);
  const sheetPlan = useMemo(() => (size ? planSheet({ photo: size, gapMm: sheet.gapMm, marginMm: sheet.marginMm }) : null), [size, sheet.gapMm, sheet.marginMm]);
  // ảnh gốc phải đủ điểm ảnh trong khung cắt thì in ra mới nét
  const { auto, original } = work.current;
  const sourceDpi = auto && original && outPx && size ? effectiveDpi(cropRect(auto, outPx.w / outPx.h, crop, original.width, original.height).h, size.hMm) : null;

  const isFree = plan === 'free';
  const quantity = plan === 'startup' ? qty : 1;
  const method = isFree ? 'digital' : delivery.method;
  const total = priceOf(settings, plan) * quantity + (method === 'print' ? printFee + shipFee : 0);
  // đơn in cần PixaID có ảnh, nên khách phải đồng ý lưu ảnh mới đặt được
  const needPhoto = !isFree && backendReady && !keep;
  // đã cho lưu ảnh thì cần cách báo lại nếu ảnh phải chụp lại
  const needContact = keep && !(isFree ? cleanContact(contact) : cleanContact(contact)?.includes('@'));
  const asSheet = isFree && mode === 'sheet';
  const noRoom = asSheet && !sheetPlan?.slots.length;

  const downloadFile = async () => {
    setError(null);
    setBusy(true);
    try {
      if (!outPx || !size || !photo) throw new Error('render');
      const out = asSheet && sheetPlan ? renderSheet(photo, sheetPlan, sheet.guides) : photo;
      const expected = asSheet && sheetPlan ? { width: sheetPlan.widthPx, height: sheetPlan.heightPx } : { width: outPx.w, height: outPx.h };
      // tệp được ghi DPI rồi đọc lại để chắc chắn đúng kích thước trước khi giao
      const blob = await encodePrintFile(out, format, expected);
      const name = `pixaid-${doc?.id ?? 'anh'}-${size.wMm}x${size.hMm}mm${asSheet ? '-to-in-10x15cm' : ''}.${format}`;
      downloadBlob(blob, name);
      // đếm riêng lượt tải của gói Free, đơn file số và đơn in
      track(isFree ? 'photo_saved' : method === 'print' ? 'saved_print' : 'saved_file');
    } catch {
      setError('Không tạo được file ảnh. Hãy quay lại bước xem trước và thử lại.');
      return false;
    } finally {
      setBusy(false);
    }
    return true;
  };

  const base = async (): Promise<Omit<Order, 'track' | 'status'>> => ({
    ...(await newCode()),
    createdAt: new Date().toISOString(),
    docName: doc?.name ?? '',
    sizeLabel: size?.label ?? '',
    country: req.country,
    purpose: req.purpose,
    notes: req.notes.trim(),
    plan,
    qty: quantity,
    delivery: method,
    total,
    review: !isFree && review,
    address: method === 'print' ? `${delivery.name}, ${delivery.phone}, ${delivery.address}` : undefined,
  });

  const litCut = (cut: HTMLCanvasElement | null, base: HTMLCanvasElement | null, light: Parameters<typeof skinLit>[2]) =>
    bg === 'original' || !cut || !base ? null : skinLit(cut, base, light);

  /** Gửi đơn trả phí, và ảnh nếu khách đồng ý. Lỗi mạng không chặn việc tải ảnh. */
  const send = async (o: Order) => {
    if (!backendReady || (o.plan === 'free' && !keep)) return;
    setSync('Đang gửi tới PixaID...');
    try {
      if (o.plan !== 'free') await sendOrder(o);
      const { auto, original, restored, enhance, dressed, cutout } = work.current;
      if (keep && auto && original && outPx && photo) {
        const { id } = await sendPhoto({
          orderCode: o.code,
          orderKey: o.key,
          contact: cleanContact(contact) ?? '',
          docName: o.docName,
          sizeLabel: o.sizeLabel,
          settings: { outW: outPx.w, outH: outPx.h, auto, crop, bgColor: bg === 'original' ? null : BG_OPTIONS[bg].color, enhance: null },
          // ánh sáng đã áp riêng vào vùng da, nhân viên nhận đúng ảnh khách đã xem
          original: skinLit(restored ?? original, restored ?? original, enhance),
          cutout: litCut(currentCut(work.current, outfit), dressed[outfit] ?? cutout, enhance),
          result: photo,
        });
        if (o.plan !== 'free') {
          const withPhoto = { ...o, photoId: id };
          saveOrder(withPhoto);
          setOrder((now) => (now && now.code === o.code ? { ...now, photoId: id } : now));
        }
      }
      setSync(keep ? `Đã gửi. PixaID lưu ảnh của bạn tối đa ${settings.retentionDays} ngày; muốn xóa sớm hãy báo mã đơn cho chúng tôi.` : 'Đã gửi đơn hàng tới PixaID.');
    } catch {
      setSync('Chưa gửi được tới PixaID. Hãy liên hệ chúng tôi kèm mã đơn hàng.');
    }
  };

  const freeDownload = async () => {
    if (!(await downloadFile())) return;
    const o: Order = {
      ...(await base()),
      status: 'Đã tải ảnh miễn phí',
      track: [
        { label: 'Đã tiếp nhận yêu cầu', state: 'done' },
        { label: 'Đã tạo ảnh thẻ', state: 'done' },
        { label: 'Đã tải ảnh về thiết bị', state: 'done' },
      ],
    };
    saveOrder(o);
    setOrder(o);
    void send(o);
  };

  const placeOrder = async () => {
    setBusy(true);
    const track: TrackStep[] = [
      { label: 'Đã ghi nhận đơn hàng', state: 'done' },
      { label: 'Thanh toán', state: 'current' },
      ...(backendReady ? [{ label: 'Nhân viên kiểm tra ảnh', state: 'pending' as const }] : []),
      { label: method === 'print' ? 'In ảnh và giao hàng' : 'Tải file ảnh HD', state: 'pending' },
    ];
    const o: Order = { ...(await base()), status: 'Chờ thanh toán', track };
    setBusy(false);
    saveOrder(o);
    setOrder(o);
    void send(o);
  };

  /* ---------- lựa chọn tệp tải về ---------- */
  const downloadOptions = (
    <>
      {isFree && (
        <fieldset className="mt-6">
          <legend className="text-[15px] font-semibold text-slate-900">Kiểu tải</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(
              [
                ['single', 'Ảnh đơn', outPx ? `Một ảnh ${size?.label}, ${outPx.w}×${outPx.h} px, ${PRINT_DPI} DPI.` : ''],
                ['sheet', 'Tờ in 10×15 cm', 'Nhiều ảnh trên một tờ để in rồi cắt.'],
              ] as const
            ).map(([id, name, note]) => (
              <label key={id} className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3 text-[14px] ${mode === id ? 'border-[#E5497B]' : 'border-slate-200'}`}>
                <input type="radio" name="mode" className="mt-1 accent-[#E5497B]" checked={mode === id} onChange={() => setMode(id)} />
                <span>
                  <span className="block font-semibold text-slate-900">{name}</span>
                  <span className="block text-[13px] leading-snug text-slate-600">{note}</span>
                </span>
              </label>
            ))}
          </div>
          {asSheet && size && sheetPlan && <SheetPanel photo={photo} size={size} plan={sheetPlan} value={sheet} onChange={setSheet} />}
          {sourceDpi !== null && sourceDpi < MIN_PRINT_DPI && (
            <p className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-[13px] leading-snug text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Ảnh gốc chỉ đủ khoảng {Math.round(sourceDpi)} DPI cho khổ này nên in ra có thể hơi mờ. Hãy dùng ảnh nét hơn hoặc chọn khổ nhỏ hơn.
            </p>
          )}
        </fieldset>
      )}

      <fieldset className="mt-6">
        <legend className="text-[15px] font-semibold text-slate-900">Định dạng tệp</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {(
            [
              ['jpg', 'JPG', 'Dung lượng nhẹ, hợp để nộp hồ sơ và in.'],
              ['png', 'PNG', 'Không nén mất dữ liệu, màu nền đúng tuyệt đối.'],
            ] as const
          ).map(([id, name, note]) => (
            <label key={id} className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3 text-[14px] ${format === id ? 'border-[#E5497B]' : 'border-slate-200'}`}>
              <input type="radio" name="format" className="mt-1 accent-[#E5497B]" checked={format === id} onChange={() => setFormat(id)} />
              <span>
                <span className="block font-semibold text-slate-900">{name}</span>
                <span className="block text-[13px] leading-snug text-slate-600">{note}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </>
  );
  const errorBox = error && (
    <p role="alert" className="mt-4 flex items-start gap-2 text-[14px] text-red-700">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
    </p>
  );

  /* ---------- sau khi đặt ---------- */
  if (order) {
    const paid = order.status !== 'Chờ thanh toán';
    return (
      <section aria-labelledby="step-title" className="mx-auto max-w-[620px]">
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <Check className="h-7 w-7" strokeWidth={3} aria-hidden />
          </span>
          <h1 id="step-title" className="mt-5 text-[28px] font-bold leading-tight tracking-tight text-slate-900 md:text-[34px]">
            {order.plan === 'free' ? 'Ảnh của bạn đã được tải về.' : paid ? 'Đã nhận thanh toán của bạn.' : 'Đã ghi nhận đơn hàng của bạn.'}
          </h1>
        </div>

        <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-[14px]">
          {[
            ['Mã đơn hàng', order.code],
            ['Loại ảnh', `${order.docName} · ${order.sizeLabel}`],
            ['Quốc gia và mục đích', `${order.country} · ${order.purpose}`],
            ['Gói dịch vụ', `${PLANS[order.plan].name} · ${order.qty} ${PLANS[order.plan].unit}`],
            ['Nhận ảnh', order.delivery === 'print' ? 'In ảnh và giao tận nhà' : 'File ảnh kỹ thuật số'],
            ...(order.review ? [['Kiểm duyệt', 'Có chuyên viên kiểm duyệt']] : []),
            ...(order.notes ? [['Yêu cầu riêng', order.notes]] : []),
            ['Tổng cộng', fmt(order.total)],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 p-3.5">
              <dt className="shrink-0 text-slate-500">{k}</dt>
              <dd className="text-right font-semibold text-slate-900">{v}</dd>
            </div>
          ))}
        </dl>

        {sync && (
          <p role="status" className="mt-4 text-center text-[13.5px] text-slate-600">
            {sync}
          </p>
        )}

        <h2 className="mt-8 text-[16px] font-semibold text-slate-900">Trạng thái đơn hàng</h2>
        <Timeline steps={order.track} />

        {!paid &&
          (server?.code === order.code && server.status === 'pending' ? (
            <BankTransfer code={order.code} total={server.total} />
          ) : (
            <p className="mt-2 rounded-xl bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-900">
              {server?.code === order.code
                ? 'Đơn này đã bị hủy hoặc hoàn tiền. Vui lòng không chuyển khoản và liên hệ PixaID nếu cần hỗ trợ.'
                : 'Đang chờ máy chủ ghi nhận đơn. Nếu chờ lâu, hãy liên hệ PixaID theo số hotline ở cuối trang và chưa chuyển khoản.'}
            </p>
          ))}

        {paid && backendReady && order.plan !== 'free' ? (
          <PhotoCheck order={order} format={format} options={downloadOptions} />
        ) : (
          paid && (
            <>
              <h2 className="mt-4 text-[16px] font-semibold text-slate-900">Tải thêm</h2>
              {downloadOptions}
              {errorBox}
            </>
          )
        )}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {paid && backendReady && order.plan !== 'free' ? null : paid ? (
            <button
              type="button"
              onClick={() => void downloadFile()}
              disabled={busy || noRoom}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 text-[15px] font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5497B] disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden /> {asSheet ? 'Tải tờ in' : 'Tải ảnh'}
            </button>
          ) : (
            <button type="button" disabled className="inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-6 text-[15px] font-semibold text-slate-400">
              <Lock className="h-4 w-4" aria-hidden /> Tải file HD sau khi thanh toán
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#E5497B] px-6 text-[15px] font-semibold text-white hover:bg-[#CC3A6A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5497B]"
          >
            Tạo ảnh khác
          </button>
          <Link to="/" className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-[15px] font-semibold text-slate-800 hover:bg-slate-50">
            Về trang chủ
          </Link>
        </div>
      </section>
    );
  }

  /* ---------- trước khi đặt ---------- */
  return (
    <section aria-labelledby="step-title" className="mx-auto max-w-[620px]">
      <h1 id="step-title" className="text-[28px] font-bold leading-tight tracking-tight text-slate-900 md:text-[34px]">
        Thanh toán và nhận ảnh.
      </h1>
      <p className="mt-2 text-[16px] leading-relaxed text-slate-600">Kiểm tra lần cuối thông tin đơn hàng rồi {isFree ? 'tải ảnh về' : 'ghi nhận đơn'}.</p>

      <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-[14px]">
        {[
          ['Loại ảnh', `${doc?.name} · ${size?.label}`],
          ['Quốc gia và mục đích', `${req.country} · ${req.purpose}`],
          ['Gói dịch vụ', `${PLANS[plan].name} · ${quantity} ${PLANS[plan].unit}`],
          ['Nhận ảnh', method === 'print' ? 'In ảnh và giao tận nhà' : 'File ảnh kỹ thuật số'],
          ...(method === 'print' ? [['Giao tới', `${delivery.name}, ${delivery.phone}, ${delivery.address}`]] : []),
          ...(!isFree && review ? [['Kiểm duyệt', 'Có chuyên viên kiểm duyệt']] : []),
          ...(method === 'print' ? [['Tiền in', fmt(printFee)], ['Phí giao', fmt(shipFee)]] : []),
          ['Tổng cộng', fmt(total)],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 p-3.5">
            <dt className="shrink-0 text-slate-500">{k}</dt>
            <dd className="text-right font-semibold text-slate-900">{v}</dd>
          </div>
        ))}
      </dl>

      {!isFree && (
        <fieldset className="mt-6">
          <legend className="text-[15px] font-semibold text-slate-900">Phương thức thanh toán</legend>
          <label className="mt-3 flex items-center gap-3 rounded-lg border border-[#E5497B] bg-white p-3 text-[14px] text-slate-900">
            <input type="radio" name="pay" checked readOnly className="accent-[#E5497B]" /> Chuyển khoản ngân hàng / VietQR
          </label>
          <p className="mt-2 text-[13px] leading-snug text-slate-600">Mã QR hiện ra sau khi ghi nhận đơn. PixaID xác nhận thủ công rồi bạn mới tải được ảnh.</p>
        </fieldset>
      )}

      {downloadOptions}

      {backendReady && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-[13.5px] leading-relaxed text-slate-700">
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#E5497B]" />
            <span>
              Tôi đồng ý cho PixaID lưu ảnh gốc và ảnh thẻ của tôi tối đa {settings.retentionDays} ngày để nhân viên xem lại và chỉnh sửa. {isFree ? 'Không bắt buộc.' : 'Bắt buộc với đơn trả phí, vì nhân viên cần ảnh để kiểm tra trước khi giao.'}{' '}
              <Link to="/bao-ve-du-lieu" target="_blank" className="font-semibold underline">
                Dữ liệu khuôn mặt
              </Link>
            </span>
          </label>
          {keep && (
            <label className="mt-3 block">
              <span className="block font-semibold text-slate-900">{isFree ? 'Số điện thoại hoặc email' : 'Email nhận ảnh'}</span>
              <span className="block text-slate-600">{isFree ? 'Để PixaID báo nếu ảnh cần chụp lại.' : 'Ảnh đạt sẽ được gửi tới email này.'} Được xóa cùng ảnh.</span>
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                maxLength={120}
                autoComplete="email"
                aria-invalid={Boolean(contact) && needContact}
                placeholder={isFree ? '0912 345 678 hoặc ban@example.com' : 'ban@example.com'}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] outline-none focus:border-[#E5497B]"
              />
              {contact && needContact && <span className="mt-1 block text-red-700">{isFree ? 'Số điện thoại hoặc email chưa đúng.' : 'Email chưa đúng.'}</span>}
            </label>
          )}
          {!isFree && <p className="mt-2 text-slate-600">Khi ghi nhận đơn, thông tin đơn hàng (gồm ghi chú và địa chỉ giao nếu có) được gửi tới PixaID.</p>}
        </div>
      )}

      {errorBox}

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={back}
          className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-[15px] font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5497B]"
        >
          Quay lại
        </button>
        {isFree ? (
          <button
            type="button"
            onClick={() => void freeDownload()}
            disabled={busy || noRoom || needContact}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#E5497B] px-8 text-[15px] font-semibold text-white hover:bg-[#CC3A6A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5497B] disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden /> {busy ? 'Đang tạo ảnh...' : asSheet ? 'Tải tờ in miễn phí' : 'Tải ảnh miễn phí'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void placeOrder()}
            disabled={needPhoto || needContact || busy}
            title={needPhoto ? 'Hãy đồng ý cho PixaID lưu ảnh để nhân viên kiểm tra' : undefined}
            className="disabled:cursor-not-allowed disabled:opacity-50 inline-flex h-12 items-center justify-center rounded-lg bg-[#E5497B] px-8 text-[15px] font-semibold text-white hover:bg-[#CC3A6A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5497B]"
          >
            Ghi nhận đơn hàng
          </button>
        )}
      </div>
    </section>
  );
}
