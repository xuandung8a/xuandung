import { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { useWizard, type CheckItem } from '../wizard';
import { measure, straighten } from '../imageTools';
import { AUTO_STRAIGHTEN } from '../rotate';
import '../resultDialog.css';
import { StatusGuide, type StatusGuideHandle } from '../StatusGuide';
import { analyzeFace, isStrictDoc, RULES, type QualityReport } from '../faceQuality';

// thứ tự quan trọng khi chỉ hiện 2 mục: lỗi ảnh hưởng chất lượng và việc cơ quan nhận ảnh đứng trước
const IMPORTANT = ['one', 'eyes', 'clear', 'light', 'straight', 'sharp', 'mouth', 'head', 'position', 'glasses', 'ears', 'brows'];

const BASE: CheckItem[] = [
  ...RULES.map(([id, label]) => ({ id, label, status: 'pending' as const })),
  { id: 'overall', label: 'Đánh giá khả năng đáp ứng tiêu chuẩn ảnh thẻ', status: 'pending' },
];

const autoDone = new Set<string>();
/** vòng xoay tối thiểu, để khách kịp thấy ảnh đang được kiểm tra */
const SPIN_MS = 1500;
/** ảnh đạt thì giữ bảng kết quả chừng này rồi mới sang bước sau */
const LEAVE_MS = 1200;

export function StepCheck() {
  const guide = useRef<StatusGuideHandle>(null);
  const W = useWizard();
  const { checks, checksDone, setChecks, setChecksDone, work, image, doc, size, clearImage, go, bump, jump, next } = W;
  const started = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(checksDone);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  useEffect(() => {
    // đếm từ lúc chấm xong: bộ chấm làm đơ trang, đếm từ lúc mở bảng thì vòng xoay gần như không kịp chạy
    if (shown || !checksDone) return;
    const t = setTimeout(() => setShown(true), SPIN_MS);
    return () => clearTimeout(t);
  }, [shown, checksDone]);

  useEffect(() => {
    if (checksDone || started.current || !work.current.original) return;
    started.current = true;
    let cancelled = false;

    const patch = (id: string, p: Partial<CheckItem>) => setChecks((cur) => (cur ?? BASE).map((c) => (c.id === id ? { ...c, ...p } : c)));

    const strict = isStrictDoc(doc?.id);

    void (async () => {
      const orig = work.current.original!;
      setChecks(BASE);
      patch('one', { status: 'checking' });

      let report: QualityReport | null = null;
      try {
        report = await analyzeFace(orig, { strict });
      } catch {
        report = null; // không tải được mô hình: để khách tự kiểm tra
      }
      if (cancelled) return;
      work.current.metrics = measure(orig);
      work.current.faceSupported = !!report;
      work.current.face = report?.face ?? null;
      let turned = 0;
      if (AUTO_STRAIGHTEN && report?.passed && report.face) {
        const fixed = straighten(orig, report.face);
        work.current.original = fixed.canvas;
        work.current.face = fixed.face;
        turned = fixed.degrees;
      }

      for (const [id] of RULES) {
        const rule = report?.rules.find((x) => x.id === id);
        if (!rule || rule.ok === null) patch(id, { status: 'na', detail: report ? 'Cần có đúng một khuôn mặt để xét mục này.' : 'Không tải được bộ kiểm tra tự động. Hãy tự kiểm tra mục này.' });
        else if (rule.warning) patch(id, { status: 'warn', hint: rule.warning });
        else if (rule.ok) patch(id, { status: 'pass', detail: id === 'straight' && turned ? `Đầu lệch ${Math.abs(turned).toFixed(1)}°, đã tự xoay thẳng.` : undefined });
        else patch(id, { status: 'fail', hint: rule.message });
      }

      // nhắc lại các lưu ý vàng ở bước xem trước
      work.current.notes = report
        ? report.rules
            .filter((r) => r.warning && r.ok !== false)
            .sort((a, b) => IMPORTANT.indexOf(a.id) - IMPORTANT.indexOf(b.id))
            .map((r) => r.warning as string)
        : [];

      patch('overall', !report
        ? { status: 'warn', detail: 'Hãy tự đối chiếu ảnh với tiêu chuẩn.' }
        : report.passed
          ? report.rules.some((r) => r.warning)
            ? { status: 'warn', detail: 'Ảnh dùng được nhưng nên cải thiện để kết quả đẹp hơn.' }
            : { status: 'pass', detail: 'Tất cả các mục đều đạt.' }
          : { status: 'fail', detail: 'Ảnh chưa đủ điều kiện để xử lý.', hint: 'Hãy chụp lại hoặc chọn ảnh khác theo gợi ý ở trên.' });
      setChecksDone(true);
      bump();
    })();

    return () => {
      cancelled = true;
      started.current = false;
    };
    // chỉ chạy một lần cho mỗi ảnh
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checksDone, image?.url]);

  // đạt hết thì tự sang bước tạo ảnh (chỉ một lần cho mỗi ảnh)
  useEffect(() => {
    const url = image?.url;
    if (!checksDone || !shown || !url) return;
    const overall = (checks ?? []).find((c) => c.id === 'overall');
    if (overall?.status !== 'pass') return;
    if (autoDone.has('check:' + url)) return;
    const key = 'check:' + url;
    const t = setTimeout(() => { autoDone.add(key); jump(5); }, LEAVE_MS);
    return () => clearTimeout(t);
  }, [checksDone, shown, checks, image?.url, jump]);

  const list = checks ?? BASE;
  const ready = checksDone && shown;
  const hasFail = list.some((c) => c.status === 'fail');
  const overall = list.find((c) => c.id === 'overall');
  const leaving = ready && !!image && !autoDone.has('check:' + image.url) && overall?.status === 'pass';
  // chỉ nêu mục cần sửa; có mục không đạt thì chỉ nêu các mục đó
  // chỉ hiện tối đa 2 mục quan trọng nhất để hộp gọn
  const rank = (id: string) => {
    const i = IMPORTANT.indexOf(id);
    return i < 0 ? IMPORTANT.length : i;
  };
  const issues = list
    .filter((c) => c.id !== 'overall' && (hasFail ? c.status === 'fail' : c.status === 'warn'))
    .sort((a, b) => rank(a.id) - rank(b.id))
    .slice(0, 2);
  const unchecked = ready && !hasFail && !work.current.faceSupported;

  const pickAnother = () => {
    clearImage();
    go(1);
  };

  // có cảnh báo vàng: ảnh dùng được nhưng chưa chuẩn, hỏi khách có muốn tiếp tục không
  const warned = ready && !hasFail && !unchecked && issues.length > 0;
  // ảnh phủ kín khung; khi phải cắt bớt thì giữ khuôn mặt ở trong khung
  const faceBox = work.current.face?.box;
  const origH = work.current.original?.height;
  const photoY = faceBox && origH ? Math.round(Math.min(0.85, Math.max(0.15, (faceBox.y + faceBox.h / 2) / origH)) * 100) : 25;
  const title = !ready ? 'Đang kiểm tra' : hasFail ? 'Chưa đạt yêu cầu' : unchecked ? 'Chưa kiểm tra được' : warned ? 'Ảnh chưa chuẩn, vẫn tiếp tục?' : 'Đạt yêu cầu';
  const tone = !ready ? 'wait' : hasFail ? 'bad' : unchecked || warned ? 'warn' : 'ok';

  return (
    <dialog
      ref={dialog}
      aria-labelledby="check-title"
      data-tone={tone}
      onCancel={(e) => e.preventDefault()}
      className="pxd m-auto w-[min(92vw,320px)] overflow-hidden p-0 text-center shadow-2xl"
    >
      <div className="px-5 pb-4 pt-5">
        <div className="pxd-photo -mx-5 -mt-5">
          {image && (
            <span className="pxd-img" style={{ aspectRatio: size ? `${size.wMm} / ${size.hMm}` : '3 / 4', maxHeight: '46vh' }}>
              <img src={image.url} alt="Ảnh của bạn" style={{ objectFit: 'cover', objectPosition: `50% ${photoY}%` }} />
            </span>
          )}
        </div>
        <div role="status">
          <h2 key={title} id="check-title" className="pxd-title mt-4 text-[17px] font-semibold leading-tight tracking-tight">
            {title}
          </h2>
        </div>
        {ready && !(hasFail || warned) && (
          <p className="mt-1 text-[13px] text-[#4f8a66]">
            {[doc?.name.replace(/^Ảnh (.)/, (_, c: string) => c.toUpperCase()), size?.label].filter(Boolean).join(' · ')}
          </p>
        )}

        {!ready && (
          <>
            <p className="mt-2 text-[12px] leading-snug text-[#4f8a66]">Kiểm tra khuôn mặt, ánh sáng và chất lượng ảnh</p>
            <div className="pxd-track" aria-hidden>
              <span className="pxd-indet" />
            </div>
          </>
        )}

        {unchecked && <p className="mt-4 text-[13px] leading-snug text-[#5B6B7F]">{overall?.detail}</p>}
        {ready && !unchecked && issues.length > 0 && (
          <ul className="mt-4 max-h-[30vh] overflow-y-auto border-t border-[#e3e8ef] text-left">
            {issues.map((c) => (
              <li key={c.id} className="border-b border-[#e3e8ef] py-2 text-[10.5px] leading-snug text-[#5B6B7F]">
                <b className="font-semibold text-[#0F1B26]">{c.label}.</b>{' '}
                <span className={c.status === 'warn' ? 'font-medium text-[#B7791F]' : undefined}>{c.hint ?? c.detail}</span>
                <button type="button" onClick={() => guide.current?.open()} aria-label="Ý nghĩa các màu kiểm tra" className="ml-0.5 inline-flex rounded-full align-[-2px] text-[#1646E8] hover:bg-[#EEF4FF] focus-visible:outline-2 focus-visible:outline-[#1646E8]">
                  <Info className="h-3.5 w-3.5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}

        <StatusGuide ref={guide} />

        {ready && !leaving && (
          <div className="mt-4 flex flex-col gap-2">
            {!hasFail && (
              <button type="button" onClick={next} className="pxd-primary h-10 rounded text-[14px] font-medium">
                Tiếp tục
              </button>
            )}
            <button
              type="button"
              onClick={pickAnother}
              className={`h-10 rounded text-[14px] font-medium ${hasFail ? 'pxd-primary' : 'border border-[#d5dbe5] text-[#0F1B26] hover:bg-[#f5f7fa]'}`}
            >
              Chọn ảnh khác
            </button>
          </div>
        )}
      </div>

      {leaving && (
        <div aria-hidden className="h-1 bg-[#e3e8ef]">
          <div className="pxd-bar h-full origin-left" style={{ animation: `check-leave ${LEAVE_MS}ms linear forwards` }} />
          <style>{'@keyframes check-leave { from { transform: scaleX(0) } to { transform: scaleX(1) } }'}</style>
        </div>
      )}
    </dialog>
  );
}
