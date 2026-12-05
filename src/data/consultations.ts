import { ConsultationRequest, ConsultationStatus } from '../types';

export const CONSULTATIONS_STORAGE_KEY = '3l_tech_consultations_v1';

export const INITIAL_CONSULTATION_REQUESTS: ConsultationRequest[] = [
  {
    id: 'CON-2601',
    customerName: 'Nguyễn Minh Đức',
    phone: '0912345678',
    email: 'duc.nguyen@anphong-logistics.vn',
    topic: 'Switch TP-Link JetStream PoE+ & Quang 10G',
    message:
      'Công ty cần tư vấn triển khai 2 Switch Omada PoE+ 24 cổng và Router Wi-Fi 7 cho văn phòng điều hành kho bãi 3 tầng tại KCN An Dương, yêu cầu xuất hóa đơn VAT và CO/CQ.',
    status: 'pending',
    adminNote: '',
    createdAt: '2026-10-22T09:15:00.000Z'
  },
  {
    id: 'CON-2602',
    customerName: 'Chị Phạm Ngọc Lan',
    phone: '0987654321',
    email: 'lan.pham@gmail.com',
    topic: 'Camera Tapo Ngoài Trời, Trong Nhà & Pin Solar',
    message:
      'Gia đình muốn lắp 4 mắt Camera Tapo ngoài trời có màu ban đêm và 1 khóa cửa thông minh Tapo cho nhà phố ở Ngô Quyền, Hải Phòng.',
    status: 'contacting',
    adminNote: 'Kỹ thuật viên Khuê đã gửi báo giá bộ Tapo C520WS x4 + thẻ nhớ + công lắp đặt qua Zalo.',
    createdAt: '2026-10-21T14:40:00.000Z',
    updatedAt: '2026-10-21T15:10:00.000Z'
  },
  {
    id: 'CON-2603',
    customerName: 'Anh Trần Quốc Bảo',
    phone: '0905123789',
    email: 'bao.tq@haiphongtech.vn',
    topic: 'Router Wi-Fi 7 / Wi-Fi 6 Archer & Mesh Deco',
    message:
      'Biệt thự 4 tầng diện tích sàn 120m² mỗi tầng cần tư vấn bộ Mesh Deco BE65 hoặc Deco X50 để roaming mượt mà không rớt cuộc gọi.',
    status: 'completed',
    adminNote: 'Đã chốt combo Deco X50 (3-Pack) + hẹn kỹ thuật giao & cấu hình tận nơi.',
    createdAt: '2026-10-19T10:20:00.000Z',
    updatedAt: '2026-10-20T08:30:00.000Z'
  }
];

export function getStoredConsultations(): ConsultationRequest[] {
  try {
    const saved = localStorage.getItem(CONSULTATIONS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
    localStorage.setItem(CONSULTATIONS_STORAGE_KEY, JSON.stringify(INITIAL_CONSULTATION_REQUESTS));
    return INITIAL_CONSULTATION_REQUESTS;
  } catch {
    return INITIAL_CONSULTATION_REQUESTS;
  }
}

export function saveStoredConsultations(list: ConsultationRequest[]): void {
  try {
    localStorage.setItem(CONSULTATIONS_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('3l-tech-consultations-updated'));
  } catch (e) {
    console.error('Failed to save consultations:', e);
  }
}

export function appendConsultationRequest(input: {
  customerName: string;
  phone: string;
  email?: string;
  topic: string;
  message: string;
}): ConsultationRequest {
  const current = getStoredConsultations();
  const newItem: ConsultationRequest = {
    id: `CON-${Math.floor(1000 + Math.random() * 9000)}`,
    customerName: input.customerName.trim(),
    phone: input.phone.trim(),
    email: input.email?.trim() || undefined,
    topic: input.topic,
    message: input.message.trim() || 'Khách hàng yêu cầu tư vấn cấu hình & báo giá thiết bị phù hợp.',
    status: 'pending' as ConsultationStatus,
    adminNote: '',
    createdAt: new Date().toISOString()
  };
  const updated = [newItem, ...current];
  saveStoredConsultations(updated);
  return newItem;
}
