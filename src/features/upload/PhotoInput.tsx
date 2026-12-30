import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, ArrowRight, Camera, Info, Timer, Upload, X } from 'lucide-react';
import { useWizard } from './wizard';
import { useSettings } from '../../lib/settings';
import { CameraDialog } from './CameraDialog';
import { isStrictDoc, loadFaceModels } from './faceQuality';
import { PHOTO_SIZES } from '../print/sizes.ts';

const MAX_BYTES = 10 * 1024 * 1024;
// bảng lưu ý tự đóng: 4 giây khi mở từ nút Tải ảnh lên, 10 giây khi khách bấm trực tiếp Lưu ý khi chụp ảnh
const NOTE_SECONDS_UPLOAD = 4;
const NOTE_SECONDS_READ = 10;
const OK_EXT = /\.(jpe?g|png|heic|heif)$/i;

const BUTTON =
  'flex h-[50px] items-center justify-center gap-2.5 rounded-[10px] border text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5146D9] disabled:cursor-not-allowed';
const PRIMARY = `${BUTTON} border-[#5146D9] bg-[#5146D9] text-white shadow-[0_4px_12px_rgba(81,70,217,0.24)] hover:border-[#463BC6] hover:bg-[#463BC6] disabled:border-slate-300 disabled:bg-slate-300 disabled:shadow-none`;
const SECONDARY = `${BUTTON} border-[#E4E6F7] bg-[#F7F7FE] text-[#47418A] hover:border-[#C9CCEF] hover:bg-[#F0F0FD] disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-400`;

type Source = 'camera' | 'file';

