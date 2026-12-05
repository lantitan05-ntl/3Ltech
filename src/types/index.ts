export type PlantCategory =
  | 'all'
  | 'router_wifi'
  | 'switch_enterprise'
  | 'telecom_voip'
  | 'radio_5g'
  | 'electronics_power'
  | 'camera_security';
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
  | 'favorites';

export type CareLevel =
  | 'Văn Phòng & Gia Đình'
  | 'Doanh Nghiệp (SMB)'
  | 'Data Center / Công Nghiệp';

export type LightRequirement =
  | 'Wi-Fi 7 / 10GbE'
  | 'Quang SFP+ / PoE+'
  | '5G / VoIP / Nguồn Điện'
  | 'Camera Wi-Fi / PoE';

export type DeviceBrand =
  | 'LIANYUE (Việt Nam)'
  | 'Cisco'
  | 'Ubiquiti'
  | 'ASUS & TP-Link'
  | 'Yealink & Poly'
  | 'Motorola & Đa hãng'
  | 'Synology & APC';

export type CameraBrand = DeviceBrand;

export interface PlantProduct {
  id: string;
  name: string;
  vietnameseName: string;
  scientificName: string;
  category: 'router_wifi' | 'switch_enterprise' | 'telecom_voip' | 'radio_5g' | 'electronics_power' | 'camera_security';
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
  id: string; // unique item id including variant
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

export type PaymentMethod = 'vietqr' | 'momo' | 'card' | 'cod';

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  address: string;
  note: string;
}

export interface Order {
  id: string;
  userId?: string;
  createdAt: string;
  items: CartItem[];
  customer: CustomerInfo;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending';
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

export interface ProductReview {
  id: string;
  productId: string;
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
}
