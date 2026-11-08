import { ActivityLog } from '../types';

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log-000',
    timestamp: '2026-11-07T19:05:00.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'product',
    action: 'CREATE_PRODUCT',
    title: 'Bổ sung bộ sưu tập cây cảnh văn phòng & chống bức xạ',
    description: 'Thêm 5 tác phẩm cây để bàn chuyên dụng: Kim Tiền Mini, Lan Ý Lọc Bụi Mực In, Trầu Bà Đế Vương Đỏ, Tiểu Cảnh Thạch Bích Sen Đá và Cỏ Lan Chi.',
    status: 'success',
    targetId: 'category-desktop',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-001',
    timestamp: '2026-11-07T18:15:30.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'auth',
    action: 'LOGIN_ADMIN',
    title: 'Đăng nhập trang quản trị',
    description: 'Quản trị viên đăng nhập thành công vào hệ thống quản lý 3L Garden.',
    status: 'success',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-002',
    timestamp: '2026-11-07T17:42:15.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'product',
    action: 'UPDATE_PRODUCT',
    title: 'Cập nhật giá và tồn kho cây cảnh',
    description: 'Chỉnh sửa thông số sản phẩm "Bonsai Tùng La Hán Dáng Trực" - Trạng thái: Còn hàng.',
    status: 'info',
    targetId: 'bonsai-tung-la-han',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-003',
    timestamp: '2026-11-07T16:20:00.000Z',
    actor: 'Khách hàng Nguyễn Văn Nam',
    actorRole: 'customer',
    category: 'order',
    action: 'CREATE_ORDER',
    title: 'Đơn hàng mới tiếp nhận #DH-8829',
    description: 'Khách hàng đặt mua 1x Bonsai Tùng La Hán Dáng Trực, thanh toán qua VietQR (3.850.000₫).',
    status: 'success',
    targetId: 'DH-8829',
    ipAddress: '113.161.44.82 (Hải Phòng, VN)',
    device: 'Safari Mobile / iPhone 15'
  },
  {
    id: 'log-004',
    timestamp: '2026-11-07T16:28:45.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'order',
    action: 'UPDATE_ORDER_STATUS',
    title: 'Chuyển trạng thái đơn hàng #DH-8829',
    description: 'Cập nhật tiến độ: Chuyển sang "Đang đóng khung gỗ và dưỡng rễ chuyên dụng".',
    status: 'info',
    targetId: 'DH-8829',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-005',
    timestamp: '2026-11-07T14:10:12.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'revenue',
    action: 'EXPORT_REPORT',
    title: 'Xuất báo cáo doanh thu tài chính',
    description: 'Tải xuống tập tin CSV thống kê doanh thu toàn vườn theo quý IV/2026.',
    status: 'success',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-006',
    timestamp: '2026-11-07T11:05:00.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'account',
    action: 'CREATE_USER',
    title: 'Thêm tài khoản thành viên mới',
    description: 'Tạo tài khoản khách hàng VIP cho "Hoàng Thị Mai" (mai.hoang@gmail.com).',
    status: 'success',
    targetId: 'user-mai-hoang',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-007',
    timestamp: '2026-11-06T20:30:18.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'product',
    action: 'CREATE_PRODUCT',
    title: 'Thêm tác phẩm cây cảnh mới',
    description: 'Thêm sản phẩm "Bàng Singapore Đại Thụ Thân Gỗ" vào danh mục Cây Cảnh Nội Thất.',
    status: 'success',
    targetId: 'bang-singapore-dai-thu',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-008',
    timestamp: '2026-11-06T15:40:00.000Z',
    actor: 'Hệ thống tự động',
    actorRole: 'system',
    category: 'system',
    action: 'SYSTEM_BACKUP',
    title: 'Đồng bộ cơ sở dữ liệu cây cảnh & giỏ hàng',
    description: 'Sao lưu tự động 18 danh mục cây cảnh và cấu hình hệ thống vào LocalStorage bền vững.',
    status: 'info',
    ipAddress: '127.0.0.1 (Hệ thống nội bộ)',
    device: 'Background Service Engine'
  },
  {
    id: 'log-009',
    timestamp: '2026-11-05T19:15:22.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'account',
    action: 'UPDATE_USER',
    title: 'Cập nhật trạng thái tài khoản',
    description: 'Thay đổi trạng thái tài khoản "test.spam@gmail.com" sang: Tạm Khóa (Locked).',
    status: 'warning',
    targetId: 'user-spam',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  },
  {
    id: 'log-010',
    timestamp: '2026-11-05T09:00:00.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'system',
    action: 'SYSTEM_SETTING',
    title: 'Cập nhật chính sách bảo hành 30 ngày',
    description: 'Lưu thay đổi chính sách 1 đổi 1 và hotline kỹ sư nông nghiệp 1900 8829.',
    status: 'info',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  }
];

export const ACTIVITY_LOGS_STORAGE_KEY = '3l_garden_activity_logs_v1';

export const getActivityLogs = (): ActivityLog[] => {
  try {
    const raw = localStorage.getItem(ACTIVITY_LOGS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(ACTIVITY_LOGS_STORAGE_KEY, JSON.stringify(INITIAL_ACTIVITY_LOGS));
      return INITIAL_ACTIVITY_LOGS;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load activity logs:', e);
    return INITIAL_ACTIVITY_LOGS;
  }
};

export const saveActivityLogs = (logs: ActivityLog[]): void => {
  try {
    localStorage.setItem(ACTIVITY_LOGS_STORAGE_KEY, JSON.stringify(logs));
  } catch (e) {
    console.error('Failed to save activity logs:', e);
  }
};

export const appendActivityLog = (newLog: Omit<ActivityLog, 'id' | 'timestamp'> & { timestamp?: string }): ActivityLog => {
  const logs = getActivityLogs();
  const entry: ActivityLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: newLog.timestamp || new Date().toISOString(),
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)',
    ...newLog
  };
  const updated = [entry, ...logs].slice(0, 500); // retain up to 500 records
  saveActivityLogs(updated);
  return entry;
};