/** Hai cách đưa ảnh vào ngay tại bước chọn loại ảnh: chụp bằng camera hoặc tải từ máy. Có ảnh là sang bước kiểm tra. */
export function PhotoInput() {
  const { doc, size, image, setImageFromBlob, jump } = useWizard();
  const settings = useSettings();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  // bảng lưu ý: tự đóng sau vài giây (xem hằng số phía trên), có nút Đóng
  const noteRef = useRef<HTMLDialogElement>(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [total, setTotal] = useState(NOTE_SECONDS_READ);
  const [left, setLeft] = useState(NOTE_SECONDS_READ);
  // đã xem bảng lưu ý trong lần mở trang này chưa; bấm Tải ảnh lên lần đầu thì hiện bảng trước
  const noteSeen = useRef(false);
  const fromUpload = useRef(false);
  useEffect(() => {
    const d = noteRef.current;
    if (!d) return;
    if (!noteOpen) {
      if (d.open) d.close();
      return;
    }
    if (!d.open) d.showModal();
    const secs = fromUpload.current ? NOTE_SECONDS_UPLOAD : NOTE_SECONDS_READ;
    setTotal(secs);
    setLeft(secs);
    const t = window.setInterval(() => setLeft((n) => n - 1), 1000);
    return () => window.clearInterval(t);
  }, [noteOpen]);
  useEffect(() => {
    if (noteOpen && left <= 0) setNoteOpen(false);
  }, [left, noteOpen]);
  const actionsRef = useRef<HTMLDivElement>(null);
  // điện thoại: khi hai nút chính cuộn khỏi màn hình thì hiện thanh cố định ở đáy với cùng hai nút
  const [actionsGone, setActionsGone] = useState(false);
  useEffect(() => {
    const el = actionsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActionsGone(!e.isIntersecting), { threshold: 0, rootMargin: '-72px 0px 0px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // phải đồng ý xử lý ảnh khuôn mặt trước khi chụp hoặc tải ảnh
  const disabled = !doc || busy;

  // tải sẵn bộ kiểm tra trong lúc khách chọn loại ảnh, để mở camera là chấm được ngay
  useEffect(() => {
    const timer = window.setTimeout(() => void loadFaceModels().catch(() => undefined), 800);
    return () => window.clearTimeout(timer);
  }, []);

  const request = (source: Source) => {
    setError(null);
    if (source === 'camera') setCameraOpen(true);
    else inputRef.current?.click();
  };

  const acceptFile = async (file: File | undefined, maxBytes = MAX_BYTES) => {
    if (!file) return;
    setError(null);
    const okType = /^image\/(jpeg|png|heic|heif)$/i.test(file.type);
    if (!okType && !OK_EXT.test(file.name)) {
      setError('Định dạng chưa được hỗ trợ. Hãy chọn ảnh JPG, PNG hoặc HEIC.');
      return;
    }
    if (file.size > maxBytes) {
      setError(`Ảnh lớn hơn ${maxBytes / 1024 / 1024}MB. Hãy chọn ảnh nhỏ hơn.`);
      return;
    }
    setBusy(true);
    try {
      await setImageFromBlob(file, file.name, 'upload');
      jump(4);
    } catch {
      setError(
        /\.hei[cf]$/i.test(file.name)
          ? 'Trình duyệt này chưa đọc được ảnh HEIC. Hãy chuyển ảnh sang JPG hoặc PNG, hoặc chụp trực tiếp bằng camera.'
          : 'Không đọc được ảnh này. Hãy thử một ảnh khác.',
      );
    } finally {
      setBusy(false);
    }
  };

  const onCapture = async (blob: Blob) => {
    setCameraOpen(false);
    setBusy(true);
    try {
      await setImageFromBlob(blob, 'anh-chup.jpg', 'camera');
      jump(4);
    } catch {
      setError('Không lưu được ảnh vừa chụp. Hãy thử lại.');
    } finally {
      setBusy(false);
    }
  };

  const closeCamera = useCallback(() => setCameraOpen(false), []);

  const uploadClick = () => {
    if (noteSeen.current) {
      request('file');
      return;
    }
    noteSeen.current = true;
    fromUpload.current = true;
    setNoteOpen(true);
  };
  // bấm Đóng khi bảng mở từ nút Tải ảnh lên thì mở luôn hộp chọn ảnh
  const closeNote = () => {
    setNoteOpen(false);
    if (fromUpload.current) {
      fromUpload.current = false;
      request('file');
    }
  };

  const actionButtons = (
    <>
      <button type="button" disabled={disabled} onClick={() => request('camera')} className={image ? SECONDARY : PRIMARY}>
        <Camera className="h-[18px] w-[18px]" aria-hidden /> Chụp ảnh
      </button>
      <button type="button" disabled={disabled} onClick={uploadClick} className={SECONDARY}>
        <Upload className="h-[18px] w-[18px]" aria-hidden /> {busy ? 'Đang đọc...' : 'Tải ảnh lên'}
      </button>
    </>
  );
  const showBar = actionsGone && !cameraOpen;
  // báo cho nút "Liên hệ" nổi nâng lên trên thanh
  useEffect(() => {
    const root = document.documentElement;
    if (showBar) root.setAttribute('data-sticky-cta', '');
    else root.removeAttribute('data-sticky-cta');
    return () => root.removeAttribute('data-sticky-cta');
  }, [showBar]);

  return (
    <div className="mt-4">
      {image && doc && (
        <button type="button" onClick={() => jump(4)} className={`${PRIMARY} w-full`}>
          <img src={image.url} alt="" className="h-7 w-6 rounded object-cover object-top" />
          Tiếp tục với ảnh đã chọn <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      )}

      <button type="button" onClick={() => { noteSeen.current = true; fromUpload.current = false; setNoteOpen(true); }} className="mb-3 flex items-center gap-1.5 text-[13px] font-semibold text-[#47418A] underline underline-offset-2">
        <Info className="h-4 w-4 shrink-0" aria-hidden /> Lưu ý khi chụp ảnh
      </button>

      <dialog
        ref={noteRef}
        aria-labelledby="photo-note-title"
        onClose={() => { setNoteOpen(false); fromUpload.current = false; }}
        className="m-auto max-h-[92dvh] w-[min(92vw,330px)] overflow-y-auto overflow-x-hidden rounded-2xl border-0 bg-white p-0 text-left shadow-[0_28px_70px_-14px_rgba(15,35,110,0.5)] backdrop:bg-slate-900/55"
      >
        <div className="bg-gradient-to-r from-[#1239C2] to-[#2F6BFF] text-white">
          <div className="flex items-center justify-between gap-3 px-3 py-2">
            <h2 id="photo-note-title" className="flex items-center gap-2.5 text-[13px] font-semibold">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden /> Lưu ý khi chụp ảnh
            </h2>
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium">
                <Timer className="h-3 w-3" aria-hidden /> Tự đóng sau <b className="tabular-nums">{Math.max(0, left)}s</b>
              </span>
              <button type="button" onClick={closeNote} aria-label="Đóng" className="rounded-full p-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white">
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
          <div className="h-[2px] bg-white/20" aria-hidden>
            <div className="h-full bg-white transition-[width] duration-1000 ease-linear" style={{ width: `${(Math.max(0, left) / total) * 100}%` }} />
          </div>
        </div>

        <div className="px-3 pb-3 pt-2.5 text-[11px] leading-[1.4] text-[#334155]">
          <p className="flex items-start gap-2.5 rounded-lg bg-[#EEF4FF] px-2.5 py-2 font-semibold text-[#14307F]">
            <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1646E8]" aria-hidden />
            Ảnh tải lên cần là ảnh chụp thực tế, không phải ảnh được tạo bởi AI.
          </p>

          <p className="mb-0.5 mt-2 text-[10.5px] font-medium text-[#64748B]">Để đảm bảo chất lượng ảnh thẻ, quý khách vui lòng:</p>
          <ol className="divide-y divide-[#EDF1F8]">
            {[
              'Chụp chính diện khuôn mặt, nhìn thẳng vào camera.',
              'Đặt khuôn mặt ở chính giữa khung hình.',
              'Giữ đầu và vai thẳng, không nghiêng hoặc cúi đầu.',
              'Đảm bảo khuôn mặt rõ nét, đủ ánh sáng, không bị che khuất.',
              'Sử dụng ảnh gốc, không qua chỉnh sửa hoặc bộ lọc làm thay đổi khuôn mặt.',
            ].map((t, i) => (
              <li key={t} className="flex items-start gap-2 py-1.5">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E3ECFF] text-[9.5px] font-bold text-[#1646E8]" aria-hidden>
                  {i + 1}
                </span>
                <span className="pt-px text-[#1F2937]">{t}</span>
              </li>
            ))}
          </ol>

          <button type="button" onClick={closeNote} className="mt-2.5 w-full rounded-lg bg-[#1646E8] py-1.5 text-[12px] font-semibold text-white shadow-[0_4px_12px_rgba(22,70,232,0.28)] hover:bg-[#1239C2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8]">
            Đã hiểu
          </button>
        </div>
      </dialog>

      <div ref={actionsRef} className="grid grid-cols-2 gap-[11px]">
        {actionButtons}
      </div>
      {showBar &&
        createPortal(
          <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-[11px] border-t border-slate-200 bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.18)] backdrop-blur md:hidden">
            {actionButtons}
          </div>,
          document.body,
        )}
      {!doc && <p className="mt-2 text-center text-[11px] text-[#5B6B7F]">Hãy chọn loại ảnh trước.</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/heic,image/heif,.heic,.heif"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          void acceptFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {error && (
        <p role="alert" className="mt-3 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-[13px] leading-snug text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
        </p>
      )}

      {cameraOpen && (
        <CameraDialog
          onClose={closeCamera}
          strict={isStrictDoc(doc?.id)}
          size={size ?? PHOTO_SIZES.s3x4}
          onCapture={(b) => void onCapture(b)}
          onFile={(file) => {
            setCameraOpen(false);
            // ảnh từ camera máy thường nặng hơn ảnh khách tự chọn
            void acceptFile(file, 25 * 1024 * 1024);
          }}
        />
      )}
    </div>
  );
}
