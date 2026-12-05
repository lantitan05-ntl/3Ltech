import { ActivityLog } from '../types';

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'log-000',
    timestamp: '2026-11-07T19:05:00.000Z',
    actor: 'Admin (Quản trị viên)',
    actorRole: 'admin',
    category: 'product',
    action: 'CREATE_PRODUCT',
    title: 'Đồng bộ 100% danh mục TP-Link Việt Nam (tp-link.com/vn)',
    description:
      'Cập nhật 69 mẫu chính hãng từ nhà phân phối TP-Link: Router Wi-Fi 7/6 Archer, Wi-Fi Mesh Deco, Thiết bị phát 4G LTE & MiFi, Bộ mở rộng sóng RE, Switch JetStream/Gigabit và Camera Tapo.',
    status: 'success',
    targetId: 'category-router_wifi',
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
    description: 'Quản trị viên đăng nhập thành công vào hệ thống quản lý 3L Tech.',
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
    title: 'Cập nhật tồn kho Switch PoE+ TP-Link',
    description:
      'Chỉnh sửa thông số sản phẩm "Switch TP-Link JetStream TL-SG3428XMP 24 Cổng PoE+ & 4x 10G SFP+" - Trạng thái: Còn hàng nguyên seal, đủ CO/CQ TP-Link Việt Nam.',
    status: 'info',
    targetId: 'tp-tl-sg3428xmp',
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
    title: 'Đơn hàng mới tiếp nhận #3L-8829',
    description:
      'Khách hàng đặt mua 1x Router Wi-Fi 7 TP-Link Archer BE900 BE24000, thanh toán qua VietQR (18.990.000₫).',
    status: 'success',
    targetId: '3L-8829',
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
    title: 'Chuyển trạng thái đơn hàng #3L-8829',
    description:
      'Cập nhật tiến độ: Chuyển sang "Đang đóng thùng chống sốc EPE, bọc túi chống tĩnh điện ESD & kiểm tra seal TP-Link".',
    status: 'info',
    targetId: '3L-8829',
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
    title: 'Xuất báo cáo doanh thu cửa hàng',
    description: 'Tải xuống tập tin CSV thống kê doanh thu showroom KCN An Dương theo quý IV/2026.',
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
    title: 'Thêm tài khoản đại lý mới',
    description: 'Tạo tài khoản khách hàng Doanh Nghiệp VIP cho "Hoàng Thị Mai" (mai.hoang@gmail.com).',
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
    title: 'Bổ sung dòng Camera Pin & Solar TP-Link Tapo mới',
    description:
      'Thêm sản phẩm "Camera Pin & Solar Không Dây TP-Link Tapo C425 KIT 2K QHD" vào danh mục Camera Tapo chính hãng.',
    status: 'success',
    targetId: 'tp-tapo-c425-kit',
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
    title: 'Đồng bộ cơ sở dữ liệu sản phẩm TP-Link & giỏ hàng',
    description: 'Sao lưu tự động danh mục 6 dòng sản phẩm TP-Link (Router, Deco Mesh, 4G, Extender, Switch, Camera Tapo) vào LocalStorage.',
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
    title: 'Cập nhật địa chỉ showroom KCN An Dương & bảo hành TP-Link',
    description:
      'Lưu thông tin showroom Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng và hotline 1900 8829.',
    status: 'info',
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)'
  }
];

export const ACTIVITY_LOGS_STORAGE_KEY = '3l_tech_tplink_logs_v2';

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

export const appendActivityLog = (
  newLog: Omit<ActivityLog, 'id' | 'timestamp'> & { timestamp?: string }
): ActivityLog => {
  const logs = getActivityLogs();
  const entry: ActivityLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: newLog.timestamp || new Date().toISOString(),
    ipAddress: '14.238.102.55 (Hải Phòng, VN)',
    device: 'Chrome 131.0 / Windows 11 (Desktop)',
    ...newLog
  };
  const updated = [entry, ...logs].slice(0, 500);
  saveActivityLogs(updated);
  return entry;
};
