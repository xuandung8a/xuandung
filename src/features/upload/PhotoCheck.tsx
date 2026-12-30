/** Đơn trả phí đã thanh toán: chờ nhân viên kiểm tra, đạt thì hiện ảnh và cho tải ngay tại đây. */
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Check, Download, IdCard, Ruler } from 'lucide-react';
import { api, track } from '../../lib/backend';
import { loadCanvas } from '../staff/store';
import { downloadBlob, encodePrintFile, type FileFormat } from '../print/export';
import { useWizard, type Order } from './wizard';

const REASON: Record<string, string> = {
  blurry: 'ảnh mờ',
  lighting: 'ánh sáng chưa đạt',
  background: 'nền chưa sạch',
  edges: 'viền tóc, vai bị lỗi',
  face: 'khuôn mặt chưa đạt',
  size: 'sai kích thước hoặc tỉ lệ',
};

interface Result {
  verdict: 'pending' | 'approved' | 'rejected';
  reason: string | null;
}

/** last: bước cuối, chỉ hiện sau khi nhân viên duyệt ảnh đạt. */
export function PhotoCheck({ order, format, options, last, sheetCard, local }: { order: Order; format: FileFormat; options: ReactNode; last?: ReactNode; sheetCard?: ReactNode; /** ảnh có sẵn trên máy: hiện luôn, không chờ duyệt */ local?: HTMLCanvasElement | null }) {
  const { setOrder } = useWizard();
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ratio, setRatio] = useState(0.75);
  const [frameEl, setFrameEl] = useState<HTMLDivElement | null>(null);
  const [frameSize, setFrameSize] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    if (!frameEl) return;
    const ro = new ResizeObserver(() => {
      const w = frameEl.clientWidth;
      const h = frameEl.clientHeight;
      setFrameSize((old) => (old && old.w === w && old.h === h ? old : { w, h }));
    });
    ro.observe(frameEl);
    return () => ro.disconnect();
  }, [frameEl]);
  // chùm sáng toả ra từ tâm mặt hai đèn softbox (toạ độ trong ảnh nền 1673×940, ảnh phủ kín khung) tới hai mép ảnh thẻ
  const beams = (() => {
    if (!frameSize) return null;
    const { w, h } = frameSize;
    const k = Math.max(w / 1673, h / 940);
    const ox = (1673 * k - w) / 2;
    const oy = (940 * k - h) / 2;
    const at = (x: number, y: number) => ({ x: x * k - ox, y: y * k - oy });
    const ph = h - 48;
    const pw = ph * ratio;
    const x0 = (w - pw) / 2;
    const x1 = x0 + pw;
    return {
      w,
      h,
      l: [at(397, 278), { x: x0, y: 24 }, { x: x0, y: 24 + ph }],
      r: [at(1340, 298), { x: x1, y: 24 }, { x: x1, y: 24 + ph }],
    };
  })();
  const id = order.photoId;
  const localUrl = useMemo(() => local?.toDataURL('image/jpeg', 0.95), [local]);
  const url = localUrl ?? `/api/photos/${id}/delivery/file`;
  const approved = !!local || result?.verdict === 'approved';
  const final = approved || result?.verdict === 'rejected';

  // tab đổi tên để khách đang xem trang khác vẫn biết khi ảnh được duyệt
  useEffect(() => {
    const before = document.title;
    if (approved) document.title = local ? 'Ảnh thẻ đã sẵn sàng · PixaID' : 'Ảnh đã được duyệt · PixaID';
    else if (id && !final) document.title = 'Đang chờ kiểm tra ảnh · PixaID';
    return () => {
      document.title = before;
    };
  }, [approved, final, id]);

  // ảnh đã duyệt thì header hiện lại Nâng cấp, giỏ hàng, Đăng nhập (lúc thanh toán thì ẩn)
  useEffect(() => {
    if (!approved) return;
    document.documentElement.classList.add('pay-done');
    return () => document.documentElement.classList.remove('pay-done');
  }, [approved]);

  // đang chờ duyệt mà đóng tab thì trình duyệt hỏi lại, vì hệ thống chưa có chỗ tra cứu đơn để quay lại sau
  useEffect(() => {
    if (!id || final) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [id, final]);

  useEffect(() => {
    if (!id || final) return;
    let stop = false;
    const check = () =>
      api<Result>(`/photos/${id}/delivery`)
        .then((r) => {
          if (stop) return;
          setResult(r);
          // đạt: bước kiểm tra xong, chuyển sang bước giao ảnh
          if (r.verdict === 'approved') {
            setOrder((now) => now && { ...now, track: now.track.map((t, i, all) => ({ ...t, state: i < all.length - 1 ? 'done' : 'current' })) });
          }
        })
        .catch(() => {
          /* mất mạng: lần sau hỏi lại */
        });
    void check();
    const again = setInterval(check, 8000);
    return () => {
      stop = true;
      clearInterval(again);
    };
  }, [id, final, setOrder]);

  const download = async (as: FileFormat = format) => {
    setError(null);
    try {
      const canvas = local ?? (await loadCanvas(url));
      if (!canvas) throw new Error('missing');
      downloadBlob(await encodePrintFile(canvas, as, { width: canvas.width, height: canvas.height }), `pixaid-${order.code}.${as}`);
      track(order.delivery === 'print' ? 'saved_print' : 'saved_file');
    } catch {
      setError('Không tải được ảnh. Hãy thử lại.');
    }
  };

  if (result?.verdict === 'rejected') {
    return (
      <p role="status" className="mt-2 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-[14px] leading-relaxed text-red-800">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        Ảnh chưa đạt{result.reason && REASON[result.reason] ? `: ${REASON[result.reason]}` : ''}. Vui lòng liên hệ PixaID kèm mã đơn {order.code} để được hướng dẫn chụp lại.
      </p>
    );
  }
  if (!approved) {
    // khung chờ nổi lên trên trang đang làm mờ; ảnh đạt thì khung tự biến mất
    const steps = [
      { label: 'Đã nhận ảnh', state: 'done' },
      { label: 'Kiểm tra ảnh', state: id ? 'current' : 'wait' },
      { label: 'Lưu ảnh', state: 'wait' },
    ];
    return createPortal(
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
        <div role="alertdialog" aria-modal="true" aria-labelledby="check-title" className="w-full max-w-[440px] overflow-hidden rounded-[24px] bg-white shadow-[0_28px_70px_-14px_rgba(15,23,42,0.5)]">
          <div className="bg-[linear-gradient(180deg,#E3ECFF_0%,#FFFFFF_100%)] px-7 max-md:px-3 pb-2 pt-9 text-center">
            <h2 id="check-title" className="max-md:whitespace-nowrap text-[20px] max-md:text-[17px] font-bold text-slate-900">
              {id ? 'Đang chờ nhân viên kiểm tra ảnh' : 'Chưa gửi được ảnh để kiểm tra'}
            </h2>
            <p className="mx-auto mt-2 max-w-[330px] text-[14px] leading-relaxed text-slate-600">
              {id
                ? (order.payment === 'cod' ? 'Đã ghi nhận đơn. Xin vui lòng chờ 1 - 5 phút để nhân viên xử lý ảnh.' : 'Thanh toán thành công. Xin vui lòng chờ 1 - 5 phút để nhân viên xử lý ảnh.')
                : `Vui lòng liên hệ PixaID kèm mã đơn ${order.code}.`}
            </p>
          </div>
          <ol className="mx-7 mt-5 flex items-start" aria-label="Tiến trình đơn hàng">
            {steps.map((st, i) => (
              <li key={st.label} className="relative flex flex-1 flex-col items-center text-center">
                {i > 0 && <span aria-hidden className={`absolute right-1/2 top-[13px] h-0.5 w-full ${st.state === 'wait' ? 'bg-slate-200' : 'bg-[#1D4ED8]'}`} />}
                <span
                  className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold ${
                    st.state === 'done' ? 'bg-[#1D4ED8] text-white' : st.state === 'current' ? 'border-2 border-[#1D4ED8] bg-white text-[#1D4ED8]' : 'border-2 border-slate-200 bg-white text-slate-400'
                  }`}
                >
                  {st.state === 'done' ? (
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                  ) : st.state === 'current' ? (
                    <svg viewBox="0 0 40 40" className="h-4 w-4 animate-[spin_1.6s_linear_infinite]" aria-hidden>
                      <circle cx="20" cy="20" r="16" fill="none" stroke="#DCE6FF" strokeWidth="6" />
                      <circle cx="20" cy="20" r="16" fill="none" stroke="#1D4ED8" strokeWidth="6" strokeLinecap="round" strokeDasharray="30 100" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </span>
                <span className={`mt-2 text-[12.5px] font-semibold ${st.state === 'wait' ? 'text-slate-400' : 'text-slate-800'}`}>{st.label}</span>
              </li>
            ))}
          </ol>
          {id && (
            <p className="mx-7 mb-7 mt-6 flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-amber-50 px-3 py-2.5 max-md:bg-transparent max-md:px-0 text-[12.5px] font-medium text-amber-800">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
              Vui lòng không đóng tab. Tải lại trang vẫn giữ đơn.
            </p>
          )}
        </div>
      </div>,
      document.body,
    );
  }
  // đơn in và giao: bên trái thông tin đơn, bên phải tờ in 9 ảnh
  if (sheetCard) {
    return (
      <div className="mt-1 grid items-stretch gap-3 md:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-3 [&>*:first-child]:flex-1">{last}</div>
        {sheetCard}
      </div>
    );
  }
  return (
    <div className="mt-1 grid items-stretch gap-3 md:grid-cols-[39fr_61fr]">
      <div className="flex h-full flex-col rounded-[16px] border border-[#E3E8F3] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex items-center justify-between gap-3 max-md:hidden">
          <h2 className="text-[15px] font-semibold leading-tight text-slate-900">Ảnh thẻ đã sẵn sàng</h2>
        </div>
        <div ref={setFrameEl} className="relative mt-3 max-md:mt-0 min-h-[240px] flex-1 overflow-hidden rounded-[12px] bg-slate-200 bg-cover bg-center" style={{ backgroundImage: "url('/login-studio-nohead.webp')" }}>
          {beams && (
            <svg aria-hidden className="pointer-events-none absolute inset-0" width={beams.w} height={beams.h}>
              <defs>
                <linearGradient id="pixa-beam-l" x1={beams.l[0].x} y1="0" x2={beams.l[1].x} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#DCE9FF" stopOpacity="0.32" />
                </linearGradient>
                <linearGradient id="pixa-beam-r" x1={beams.r[0].x} y1="0" x2={beams.r[1].x} y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#FFF6DC" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#FFE9B0" stopOpacity="0.34" />
                </linearGradient>
                <filter id="pixa-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1" /></filter>
              </defs>
              <polygon className="pixa-beam" points={beams.l.map((q) => `${q.x},${q.y}`).join(' ')} fill="url(#pixa-beam-l)" filter="url(#pixa-soft)" />
              <polygon className="pixa-beam" style={{ animationDelay: '-3s' }} points={beams.r.map((q) => `${q.x},${q.y}`).join(' ')} fill="url(#pixa-beam-r)" filter="url(#pixa-soft)" />
            </svg>
          )}
          <div className="absolute left-1/2 top-6 -translate-x-1/2" style={{ height: 'calc(100% - 3rem)', aspectRatio: ratio }}>
            <img src={url} onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight || 0.75)} alt={local ? 'Ảnh thẻ của bạn' : 'Ảnh thẻ đã được nhân viên kiểm tra'} className="relative block h-full w-full object-cover shadow-[0_16px_34px_-10px_rgba(15,23,42,0.55)]" />
            <span aria-hidden className="absolute -left-2.5 -top-2.5 h-4 w-4 border-l-2 border-t-2 border-white" />
            <span aria-hidden className="absolute -right-2.5 -top-2.5 h-4 w-4 border-r-2 border-t-2 border-white" />
            <span aria-hidden className="absolute -bottom-2.5 -left-2.5 h-4 w-4 border-b-2 border-l-2 border-white" />
            <span aria-hidden className="absolute -bottom-2.5 -right-2.5 h-4 w-4 border-b-2 border-r-2 border-white" />
          </div>
        </div>
        <dl className="mt-3 grid grid-cols-2 divide-x divide-slate-200 rounded-[12px] bg-[#F4F6FA] py-2">
          <div className="flex items-center gap-2 px-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-white text-[#1D4ED8] shadow-sm">
              <IdCard className="h-4 w-4" strokeWidth={1.8} aria-hidden />
            </span>
            <div className="min-w-0">
              <dt className="text-[11px] text-slate-500">Loại ảnh</dt>
              <dd className="whitespace-nowrap text-[12.5px] font-semibold leading-tight text-slate-900 first-letter:uppercase">{order.docName.replace(/^Ảnh\s+/i, '')}</dd>
            </div>
          </div>
          <div className="flex items-center gap-2 px-2.5 max-md:justify-end max-md:pr-6">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-white text-[#1D4ED8] shadow-sm">
              <Ruler className="h-4 w-4" strokeWidth={1.8} aria-hidden />
            </span>
            <div className="min-w-0">
              <dt className="text-[11px] text-slate-500">Kích thước</dt>
              <dd className="whitespace-nowrap text-[12.5px] font-semibold leading-tight text-slate-900">{order.sizeLabel.replace(/\s*×\s*/g, ' × ')}</dd>
            </div>
          </div>
        </dl>
        {options}
        {error && (
          <p role="alert" className="mt-3 text-[13.5px] text-red-700">
            {error}
          </p>
        )}
        <div className="mt-3 flex gap-2.5">
          <button
            type="button"
            onClick={() => void download()}
            className="inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#1D4ED8] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Download className="h-[18px] w-[18px]" aria-hidden /> Tải ảnh xuống
          </button>
          <button
            type="button"
            onClick={() => void download('png')}
            aria-label="Tải ảnh PNG"
            className="flex h-11 w-[64px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Download className="h-4 w-4" aria-hidden />
            <span className="text-[11px] font-semibold leading-none">PNG</span>
          </button>
        </div>
      </div>
      <div className="space-y-3">{last}</div>
    </div>
  );
}
