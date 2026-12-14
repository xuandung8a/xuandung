import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Camera, Upload } from 'lucide-react';
import { useWizard } from './wizard';
import { CameraDialog } from './CameraDialog';
import { isStrictDoc, loadFaceModels } from './faceQuality';
import { PHOTO_SIZES } from '../print/sizes.ts';

const MAX_BYTES = 10 * 1024 * 1024;
const OK_EXT = /\.(jpe?g|png|heic|heif)$/i;

const BUTTON =
  'flex h-[50px] items-center justify-center gap-2.5 rounded-[10px] border text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5146D9] disabled:cursor-not-allowed';
const PRIMARY = `${BUTTON} border-[#5146D9] bg-[#5146D9] text-white shadow-[0_4px_12px_rgba(81,70,217,0.24)] hover:border-[#463BC6] hover:bg-[#463BC6] disabled:border-slate-300 disabled:bg-slate-300 disabled:shadow-none`;
const SECONDARY = `${BUTTON} border-[#E4E6F7] bg-[#F7F7FE] text-[#47418A] hover:border-[#C9CCEF] hover:bg-[#F0F0FD] disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-400`;

type Source = 'camera' | 'file';

/** Hai cách đưa ảnh vào ngay tại bước chọn loại ảnh: chụp bằng camera hoặc tải từ máy. Có ảnh là sang bước kiểm tra. */
export function PhotoInput() {
  const { doc, size, image, setImageFromBlob, jump } = useWizard();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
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

  return (
    <div className="mt-4">
      {image && doc && (
        <button type="button" onClick={() => jump(4)} className={`${PRIMARY} w-full`}>
          <img src={image.url} alt="" className="h-7 w-6 rounded object-cover object-top" />
          Tiếp tục với ảnh đã chọn <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      )}

      <div className="grid grid-cols-2 gap-[11px]">
        <button type="button" disabled={disabled} onClick={() => request('camera')} className={image ? SECONDARY : PRIMARY}>
          <Camera className="h-[18px] w-[18px]" aria-hidden /> Chụp ảnh
        </button>
        <button type="button" disabled={disabled} onClick={() => request('file')} className={SECONDARY}>
          <Upload className="h-[18px] w-[18px]" aria-hidden /> {busy ? 'Đang đọc...' : 'Tải ảnh lên'}
        </button>
      </div>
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
