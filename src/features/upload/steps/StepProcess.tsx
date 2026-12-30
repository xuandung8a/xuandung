import { ensureSkinMask, skinLit, type Light } from '../skinLight';
import { useEffect, useRef, useState } from 'react';
import { SHIRTS } from '../outfits';
import '../resultDialog.css';
import { BG_OPTIONS } from '../docTypes';
import { useWizard, type ProcItem } from '../wizard';
import { personCutout } from '../../segmentation/cutout';
import { personMasks } from '../cutoutRefine';
import { isStrictDoc } from '../faceQuality';
import { autoCrop, headTarget, estimateFaceFromCutout, faceLuma, faceSide, whiteShirt, makeCutout, measure, renderPhoto, faceAxis } from '../imageTools';
import { exposureFor } from '../quality';
import { PRINT_DPI } from '../../print/sizes.ts';
import { reportAiRun, track } from '../../../lib/backend';

/** Tên bộ tách nền đang dùng, gửi kèm kết quả để theo dõi phiên bản ở trang quản trị */
const ENGINE = 'mediapipe-selfie-multiclass-256';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const frame = () => new Promise<void>((r) => setTimeout(r, 40));

/** giữ bảng "đã sẵn sàng" chừng này rồi mới hiện ảnh thẻ */
const DONE_MS = 900;
/** giữ trạng thái đang xử lý ít nhất chừng này (0 là không giữ thêm) */
const HOLD_MS = 0;

