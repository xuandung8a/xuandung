import { useEffect, useRef, useState } from 'react';
import { Camera, ScanFace, Smartphone, SwitchCamera, X } from 'lucide-react';
import { canvasToBlob, cropCanvas, measure } from './imageTools';
import { CameraGuide } from './CameraGuide';
import type { SizeOption } from './docTypes';
import { analyzeFace, loadFaceModels, RULES, type QualityReport } from './faceQuality';

const BUTTON =
  'flex h-[40px] w-full items-center justify-center gap-2 rounded-[9px] bg-[#18241F] text-[13px] font-semibold text-white transition-colors hover:bg-[#25382F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18241F] disabled:cursor-not-allowed disabled:bg-slate-300';
const CARD_ICON =
  'flex h-7 w-7 items-center justify-center rounded-full text-[#A9B6AC] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#B1DFC4] disabled:opacity-50';
// lưới mờ phía sau khung quét
const GRID = 'linear-gradient(#1C2B24 1px, transparent 1px), linear-gradient(90deg, #1C2B24 1px, transparent 1px)';
const CORNERS = [
  '-left-2 -top-2 rounded-tl-[14px] border-l-[3px] border-t-[3px]',
  '-right-2 -top-2 rounded-tr-[14px] border-r-[3px] border-t-[3px]',
  '-bottom-2 -left-2 rounded-bl-[14px] border-b-[3px] border-l-[3px]',
  '-bottom-2 -right-2 rounded-br-[14px] border-b-[3px] border-r-[3px]',
];
// vòng oval đặt cao hơn tâm khung và nhỏ lại: ngồi lưng thẳng, cổ thẳng, nhìn ngang thì đầu đã nằm gọn trong vòng, không phải cúi
/** Kiểm tra trực tiếp khi chụp: cảnh báo bằng chữ và chặn chụp khi chưa đạt. Đặt false để tắt hoàn toàn. */
const LIVE_CHECKS = true;
/** Vẽ vòng oval, vạch mắt, cổ và vai lên khung camera. Tắt: chỉ cảnh báo bằng chữ khi mặt chưa thẳng, chưa đúng. */
const SHOW_GUIDE = false;
const FRAME_MIN_ASPECT = 1;
// theo yêu cầu: oval đầu cao 55% khung, rộng khoảng 60-67% bề ngang, đỉnh cách mép trên 10%, tâm nằm trên trục giữa
const OVAL = 'M150 40C95 40 60 90 60 145C60 205 100 260 150 260C200 260 240 205 240 145C240 90 205 40 150 40Z';
const SMALL =
  'inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] font-semibold text-[#2F4A3C] transition-colors hover:bg-[#EEF4F0] focus-visible:outline-2 focus-visible:outline-[#18241F] disabled:opacity-50';
const BURST = 6; // số khung chụp liên tiếp để chọn tấm nét nhất
const HOLD = 3; // số nhịp nửa giây phải giữ yên trước khi tự chụp

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function grabFull(v: HTMLVideoElement) {
  const c = document.createElement('canvas');
  c.width = v.videoWidth;
  c.height = v.videoHeight;
  c.getContext('2d')?.drawImage(v, 0, 0);
  return c;
}

/** Chụp vài khung trong khoảng một giây, xếp từ nét nhất đến mờ nhất (đo ở vùng giữa, nơi có mặt). */
async function burst(v: HTMLVideoElement) {
  const shots: { frame: HTMLCanvasElement; sharpness: number }[] = [];
  for (let i = 0; i < BURST; i++) {
    const frame = grabFull(v);
    const centre = cropCanvas(frame, { x: frame.width * 0.3, y: frame.height * 0.2, w: frame.width * 0.4, h: frame.height * 0.55 });
    shots.push({ frame, sharpness: measure(centre).sharpness });
    await wait(130);
  }
  return shots.sort((a, b) => b.sharpness - a.sharpness).map((x) => x.frame);
}

