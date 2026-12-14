import { useState } from 'react';
import { AdminShell, Box, MODULES, moduleOf, NEED, type ModuleId } from '../features/dashboard/AdminShell';
import { Overview, type Filters } from '../features/dashboard/Overview';
import { CustomersPage } from '../features/admin/CustomersPage';
import { QualityPage } from '../features/admin/QualityPage';
import { ImagesPage } from '../features/admin/ImagesPage';
import { OrdersPage } from '../features/admin/OrdersPage';
import { PaymentsPage } from '../features/admin/PaymentsPage';
import { ReportsPage } from '../features/admin/ReportsPage';
import { AuditPage } from '../features/admin/AuditPage';
import { CatalogPage } from '../features/admin/CatalogPage';
import { SettingsPage } from '../features/admin/SettingsPage';
import { ROLE_LABEL, RolesPage } from '../features/admin/RolesPage';
import { canDo } from '../lib/backend';
import { RoleGate } from './RoleGate';

export function AdminPage() {
  const [picked, setTab] = useState<ModuleId>('dashboard');
  const [filters, setFilters] = useState<Filters>({ days: 30, plan: '', delivery: '' });
  // bộ lọc sẵn khi đi từ ô "Cần xử lý" hoặc từ một đơn; bấm menu thì xem tất cả
  const [orderStatus, setOrderStatus] = useState('');
  const [photoOrder, setPhotoOrder] = useState('');
  const [orderCode, setOrderCode] = useState('');
  const [photoStatus, setPhotoStatus] = useState('');
  const open = (t: ModuleId, extra: { status?: string; order?: string; code?: string } = {}) => {
    setOrderCode(t === 'orders' ? (extra.code ?? '') : '');
    setOrderStatus(t === 'orders' ? (extra.status ?? '') : '');
    setPhotoStatus(t === 'images' ? (extra.status ?? '') : '');
    setPhotoOrder(extra.order ?? '');
    setTab(t);
  };

  return (
    <RoleGate allow={['staff', 'support', 'admin', 'super_admin']} title="Quản trị">
      {(user) => {
        const can = (perm: string) => canDo(user, perm);
        const top = user.role === 'admin' || user.role === 'super_admin';
        // mục chưa tích hợp chỉ admin thấy; còn lại cần quyền xem tương ứng
        // tài khoản không có quyền xem Dashboard (ví dụ nhân viên kiểm duyệt) vào thẳng mục đầu tiên được phép
        const first = MODULES.find((m) => (NEED[m.id] ? can(NEED[m.id]!) : top))?.id;
        const tab = picked === 'dashboard' && !can('dashboard.view') && first ? first : picked;
        const current = moduleOf(tab);
        const needed = NEED[tab];
        const allowed = needed ? can(needed) : top;
        return (
          <AdminShell tab={tab} onTab={(t) => open(t)} email={user.email} can={can} top={top}>
            {!allowed ? (
              <Box title="Không có quyền" icon={current.icon}>
                <p className="py-8 text-center text-sm text-[color:var(--ad-muted,#64748b)]">
                  Tài khoản của bạn ({ROLE_LABEL[user.role]}) không có quyền xem mục này. Hãy chọn một mục trong menu bên trái hoặc nhờ Super Admin cấp quyền.
                </p>
              </Box>
            ) : tab === 'dashboard' ? (
              <Overview filters={filters} onFilters={setFilters} />
            ) : tab === 'orders' ? (
              <OrdersPage key={`${orderStatus}|${orderCode}`} initialStatus={orderStatus} initialQuery={orderCode} />
            ) : tab === 'customers' ? (
              <CustomersPage />
            ) : tab === 'images' ? (
              <ImagesPage key={`${photoStatus}|${photoOrder}`} initialStatus={photoStatus} initialOrder={photoOrder} onClearOrder={() => setPhotoOrder('')} />
            ) : tab === 'quality' ? (
              <QualityPage />
            ) : tab === 'audit' ? (
              <AuditPage />
            ) : tab === 'revenue' ? (
              <ReportsPage />
            ) : tab === 'payments' ? (
              <PaymentsPage onOpenOrder={(code) => open('orders', { code })} />
            ) : tab === 'products' ? (
              <CatalogPage />
            ) : tab === 'settings' ? (
              <SettingsPage editable={user.role === 'super_admin'} />
            ) : tab === 'roles' ? (
              <RolesPage me={user.id} role={user.role} can={can} />
            ) : null}
          </AdminShell>
        );
      }}
    </RoleGate>
  );
}