export function StepProcess() {
  const W = useWizard();
  const { proc, setProc, procDone, setProcDone, procError, setProcError, work, image, doc, size, outPx, bg, setBg, bump, resetProcess, jump, clearImage, go } = W;
  const running = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [held, setHeld] = useState(false);
  const done = procDone && held;

  useEffect(() => {
    if (procDone || running.current || !doc || !size || !outPx || !work.current.original) return;
    running.current = true;
    let cancelled = false;
    const aspect = outPx.w / outPx.h;

    const base: ProcItem[] = [
      { id: 'crop', label: `Căn khung ${size.label}`, status: 'pending' },
      { id: 'bg', label: 'Xử lý nền ảnh', status: 'pending' },
      { id: 'enhance', label: 'Tối ưu độ sáng', status: 'pending' },
      { id: 'export', label: 'Xuất ảnh', status: 'pending' },
    ];
    const patch = (id: string, p: Partial<ProcItem>) => setProc((cur) => (cur ?? base).map((c) => (c.id === id ? { ...c, ...p } : c)));

    const t0 = performance.now();
    let run: { outcome: 'ok' | 'fallback'; cause?: 'ai_unavailable' | 'no_cutout' } = { outcome: 'ok' };
    const report = (r: { outcome: 'ok' | 'fallback' | 'error'; cause?: 'ai_unavailable' | 'no_cutout' | 'exception' }) => reportAiRun({ ...r, durationMs: Math.round(performance.now() - t0), engine: ENGINE, docName: doc.name, sizeLabel: size.label });

    void (async () => {
      try {
        setProcError(null);
        setProc(base);
        await frame();
        const orig = work.current.original!;

        // 1. căn khung
        patch('crop', { status: 'running' });
        await frame();
        const face = work.current.face;
        const auto = autoCrop(orig.width, orig.height, aspect, face?.box ?? null, headTarget(size.wMm, size.hMm, isStrictDoc(doc.id)), faceAxis(face));
        work.current.auto = auto;
        patch('crop', { status: 'done', detail: face ? 'Căn theo vị trí khuôn mặt đã dò được.' : 'Cắt ở giữa ảnh. Bạn có thể chỉnh lại ở bước xem trước.' });
        await sleep(120);
        if (cancelled) return;

        // 2. nền
        patch('bg', { status: 'running' });
        await frame();
        patch('bg', { detail: 'AI đang tách người khỏi nền...' });
        await frame();
        const ai = await personCutout(orig);
        if (cancelled) return;
        // AI không nhận ra người thì thử tách theo màu nền
        const cut = ai ?? makeCutout(orig);
        const shirtBox = cut.applied && ai ? (face?.box ?? estimateFaceFromCutout(cut.canvas)) : null;
        const masks = shirtBox ? await personMasks(orig, shirtBox) : null;
        const dressed: typeof work.current.dressed = {};
        if (shirtBox)
          for (const s of SHIRTS) {
            const made = await whiteShirt(cut.canvas, shirtBox, s.kind, masks?.[s.kind] ?? null, s.tint, s.tpl);
            // không tải được ảnh áo thì để trống để ô chọn bị khóa
            if (made !== cut.canvas) dressed[s.id] = made;
          }
        work.current.cutout = cut.applied ? cut.canvas : null;
        work.current.restored = cut.applied ? (cut.source ?? null) : null;
        work.current.dressed = dressed;
        run = !cut.applied ? { outcome: 'fallback', cause: 'no_cutout' } : !ai ? { outcome: 'fallback', cause: 'ai_unavailable' } : { outcome: 'ok' };
        work.current.cutoutApplied = cut.applied;
        work.current.cutoutReason = cut.reason;
        work.current.edgeColor = cut.edgeColor;
        if (!cut.applied) setBg('original');
        else if (bg === 'original') setBg(doc.bg);
        patch('bg', cut.applied ? { status: 'done', detail: (bg === 'original' ? 'Đã tách nền. Bạn có thể chọn lại nền ở bước xem trước.' : `Đã thay bằng nền ${BG_OPTIONS[bg].label.toLowerCase()}. Kiểm tra kỹ viền tóc và vai ở bước sau.`) } : { status: 'skipped', detail: cut.reason });
        await sleep(120);
        if (cancelled) return;

        // 3. độ sáng
        patch('enhance', { status: 'running' });
        await frame();
        const m = work.current.metrics ?? measure(orig);
        work.current.metrics = m;
        // tính theo má, mũi của mặt: ảnh có tường sáng phía sau thì trung bình cả ảnh che mất việc mặt đang tối
        const lift = exposureFor(m.meanLuma, m.stdLuma, face?.box ? faceLuma(orig, face.box) : null);
        // mặt tối một bên (ngồi cạnh cửa sổ, đèn lệch): cân bằng hai bên thay vì bắt chụp lại
        const side = face?.box ? faceSide(orig, face.box) : 0;
        const enhance: Light | null = side ? { ...(lift ?? { brightness: 1, contrast: 1 }), side } : lift;
        // chăm da bật sẵn; hộ chiếu, visa dễ bị trả nếu ảnh chỉnh nhiều nên để mức nhẹ
        work.current.enhance = { ...(enhance ?? { brightness: 1, contrast: 1 }), retouch: isStrictDoc(doc.id) ? 'light' : 'natural' };
        work.current.faceBox = face?.box ?? shirtBox ?? null;
        patch('enhance', { status: enhance ? 'done' : 'skipped', detail: enhance ? `Đã cân bằng ánh sáng${Math.abs(enhance.brightness - 1) > 0.03 ? `: độ sáng ${enhance.brightness >= 1 ? '+' : ''}${Math.round((enhance.brightness - 1) * 100)}%` : ''}${enhance.side ? ', hai bên mặt đã đều hơn' : ''}.` : 'Độ sáng đã ổn, không cần chỉnh.' });
        await sleep(120);
        if (cancelled) return;

        // 4. xuất thử đúng kích thước
        patch('export', { status: 'running' });
        await frame();
        const lightBase = work.current.cutout ?? orig;
        if (work.current.faceBox) await ensureSkinMask(lightBase, work.current.faceBox).catch(() => {});
        renderPhoto({ source: skinLit(lightBase, lightBase, work.current.enhance), outW: outPx.w, outH: outPx.h, auto, crop: { zoom: 1, ox: 0, oy: 0 }, bgColor: '#fff' });
        patch('export', { status: 'done', detail: `${outPx.w}×${outPx.h} px (${PRINT_DPI} DPI).` });
        await sleep(160);
        if (cancelled) return;

        setProcDone(true);
        report(run);
        track('photo_created');
        bump();
      } catch {
        if (!cancelled) report({ outcome: 'error', cause: 'exception' });
        if (!cancelled) setProcError('Không xử lý được ảnh này. Hãy thử lại hoặc chọn ảnh khác.');
      } finally {
        running.current = false;
      }
    })();

    return () => {
      cancelled = true;
      running.current = false;
    };
    // chạy lại khi ảnh, loại giấy tờ, kích thước hoặc nền đổi (procDone bị đặt lại)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [procDone, W.version, image?.url, doc?.id, size?.label]);

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  // tạo xong thì giữ bảng một chút rồi hiện ảnh thẻ
  useEffect(() => {
    if (!procDone) {
      setHeld(false);
      return;
    }
    const h = setTimeout(() => setHeld(true), HOLD_MS);
    return () => clearTimeout(h);
  }, [procDone]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => jump(6), DONE_MS);
    return () => clearTimeout(t);
  }, [done, jump]);

  const list = proc ?? [];

  return (
    <dialog
      ref={dialog}
      aria-labelledby="proc-title"
      data-tone={procError ? 'bad' : done ? 'ok' : 'wait'}
      onCancel={(e) => e.preventDefault()}
      className="pxd m-auto w-[min(92vw,320px)] overflow-hidden p-0 text-center shadow-2xl"
    >
      <div className="px-5 pb-4 pt-5">
        <div className="pxd-photo -mx-5 -mt-5">
          {image && (
            <span className="pxd-img" style={{ aspectRatio: size ? `${size.wMm} / ${size.hMm}` : '3 / 4' }}>
              <img src={image.url} alt="Ảnh của bạn" />
            </span>
          )}
        </div>
        <div role="status">
          <h2 key={String(done)} id="proc-title" className="pxd-title mt-4 text-[17px] font-semibold leading-tight tracking-tight">
            {procError ? 'Chưa xử lý được' : done ? 'Hoàn tất' : 'Đang xử lý'}
          </h2>
        </div>

        {procError ? (
          <>
            <p role="alert" className="mt-2 text-[14px] leading-snug text-[#5B6B7F]">{procError}</p>
            <div className="mt-4 flex flex-col gap-2">
              <button type="button" onClick={resetProcess} className="pxd-primary h-10 rounded text-[14px] font-medium">
                Thử lại
              </button>
              <button
                type="button"
                onClick={() => {
                  clearImage();
                  go(1);
                }}
                className="h-10 rounded border border-[#d5dbe5] text-[14px] font-medium text-[#0F1B26] hover:bg-[#f5f7fa]"
              >
                Chọn ảnh khác
              </button>
            </div>
          </>
        ) : (
          <>
          <div className="pxd-track" aria-hidden>
            <span className="pxd-fill" style={{ width: `${done ? 100 : Math.round((list.filter((c) => c.status === 'done' || c.status === 'skipped').length / Math.max(list.length, 1)) * 100)}%` }} />
          </div>
          {!done && <p className="mt-2 min-h-[16px] text-[12px] text-[#4f8a66]">{list.find((c) => c.status === 'running' && (c.id === 'bg' || c.id === 'enhance'))?.label}</p>}
          </>
        )}
      </div>
    </dialog>
  );
}