/** Cắt đúng phần mà khách đang thấy trên màn hình, theo tỉ lệ rộng / cao của ảnh đã chọn. */
function visibleFrame(v: HTMLVideoElement, aspect: number) {
  return visibleCrop(v, aspect);
}

function visibleCrop(src: HTMLVideoElement | HTMLCanvasElement, aspect: number) {
  const sw = src instanceof HTMLVideoElement ? src.videoWidth : src.width;
  const sh = src instanceof HTMLVideoElement ? src.videoHeight : src.height;
  const w = Math.min(sw, sh * aspect);
  const h = Math.min(sh, sw / aspect);
  const scale = Math.min(1, 720 / h);
  const c = document.createElement('canvas');
  c.width = Math.round(w * scale);
  c.height = Math.round(h * scale);
  c.getContext('2d')?.drawImage(src, (sw - w) / 2, (sh - h) / 2, w, h, 0, 0, c.width, c.height);
  return c;
}

const firstProblem = (r: QualityReport) => r.rules.find((x) => x.ok === false)?.message;

interface Props {
  onClose: () => void;
  onCapture: (blob: Blob) => void;
  /** hộ chiếu, visa: mọi mục đều phải đạt */
  strict: boolean;
  /** kích thước ảnh khách đã chọn: khung camera theo đúng tỉ lệ này */
  size: SizeOption;
  /** ảnh chụp bằng ứng dụng camera của máy */
  onFile: (file: File) => void;
}

