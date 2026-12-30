/** Cấu hình hệ thống: giá bán, phí in và giao, tài khoản nhận tiền, thời gian lưu ảnh. Chỉ Super Admin đổi được. */
import { useState, type FormEvent, type ReactNode } from 'react';
import { Clock, Landmark, Save, Tag } from 'lucide-react';
import { api } from '../../lib/backend';
import type { Settings } from '../../lib/settings';
import { State, useRows } from '../dashboard/ui';

const border = 'border-[color:var(--ad-border,#e2e8f0)]';
const muted = 'text-[color:var(--ad-muted,#64748b)]';

const box = `flex h-9 items-center gap-2 rounded border ${border} bg-white px-3 focus-within:border-[color:var(--ad-primary,#1d8fe1)] focus-within:ring-2 focus-within:ring-sky-100 has-disabled:bg-[var(--ad-accent,#f1f5f9)]`;
const input = 'w-full min-w-0 bg-transparent text-sm font-semibold outline-none';

function Section({ icon: Icon, title, note, children }: { icon: typeof Tag; title: string; note: string; children: ReactNode }) {
  return (
    <section className="border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm">
      <div className={`flex items-center gap-3 border-b ${border} px-4 py-3`}>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-sky-50 text-[color:var(--ad-primary,#1d8fe1)]">
          <Icon className="h-[18px] w-[18px]" aria-hidden />
        </span>
        <div>
          <h2 className="text-sm font-bold uppercase">{title}</h2>
          <p className={`text-xs ${muted}`}>{note}</p>
        </div>
      </div>
      <div>{children}</div>
    </section>
  );
}

function Row({ label, hint, children }: { label: string; hint: string; children: ReactNode }) {
  return (
    <label className={`grid items-center gap-x-4 gap-y-1.5 border-b ${border} px-4 py-3 last:border-b-0 even:bg-[var(--ad-hover,#f8fafc)] sm:grid-cols-[minmax(0,1fr)_220px]`}>
      <span>
        <span className="block text-[13px] font-semibold">{label}</span>
        <span className={`block text-xs ${muted}`}>{hint}</span>
      </span>
      {children}
    </label>
  );
}

function Form({ saved, editable, save, error }: { saved: Settings; editable: boolean; save: (s: Settings) => Promise<boolean>; error: string | null }) {
  const [draft, setDraft] = useState(saved);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const changed = (Object.keys(saved) as (keyof Settings)[]).some((k) => draft[k] !== saved[k]);
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setDraft({ ...draft, [key]: value });
    setDone(false);
  };
  const money = (key: 'priceStartup' | 'priceAi' | 'pricePro' | 'printFee' | 'shipFee', label: string, hint: string) => (
    <Row label={label} hint={hint}>
      <span className={box}>
        <input
          inputMode="numeric"
          required
          disabled={!editable}
          value={Number.isNaN(draft[key]) ? '' : draft[key].toLocaleString('vi-VN')}
          onChange={(e) => set(key, parseInt(e.target.value.replace(/\D/g, '').slice(0, 8), 10))}
          className={`${input} text-right tabular-nums`}
        />
        <span className={`text-xs ${muted}`} aria-hidden>
          đ
        </span>
      </span>
    </Row>
  );
  const word = (key: 'bankId' | 'bankName' | 'bankAccount' | 'bankHolder', label: string, pattern: string, hint: string, clean: (v: string) => string = (v) => v) => (
    <Row label={label} hint={hint}>
      <span className={box}>
        <input required pattern={pattern} title={hint} disabled={!editable} value={draft[key]} onChange={(e) => set(key, clean(e.target.value))} className={input} />
      </span>
    </Row>
  );
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const bank = (['bankId', 'bankName', 'bankAccount', 'bankHolder'] as const).some((k) => draft[k] !== saved[k]);
    if (bank && !confirm(`Khách sẽ chuyển tiền vào ${draft.bankName}, số ${draft.bankAccount}, chủ tài khoản ${draft.bankHolder}. Bạn đã kiểm tra đúng chưa?`)) return;
    setBusy(true);
    setDone(await save(draft));
    setBusy(false);
  };

  return (
    <form onSubmit={(e) => void submit(e)} className="space-y-4">
      <div className="grid items-start gap-4 xl:grid-cols-2">
        <div className="space-y-4">
          <Section icon={Tag} title="Giá bán" note="Áp dụng cho đơn đặt sau khi lưu, đơn cũ giữ nguyên giá">
            {money('priceAi', 'Thay trang phục', 'Giá mỗi ảnh')}
            {money('priceStartup', 'Thêm kiểm duyệt', 'Cộng thêm mỗi ảnh')}
            {money('pricePro', 'Gói Trọn gói', 'Giá mỗi combo')}
            {money('printFee', 'Tiền in', 'Mỗi đơn in')}
            {money('shipFee', 'Phí giao', 'Mỗi đơn in')}
          </Section>
          <Section icon={Clock} title="Lưu trữ ảnh" note="Áp dụng cho ảnh gửi sau khi lưu">
            <Row label="Số ngày giữ ảnh khách" hint="Từ 1 đến 30 ngày theo chính sách đã công bố">
              <span className={box}>
                <input
                  type="number"
                  required
                  min={1}
                  max={30}
                  disabled={!editable}
                  value={Number.isNaN(draft.retentionDays) ? '' : draft.retentionDays}
                  onChange={(e) => set('retentionDays', e.target.valueAsNumber)}
                  className={`${input} text-right tabular-nums`}
                />
                <span className={`text-xs ${muted}`} aria-hidden>
                  ngày
                </span>
              </span>
            </Row>
          </Section>
        </div>
        <Section icon={Landmark} title="Tài khoản nhận tiền" note="Hiện cho khách và dùng để tạo mã VietQR">
          {word('bankId', 'Mã ngân hàng VietQR', '[A-Za-z0-9]{2,20}', 'Ví dụ MB, VCB, TCB')}
          {word('bankName', 'Tên ngân hàng', '.{2,60}', 'Tên khách nhìn thấy')}
          {word('bankAccount', 'Số tài khoản', '[0-9]{6,20}', 'Chỉ gồm chữ số', (v) => v.replace(/\s/g, ''))}
          {word('bankHolder', 'Chủ tài khoản', '[A-Z ]{2,60}', 'Chữ in hoa, không dấu', (v) => v.toUpperCase())}
        </Section>
      </div>
      {error && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className={`sticky bottom-0 flex flex-wrap items-center gap-3 border ${border} bg-white px-4 py-3 shadow-sm`}>
        <p role="status" className={`mr-auto text-[13px] ${done && !changed ? 'font-semibold text-emerald-700' : changed ? 'font-semibold text-amber-700' : muted}`}>
          {!editable ? 'Chỉ Super Admin được đổi cấu hình.' : changed ? 'Có thay đổi chưa lưu.' : done ? 'Đã lưu.' : 'Chưa có thay đổi nào.'}
        </p>
        {editable && (
          <>
            <button
              type="button"
              disabled={!changed || busy}
              onClick={() => setDraft(saved)}
              className={`inline-flex h-9 items-center rounded border ${border} px-4 text-sm font-semibold hover:bg-[var(--ad-accent,#f1f5f9)] disabled:opacity-40`}
            >
              Hoàn tác
            </button>
            <button
              type="submit"
              disabled={!changed || busy}
              className="inline-flex h-9 items-center gap-1.5 rounded bg-[var(--ad-primary,#1d8fe1)] px-4 text-sm font-semibold text-white hover:brightness-95 disabled:opacity-40"
            >
              <Save className="h-4 w-4" aria-hidden /> {busy ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </>
        )}
      </div>
    </form>
  );
}

export function SettingsPage({ editable }: { editable: boolean }) {
  const { data, error, act } = useRows<Settings>('/settings');
  return (
    <State data={data} error={data ? null : error}>
      {data && <Form saved={data} editable={editable} error={error} save={(s) => act(() => api('/admin/settings', 'PUT', s))} />}
    </State>
  );
}
