import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Info } from 'lucide-react';
import { type BgChoice } from '../docTypes';
import { useWizard } from '../wizard';
import { PHOTO_SIZES, type PrintSize } from '../../print/sizes.ts';

interface CountryRule {
  id: string;
  /** kích thước cố định theo quốc gia (mm) */
  fixed?: { wMm: number; hMm: number };
  /** cho tự nhập kích thước */
  custom?: boolean;
  bg?: Exclude<BgChoice, 'original'>;
  note: string;
}

const GENERIC = 'Hãy đối chiếu kích thước và nền ảnh với yêu cầu của cơ quan tiếp nhận hồ sơ.';

const c = (id: string, fixed: PrintSize, note: string): CountryRule => ({ id, fixed, bg: 'white', note: note + ' ' + GENERIC });

/** Quy định kích thước ảnh theo quốc gia / khu vực, dùng cho Visa và Hộ chiếu. */
const COUNTRIES: CountryRule[] = [
  c('Nhật Bản', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng.'),
  c('Đài Loan', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng.'),
  c('Hàn Quốc', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng, yêu cầu lộ tai và không cười.'),
  c('Úc', PHOTO_SIZES.s35x45, 'Khổ phổ biến 3.5×4.5 cm (cho phép 3.5–4×4.5–5 cm), nền trắng hoặc xám nhạt.'),
  c('Hoa Kỳ', PHOTO_SIZES.us2x2in, 'Khổ vuông 2×2 inch (5,08×5,08 cm), nền trắng.'),
  c('Đức', PHOTO_SIZES.s35x45, 'Khổ chuẩn châu Âu 3.5×4.5 cm, nền trắng hoặc sáng.'),
  c('Canada', PHOTO_SIZES.s35x45, 'Visa dùng khổ 3.5×4.5 cm, hộ chiếu hoặc thẻ thường trú dùng khổ 5×7 cm, nền trắng.'),
  c('Trung Quốc', PHOTO_SIZES.s33x48, 'Khổ 3.3×4.8 cm, nền trắng, yêu cầu nghiêm ngặt về kích thước đầu, không đeo trang sức hay kính.'),
  c('Pháp', PHOTO_SIZES.s35x45, 'Khổ chuẩn châu Âu 3.5×4.5 cm, nền trắng hoặc sáng.'),
  c('Séc', PHOTO_SIZES.s35x45, 'Khổ chuẩn châu Âu 3.5×4.5 cm, nền trắng hoặc sáng.'),
  c('Ba Lan', PHOTO_SIZES.s35x45, 'Khổ chuẩn châu Âu 3.5×4.5 cm, nền trắng hoặc sáng.'),
  c('Anh', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng hoặc xám nhạt.'),
  c('Ấn Độ', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng.'),
  c('Nga', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng.'),
  c('Singapore', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng.'),
  c('Malaysia', PHOTO_SIZES.s35x50, 'Khổ 3.5×5.0 cm, nền xanh dương hoặc trắng.'),
  c('New Zealand', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền xám nhạt hoặc trắng.'),
  c('Lào', PHOTO_SIZES.s4x6, 'Thường dùng khổ 4×6 cm, nền trắng.'),
  c('Campuchia', PHOTO_SIZES.s4x6, 'Thường dùng khổ 4×6 cm, nền trắng.'),
  c('Hồng Kông', PHOTO_SIZES.s40x50, 'Khổ 4.0×5.0 cm, nền trắng.'),
  c('Thái Lan', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng.'),
  c('Ý', PHOTO_SIZES.s35x45, 'Khổ chuẩn châu Âu 3.5×4.5 cm, nền trắng hoặc sáng.'),
  c('Tây Ban Nha', PHOTO_SIZES.s3x4, 'Khổ 3×4 cm, nền trắng hoặc sáng.'),
  c('Indonesia', PHOTO_SIZES.s4x6, 'Khổ 4×6 cm, nền trắng.'),
  c('Philippines', PHOTO_SIZES.s35x45, 'Khổ 3.5×4.5 cm, nền trắng.'),
];

const VIETNAM = c('Việt Nam', PHOTO_SIZES.s4x6, 'Hộ chiếu Việt Nam thường dùng ảnh 4×6 cm, nền trắng.');

/** Mã quốc gia (ISO) để lấy cờ trong public/flags */
const FLAG_CODES: Record<string, string> = {
  'Nhật Bản': 'JP', 'Đài Loan': 'TW', 'Hàn Quốc': 'KR', 'Úc': 'AU', 'Hoa Kỳ': 'US', 'Đức': 'DE', 'Canada': 'CA', 'Việt Nam': 'VN',
  'Trung Quốc': 'CN', 'Pháp': 'FR', 'Séc': 'CZ', 'Ba Lan': 'PL', 'Anh': 'GB', 'Ấn Độ': 'IN', 'Nga': 'RU', 'Singapore': 'SG',
  'Malaysia': 'MY', 'New Zealand': 'NZ', 'Lào': 'LA', 'Campuchia': 'KH', 'Hồng Kông': 'HK', 'Thái Lan': 'TH',
  'Ý': 'IT', 'Tây Ban Nha': 'ES', 'Indonesia': 'ID', 'Philippines': 'PH',
};

function Flag({ country, className = '' }: { country: string; className?: string }) {
  const code = FLAG_CODES[country];
  if (!code) return null;
  return <img src={`/flags/${code}.svg`} alt="" width={24} height={16} className={`h-4 w-6 shrink-0 rounded-[2px] object-cover ring-1 ring-black/10 ${className}`} />;
}

const TEAL = '#2563EB';

/** Danh sách chọn tự vẽ để hiện được cờ; mục được chọn và mục đang rê chuột tô nhạt. */
function CountryPicker({ rules, value, onPick }: { rules: CountryRule[]; value: string; onPick: (r: CountryRule) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const idx = Math.max(0, rules.findIndex((r) => r.id === value));

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const pick = (i: number) => {
    onPick(rules[i]);
    setOpen(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setActive(idx);
        setOpen(true);
      } else setActive((a) => (e.key === 'ArrowDown' ? Math.min(rules.length - 1, a + 1) : Math.max(0, a - 1)));
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      pick(active);
    } else if (e.key === 'Escape') setOpen(false);
  };

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        role="combobox"
        aria-label="Quốc gia nộp hồ sơ"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => {
          setActive(idx);
          setOpen((o) => !o);
        }}
        onKeyDown={onKey}
        className="flex h-[46px] w-full items-center gap-3 rounded-xl border bg-white px-4 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#2563EB]/25"
        style={{ borderColor: open ? TEAL : '#BFD4F2' }}
      >
        <Flag country={rules[idx].id} className="!h-6 !w-9 !rounded-[3px]" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold leading-tight text-[#152D34]">{rules[idx].id}</span>
        </span>
        <ChevronDown className={`h-5 w-5 shrink-0 text-[#61747A] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ul role="listbox" aria-label="Quốc gia nộp hồ sơ" className="absolute left-0 right-0 top-full z-30 mt-1.5 max-h-[340px] overflow-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_12px_32px_rgba(15,23,42,0.14)]">
          {rules.map((r, i) => {
            const selected = r.id === value;
            return (
              <li
                key={r.id}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(i)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3.5 py-3 text-[14.5px] ${selected ? 'bg-[#DCE9FB] font-semibold text-[#1E3A8A]' : active === i ? 'bg-[#EEF4FC] text-slate-900' : 'text-slate-800'}`}
              >
                <Flag country={r.id} />
                <span className="flex-1">{r.id}</span>
                {selected && <Check className="h-4 w-4 shrink-0" style={{ color: TEAL }} strokeWidth={2.6} aria-hidden />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const defaultRule = (docId: string, rules: CountryRule[]) => (docId === 'passport' ? rules.find((r) => r.id === 'Việt Nam') : undefined) ?? rules[0];

function rulesFor(docId: string): CountryRule[] {
  if (docId === 'passport') {
    const list = COUNTRIES.map((x) => (x.id === 'Canada' ? c('Canada', PHOTO_SIZES.s5x7, 'Hộ chiếu Canada dùng khổ 5×7 cm, nền trắng.') : x));
    return [...list.slice(0, 7), VIETNAM, ...list.slice(7)];
  }
  if (docId === 'visa') return [...COUNTRIES];
  return [{ id: 'Việt Nam', note: 'Áp dụng cho giấy tờ trong nước. ' + GENERIC }];
}

/** Ô chọn quốc gia dùng chung (bước 1 và bước 2): tự áp khổ ảnh, nền theo quốc gia. */
export function CountryField({ docId }: { docId: string }) {
  const { req, setReq, setCustom, setBg } = useWizard();
  const rules = rulesFor(docId);
  const invalid = !rules.some((r) => r.id === req.country);
  useEffect(() => {
    if (invalid && rules[0]) {
      const r = defaultRule(docId, rules);
      setReq({ ...req, country: r.id });
      if (r.fixed) setCustom(r.fixed);
      if (r.bg) setBg(r.bg);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docId, invalid]);
  const rule = rules.find((r) => r.id === req.country) ?? defaultRule(docId, rules);
  const pick = (r: CountryRule) => {
    setReq({ ...req, country: r.id });
    if (r.fixed) setCustom(r.fixed);
    if (r.bg) setBg(r.bg);
  };
  return (
    <div className="block">
      <span className="mb-2 block text-[13px] font-medium text-[#152D34]">Quốc gia nộp hồ sơ</span>
      <CountryPicker rules={rules} value={rule.id} onPick={pick} />
    </div>
  );
}

/** Ô lưu ý theo quốc gia đang chọn (dùng ở bước 1, đặt trên nút Tiếp tục). */
export function CountryNote({ docId, text }: { docId: string; text?: string }) {
  const { req } = useWizard();
  const rules = rulesFor(docId);
  const rule = rules.find((r) => r.id === req.country) ?? defaultRule(docId, rules);
  return (
    <div className="flex items-start gap-2.5 rounded-xl bg-[#FFF9ED] px-3.5 py-3.5">
      <Info className="mt-px h-3.5 w-3.5 shrink-0 text-[#996719]" aria-hidden />
      <div>
        <p className="text-[11.5px] font-semibold text-[#805515]">Lưu ý trước khi tiếp tục</p>
        <p className="mt-1.5 text-[10.5px] leading-[1.55] text-[#80663E]">{text ?? rule.note}</p>
      </div>
    </div>
  );
}

export function StepSetup() {
  const { doc, req, setReq, setCustom, setBg, next, back, canNext } = useWizard();
  // đảm bảo quốc gia đang chọn hợp lệ với loại giấy tờ và áp đúng kích thước, nền
  const docId = doc?.id;
  const rulesNow = docId ? rulesFor(docId) : [];
  const invalidCountry = !!docId && !rulesNow.some((r) => r.id === req.country);
  useEffect(() => {
    if (invalidCountry && rulesNow[0]) {
      const r = defaultRule(docId ?? '', rulesNow);
      setReq({ ...req, country: r.id });
      if (r.fixed) setCustom(r.fixed);
      if (r.bg) setBg(r.bg);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docId, invalidCountry]);

  if (!doc) return null;

  const rules = rulesFor(doc.id);
  const rule = rules.find((r) => r.id === req.country) ?? rules[0];

  const pickCountry = (r: CountryRule) => {
    setReq({ ...req, country: r.id });
    if (r.fixed) setCustom(r.fixed);
    if (r.bg) setBg(r.bg);
  };


  return (
    <section aria-labelledby="step-title" className="mx-auto max-w-[440px] pt-0 font-[Inter,sans-serif]">
      <button
        type="button"
        onClick={back}
        className="group mb-4 inline-flex lg:hidden h-9 items-center gap-1.5 rounded-full border border-[#DFE7E9] bg-white pl-2.5 pr-4 text-[13px] font-medium text-[#152D34] shadow-[0_1px_2px_rgba(21,45,52,0.05)] transition-all hover:border-[#2563EB]/40 hover:text-[#2563EB] hover:shadow-[0_2px_6px_rgba(37,99,235,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" strokeWidth={2.2} aria-hidden /> Quay lại
      </button>
      <h1 id="step-title" className="text-[19px] font-semibold leading-tight tracking-tight text-[#152D34] md:text-[21px]">
        {doc.id === 'visa' ? 'Chọn quốc gia làm ảnh visa' : 'Chọn quốc gia làm ảnh hộ chiếu'}
      </h1>

      <div className="mt-4">
        {/* Trái: thông tin hồ sơ */}
        <div className="relative">
        <button
          type="button"
          onClick={back}
          aria-label="Quay lại chọn loại ảnh"
          title="Quay lại"
          className="group absolute right-full top-1/2 mr-5 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFE7E9] bg-white text-[#152D34] shadow-[0_1px_3px_rgba(21,45,52,0.08)] transition-all hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white hover:shadow-[0_4px_12px_rgba(37,99,235,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] lg:inline-flex"
        >
          <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" strokeWidth={2.2} aria-hidden />
        </button>
        <button
          type="button"
          onClick={next}
          disabled={!canNext}
          aria-label="Tiếp tục"
          title="Tiếp tục"
          className="group absolute left-full top-1/2 ml-5 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFE7E9] bg-white text-[#152D34] shadow-[0_1px_3px_rgba(21,45,52,0.08)] transition-all hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white hover:shadow-[0_4px_12px_rgba(37,99,235,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:pointer-events-none disabled:opacity-40 lg:inline-flex"
        >
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} aria-hidden />
        </button>
        <div className="rounded-2xl border border-[#DFE7E9] bg-white p-6 pb-7 shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
          <h2 className="text-[18px] font-semibold tracking-tight text-[#152D34]">Thông tin hồ sơ</h2>
          <p className="mt-0.5 text-[12.5px] text-[#61747A]">Chọn nơi bạn sẽ nộp hồ sơ.</p>

          <p className="mt-7 text-[13px] font-medium text-[#152D34]">Quốc gia nộp hồ sơ</p>
          <div className="mt-2">
            <CountryPicker rules={rules} value={rule.id} onPick={pickCountry} />
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-[#EEF5FD] p-4">
            <Info className="mt-px h-3.5 w-3.5 shrink-0" style={{ color: TEAL }} aria-hidden />
            <div>
              <p className="text-[11.5px] font-semibold" style={{ color: TEAL }}>Lưu ý trước khi tiếp tục</p>
              <p className="mt-0.5 text-[11px] leading-[1.5] text-[#3F5359]">{rule.note}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            disabled={!canNext}
            className="relative mt-6 flex h-12 w-full items-center justify-center rounded-xl text-[15px] font-semibold text-white transition-colors hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:cursor-not-allowed disabled:opacity-50"
            style={{ backgroundColor: TEAL }}
          >
            Tiếp tục <ArrowRight className="absolute right-4 h-4 w-4" aria-hidden />
          </button>
        </div>
        </div>

      </div>
    </section>
  );
}