export function CameraDialog({ onClose, onCapture, onFile, strict, size }: Props) {
  // khung chụp to hơn khổ ảnh (tối thiểu vuông); bước xử lý sau sẽ cắt đúng khổ, các kiểm tra vẫn tính theo khung này
  const aspect = Math.max(size.wMm / size.hMm, FRAME_MIN_ASPECT);
  // hình hướng dẫn giữ chiều cao 400 đơn vị, bề ngang đổi theo tỉ lệ và luôn căn giữa quanh trục 150
  const guideW = 400 * aspect;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const nativeRef = useRef<HTMLInputElement>(null);
  const busy = useRef(false); // đang chụp thì tạm ngừng chấm khung hình
  const [facing, setFacing] = useState<'user' | 'environment'>('user');
  const [canSwitch, setCanSwitch] = useState(false);
  // chỉ điện thoại, máy tính bảng mới mở được ứng dụng camera từ trang web
  const [handheld] = useState(() => window.matchMedia?.('(pointer: coarse)').matches ?? false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [shooting, setShooting] = useState(false);
  const [checker, setChecker] = useState<'loading' | 'ok' | 'error' | 'off'>(LIVE_CHECKS ? 'loading' : 'off');
  const [report, setReport] = useState<QualityReport | null>(null);
  const [stable, setStable] = useState(false);
  const [rejected, setRejected] = useState<string | null>(null);
  const [held, setHeld] = useState(0);
  const captureRef = useRef<() => void>(() => undefined);

  // <dialog> mở dạng modal: nằm trên header, giữ tiêu điểm bên trong và đóng được bằng phím Esc
  useEffect(() => {
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  }, []);

  useEffect(() => {
    if (!LIVE_CHECKS) return;
    let cancelled = false;
    loadFaceModels().then(
      () => !cancelled && setChecker('ok'),
      () => !cancelled && setChecker('error'),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let stream: MediaStream | null = null;
    void (async () => {
      setMessage(null);
      setReady(false);
      setReport(null);
      setStable(false);
      if (!navigator.mediaDevices?.getUserMedia) {
        setMessage('Trình duyệt không hỗ trợ camera, hoặc trang không chạy trên kết nối an toàn (HTTPS).');
        return;
      }
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1920 } }, audio: false });
        // đã đóng cửa sổ trong lúc chờ cấp quyền thì tắt camera ngay
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = s;
        const v = videoRef.current;
        if (v) {
          v.srcObject = s;
          await v.play();
        }
        if (!cancelled) setReady(true);
        // số camera chỉ đọc đủ sau khi khách đã cấp quyền
        const devices = await navigator.mediaDevices.enumerateDevices?.();
        if (!cancelled && devices) setCanSwitch(devices.filter((d) => d.kind === 'videoinput').length > 1);
      } catch (e) {
        if (cancelled) return;
        const name = e instanceof DOMException ? e.name : '';
        setMessage(
          name === 'NotAllowedError'
            ? 'Bạn chưa cho phép dùng camera. Hãy cấp quyền trong trình duyệt rồi thử lại.'
            : name === 'NotFoundError'
              ? 'Không tìm thấy camera trên thiết bị này.'
              : 'Không mở được camera. Có thể một ứng dụng khác đang dùng nó.',
        );
      }
    })();
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [attempt, facing]);

  // chấm liên tục khung hình đang thấy; phải đạt hai lần liền mới cho chụp
  useEffect(() => {
    if (!ready || checker !== 'ok') return;
    let cancelled = false;
    let timer = 0;
    let streak = 0;
    const tick = async () => {
      const v = videoRef.current;
      try {
        if (v?.videoWidth && !busy.current) {
          const r = await analyzeFace(visibleFrame(v, aspect), { live: true, strict, guide: true });
          if (cancelled) return;
          streak = r.passed ? streak + 1 : 0;
          setReport(r);
          setStable(streak >= 2);
        }
        timer = window.setTimeout(() => void tick(), 250);
      } catch {
        if (!cancelled) setChecker('error');
      }
    };
    void tick();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [ready, checker, strict, aspect]);

  const capture = async () => {
    const v = videoRef.current;
    if (!v || !v.videoWidth || busy.current) return;
    busy.current = true;
    setShooting(true);
    setRejected(null);
    try {
      const frames = await burst(v);
      let chosen: HTMLCanvasElement | null = checker === 'ok' ? null : frames[0];
      let fallback: HTMLCanvasElement | null = null; // đạt nhưng còn điểm cần nhắc
      let problem: string | undefined;
      for (const frame of chosen ? [] : frames) {
        const r = await analyzeFace(visibleCrop(frame, aspect), { live: true, strict, guide: true });
        // lấy tấm nét nhất mà vẫn đạt, phòng khi khách chớp mắt hay cử động lúc bấm
        if (r.passed && !r.rules.some((x) => x.warning)) {
          chosen = frame;
          break;
        }
        if (r.passed) fallback ??= frame;
        problem ??= firstProblem(r);
      }
      chosen ??= fallback;
      if (!chosen) {
        setRejected(problem ?? 'Chưa đạt, hãy chụp lại.');
        setShooting(false);
        busy.current = false;
        return;
      }
      onCapture(await canvasToBlob(chosen, 'image/jpeg', 0.95));
    } catch {
      busy.current = false;
      setShooting(false);
      setRejected('Không lưu được ảnh vừa chụp. Hãy thử lại.');
    }
  };

  const passed = checker === 'ok' && stable;
  const done = report?.rules.filter((r) => r.ok && !r.warning).length ?? 0;
  // đạt nhưng còn điểm nên cải thiện: vẫn cho chụp, nhắc bằng màu vàng
  const warning = passed ? report?.rules.find((r) => r.warning)?.warning : undefined;
  const clean = passed && !warning;

  // đạt hết thì tự chụp sau khi giữ yên khoảng 1,5 giây
  const auto = ready && clean && !shooting && !rejected;
  useEffect(() => {
    captureRef.current = () => void capture();
  });
  useEffect(() => {
    if (!auto) return;
    let ticks = 0;
    const timer = window.setInterval(() => {
      ticks += 1;
      if (ticks < HOLD) return setHeld(ticks);
      window.clearInterval(timer);
      captureRef.current();
    }, 500);
    return () => {
      window.clearInterval(timer);
      setHeld(0);
    };
  }, [auto]);

  // lời báo "chưa đạt" chỉ hiện một lúc rồi trở lại hướng dẫn trực tiếp
  useEffect(() => {
    if (!rejected) return;
    const timer = window.setTimeout(() => setRejected(null), 2500);
    return () => window.clearTimeout(timer);
  }, [rejected]);

  const guide = shooting
    ? 'Đang chụp, giữ yên...'
    : checker === 'off'
      ? 'Đưa mặt vào giữa khung rồi bấm Chụp ảnh.'
    : checker === 'error'
      ? 'Không tải được bộ kiểm tra.'
      : checker === 'loading'
        ? 'Đang tải bộ kiểm tra...'
        : (rejected ??
          (!report ? 'Đang kiểm tra...' : warning ? warning : passed ? `Giữ yên, tự chụp sau ${HOLD - held}...` : (firstProblem(report) ?? 'Giữ yên một chút...')));

  // chữ dưới khung quét
  const caption = ready ? guide : 'Bật camera để bắt đầu chụp ảnh';
  // thêm ?debug=1 vào địa chỉ để xem số đo vị trí mặt đang dùng để chấm
  const metrics = new URLSearchParams(window.location.search).has('debug') ? (globalThis as { __faceMetrics?: unknown }).__faceMetrics : undefined;
  const tone = !ready ? 'text-[#C2D0C5]' : clean ? 'text-[#B1DFC4]' : report && checker === 'ok' ? 'text-[#F5D08A]' : 'text-[#C2D0C5]';

  return (
    <dialog
      ref={dialogRef}
      aria-label="Chụp ảnh chân dung"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[100dvh] w-[min(350px,100vw)] overflow-y-auto md:w-[min(580px,100vw)] rounded-2xl bg-white p-2.5 font-['Be_Vietnam_Pro',Inter,sans-serif] text-[#0F1B26] backdrop:bg-black/80"
    >
      <div className="md:flex md:items-stretch md:gap-2.5">
      <div className="min-w-0 md:w-[330px] md:shrink-0">
      <div className="overflow-hidden rounded-xl bg-[#18241F] pb-2 pt-2" style={{ backgroundImage: GRID, backgroundSize: '46px 46px', backgroundPosition: '-1px -1px' }}>
        <div className="flex items-center justify-between gap-2 pl-3.5 pr-2">
          <div className="flex min-h-7 items-center">
            {ready && checker === 'ok' && report && (
              <span className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${clean ? 'bg-[#B1DFC4] text-[#18241F]' : 'bg-white/10 text-[#C2D0C5]'}`}>
                {done}/{RULES.length} đạt
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {canSwitch && (
              <button type="button" disabled={shooting} onClick={() => setFacing((m) => (m === 'user' ? 'environment' : 'user'))} aria-label="Đổi camera" title="Đổi camera" className={CARD_ICON}>
                <SwitchCamera className="h-4 w-4" aria-hidden />
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Đóng camera" title="Đóng" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#18241F] shadow-[0_2px_6px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#FDE8E6] hover:text-[#B42318] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B1DFC4] md:hidden">
              <X className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden />
            </button>
          </div>
        </div>

        <div className="relative mt-3 pb-0.5">
          <span aria-hidden className="absolute left-5 top-1/2 -translate-y-1/2 text-[22px] leading-none text-[#35473D]">+</span>
          <span aria-hidden className="absolute right-5 top-1/2 -translate-y-1/2 text-[22px] leading-none text-[#35473D]">+</span>

          {/* chiều rộng tính theo chiều cao màn hình để khung 3:4 và nút chụp luôn nằm gọn */}
          <div className="relative mx-auto min-w-[160px]" style={{ width: `min(${Math.round(82 * Math.min(aspect, 0.8))}%, calc((100dvh - 270px) * ${aspect}))` }}>
            {CORNERS.map((c) => (
              <span key={c} aria-hidden className={`pointer-events-none absolute h-7 w-7 border-[#B1DFC4] ${c}`} />
            ))}
            <div className="relative overflow-hidden rounded-[24%/18%] bg-[#0E1713]" style={{ aspectRatio: `${aspect}` }}>
              <video ref={videoRef} playsInline muted className={`h-full w-full object-cover ${facing === 'user' ? '-scale-x-100' : ''} ${ready ? '' : 'invisible'}`} />
              {ready && SHOW_GUIDE && checker !== 'off' && (
                <svg viewBox={`${150 - guideW / 2} 0 ${guideW} 400`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
                  <path d={`M-100 -1H400V401H-100Z ${OVAL}`} fillRule="evenodd" fill="rgba(14,23,19,0.42)" />
                  <path d={OVAL} fill="none" stroke={clean ? '#7FE0A8' : warning ? '#F5B642' : '#fff'} strokeOpacity={passed ? 1 : 0.85} strokeWidth={passed ? 4 : 2.5} strokeDasharray={passed ? undefined : '6 7'} />
                  {/* vạch mắt và trục giữa: hai mắt nằm ngang vạch, mũi và cằm nằm trên trục là đầu đã thẳng */}
                  <path
                    d="M66 140H92M208 140H234M150 40V50M150 250V260"
                    fill="none"
                    stroke={clean ? '#7FE0A8' : '#fff'}
                    strokeOpacity={passed ? 1 : 0.9}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* cổ và hai vai: người dùng đặt vai chạm hai đường này để ngồi đúng vị trí */}
                  <path
                    d={`M116 258V304Q116 322 96 326L${150 - guideW * 0.425 + 14} 332Q${150 - guideW * 0.425} 334 ${150 - guideW * 0.425} 354M184 258V304Q184 322 204 326L${150 + guideW * 0.425 - 14} 332Q${150 + guideW * 0.425} 334 ${150 + guideW * 0.425} 354`}
                    fill="none"
                    stroke={clean ? '#7FE0A8' : warning ? '#F5B642' : '#fff'}
                    strokeOpacity={passed ? 1 : 0.8}
                    strokeWidth={passed ? 3.5 : 2.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={passed ? undefined : '6 7'}
                  />
                </svg>
              )}
              {auto && (
                <span aria-hidden className="absolute inset-x-0 bottom-4 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#B1DFC4] text-[26px] font-bold text-[#18241F]">
                  {HOLD - held}
                </span>
              )}
              {!ready && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
                  <Camera className="h-8 w-8 text-[#83B594]" aria-hidden />
                  {message ? <p role="alert" className="mt-3 text-[13px] leading-snug text-red-300">{message}</p> : <p className="mt-3 text-[13px] font-medium text-[#C2D0C5]">Đang mở camera...</p>}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* kích thước đang chụp */}
        <p className="mt-3 text-center text-[10.5px] font-medium text-[#83B594]">Khổ ảnh {size.label}</p>

        <p role="status" className={`mt-1 flex min-h-[30px] items-center justify-center gap-1.5 text-balance px-3 text-center text-[12px] leading-snug ${tone}`}>
          <ScanFace className="h-[18px] w-[18px] shrink-0" aria-hidden />
          {caption}
          {metrics ? <span className="ml-2 font-mono text-[10px] text-white/70">{JSON.stringify(metrics)}</span> : null}
        </p>
      </div>

      {message && !ready ? (
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className={`${BUTTON} mt-2`}>
          Thử lại
        </button>
      ) : (
        <button type="button" onClick={() => void capture()} disabled={!ready || shooting || !(passed || checker === 'error' || checker === 'off')} className={`${BUTTON} mt-2`}>
          <Camera className="h-4 w-4" aria-hidden /> {shooting ? 'Đang chụp...' : 'Chụp ảnh'}
        </button>
      )}

      {handheld && (
        <div className="mt-2 flex justify-center">
          <button type="button" disabled={shooting} onClick={() => nativeRef.current?.click()} className={SMALL}>
            <Smartphone className="h-4 w-4" aria-hidden /> Dùng camera máy (nét hơn)
          </button>
          <input
            ref={nativeRef}
            type="file"
            accept="image/*"
            capture="user"
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) onFile(file);
            }}
          />
        </div>
      )}
      </div>
      <CameraGuide onClose={onClose} />
      </div>
    </dialog>
  );
}
