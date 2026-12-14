/** Đơn trả phí đã thanh toán: chờ nhân viên kiểm tra, đạt thì hiện ảnh và cho tải ngay tại đây. */
import { useEffect, useState, type ReactNode } from 'react';
import { AlertCircle, Clock, Download } from 'lucide-react';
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

export function PhotoCheck({ order, format, options }: { order: Order; format: FileFormat; options: ReactNode }) {
  const { setOrder } = useWizard();
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const id = order.photoId;
  const url = `/api/photos/${id}/delivery/file`;
  const approved = result?.verdict === 'approved';
  const final = approved || result?.verdict === 'rejected';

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

  const download = async () => {
    setError(null);
    try {
      const canvas = await loadCanvas(url);
      if (!canvas) throw new Error('missing');
      downloadBlob(await encodePrintFile(canvas, format, { width: canvas.width, height: canvas.height }), `pixaid-${order.code}.${format}`);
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
    return (
      <p role="status" className="mt-2 flex items-start gap-2 rounded-xl bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-900">
        <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        {id
          ? 'Nhân viên đang kiểm tra ảnh của bạn. Ảnh đạt sẽ hiện ngay tại đây; bạn có thể giữ trang này mở.'
          : `Chưa gửi được ảnh để kiểm tra. Vui lòng liên hệ PixaID kèm mã đơn ${order.code}.`}
      </p>
    );
  }
  return (
    <>
      <h2 className="mt-4 text-[16px] font-semibold text-slate-900">Ảnh của bạn đã đạt</h2>
      <img src={url} alt="Ảnh thẻ đã được nhân viên kiểm tra" className="mx-auto mt-3 max-h-80 rounded-lg border border-slate-200" />
      {options}
      {error && (
        <p role="alert" className="mt-4 text-[14px] text-red-700">
          {error}
        </p>
      )}
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          onClick={() => void download()}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#E5497B] px-6 text-[15px] font-semibold text-white hover:bg-[#CC3A6A]"
        >
          <Download className="h-4 w-4" aria-hidden /> Tải ảnh
        </button>
      </div>
    </>
  );
}
