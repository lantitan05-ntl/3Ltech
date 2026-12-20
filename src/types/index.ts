export type PlantCategory =
  | 'all'
  | 'router_wifi'
  | 'wifi_mesh'
  | 'router_4g'
  | 'range_extender'
  | 'switch_tplink'
  | 'camera_tapo'
  | 'door_security'
  | 'smart_lighting'
  | 'smart_devices'
  | 'smartphone';
export type TechCategory = PlantCategory;

export type PageId =
  | 'home'
  | 'products'
  | 'about'
  | 'guide'
  | 'tracking'
  | 'vouchers'
  | 'contact'
  | 'admin'
  | 'favorites'
  | 'cart';

export type CareLevel =
  | 'Gia Đình & Căn Hộ'
  | 'Văn Phòng & Cửa Hàng'
  | 'Doanh Nghiệp & KCN';

export type LightRequirement =
  | 'Wi-Fi 7 / Wi-Fi 6'
  | 'Wi-Fi Mesh / EasyMesh'
  | '4G+ LTE / 5G Di Động'
  | 'Gigabit PoE+ / Omada'
  | 'Camera AI / Starlight'
  | 'An Ninh & Smart Home'
  | '4G+ LTE / Di Động'
  | 'Gigabit PoE+ / Camera AI'
  | 'SmartPhone 5G / AI';

export type DeviceBrand =
  | 'Dòng Archer Wi-Fi'
  | 'Dòng Deco Mesh'
  | 'Dòng 4G / 5G LTE & MiFi'
  | 'Dòng Mở Rộng Sóng RE'
  | 'Dòng Switch & Omada'
  | 'Dòng Camera Tapo'
  | 'Khóa Cửa, Chuông & Cảm Biến'
  | 'Chiếu Sáng Thông Minh'
  | 'Ổ Cắm, Công Tắc & Robot'
  | 'TP-Link · Archer'
  | 'TP-Link · Deco Mesh'
  | 'TP-Link · 4G LTE & MiFi'
  | 'TP-Link · Range Extender'
  | 'TP-Link · Switch'
  | 'TP-Link · Tapo'
  | 'TP-Link Việt Nam'
  | 'SmartPhone Chính Hãng';

export type CameraBrand = DeviceBrand;

export interface PlantProduct {
  id: string;
  name: string;
  vietnameseName: string;
  scientificName: string;
  category:
    | 'router_wifi'
    | 'wifi_mesh'
    | 'router_4g'
    | 'range_extender'
    | 'switch_tplink'
    | 'camera_tapo'
    | 'door_security'
    | 'smart_lighting'
    | 'smart_devices'
    | 'smartphone';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  shortDescription: string;
  fullDescription: string;
  careLevel: CareLevel;
  lightRequirement: LightRequirement;
  watering: string;
  height: string;
  potMaterial: string;
  fengShuiElement: DeviceBrand;
  benefits: string[];
  careGuide: {
    light: string;
    water: string;
    soil: string;
    fertilizer: string;
    proTip: string;
  };
  inStock: boolean;
  potVariants?: { id: string; name: string; extraPrice: number }[];
}

export type TechProduct = PlantProduct;

export interface CartItem {
  id: string;
  product: PlantProduct;
  quantity: number;
  selectedPotVariant?: { id: string; name: string; extraPrice: number };
}

export interface Coupon {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  description: string;
  minOrder?: number;
}

export type PaymentMethod = 'vnpay' | 'vietqr' | 'momo' | 'agribank' | 'card' | 'cod';

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  address: string;
  note: string;
  wantVatInvoice?: boolean;
  companyName?: string;
  taxCode?: string;
  companyAddress?: string;
}

export interface Order {
  id: string;
  invoiceNumber?: string;
  userId?: string;
  createdAt: string;
  items: CartItem[];
  customer: CustomerInfo;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending';
  transferCode?: string;
  gatewayTransactionId?: string;
  webhookVerified?: boolean;
  webhookVerifiedAt?: string;
  webhookGateway?: 'vnpay' | 'vietqr' | 'momo';
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  appliedCoupon?: string;
  deliveryStatus: 'confirmed' | 'packing' | 'shipping' | 'delivered';
  shippingEstimate?: {
    zoneLabel: string;
    durationLabel: string;
    estimatedDateRange: string;
    methodLabel: string;
  };
}

export type ActivityLogCategory = 'product' | 'order' | 'account' | 'revenue' | 'auth' | 'system';
export type ActivityLogStatus = 'success' | 'warning' | 'info' | 'error';
export type ActivityLogActorRole = 'admin' | 'customer' | 'system';

export interface ActivityLog {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: ActivityLogActorRole;
  category: ActivityLogCategory;
  action: string;
  title: string;
  description: string;
  status: ActivityLogStatus;
  targetId?: string;
  ipAddress?: string;
  device?: string;
}

export type ReviewStatus = 'approved' | 'pending' | 'hidden';

export interface ReviewReply {
  id: string;
  userId?: string;
  authorName: string;
  authorEmail?: string;
  authorRole?: 'admin' | 'customer';
  comment: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  userId?: string;
  customerName: string;
  customerEmail?: string;
  rating: number;
  title?: string;
  comment: string;
  createdAt: string;
  status: ReviewStatus;
  verifiedPurchase?: boolean;
  adminReply?: string;
  adminReplyAt?: string;
  replies?: ReviewReply[];
}

export type ConsultationStatus = 'pending' | 'contacting' | 'completed';

export interface ConsultationRequest {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  topic: string;
  message: string;
  status: ConsultationStatus;
  adminNote?: string;
  createdAt: string;
  updatedAt?: string;
}
