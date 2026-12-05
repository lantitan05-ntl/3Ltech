import { CareLevel, DeviceBrand, LightRequirement, PlantProduct } from '../types';

interface ExtraSeed {
  id: string;
  name: string;
  vietnameseName: string;
  scientificName: string;
  category: PlantProduct['category'];
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge: string;
  shortDescription: string;
  careLevel: CareLevel;
  lightRequirement: LightRequirement;
  watering: string;
  height: string;
  potMaterial: string;
  fengShuiElement: DeviceBrand;
  benefits: string[];
  proTip: string;
}

const buildExtraProduct = (seed: ExtraSeed): PlantProduct => ({
  id: seed.id,
  name: seed.name,
  vietnameseName: seed.vietnameseName,
  scientificName: seed.scientificName,
  category: seed.category,
  categoryLabel: seed.categoryLabel,
  price: seed.price,
  originalPrice: seed.originalPrice,
  rating: seed.rating,
  reviewCount: seed.reviewCount,
  image: seed.image,
  badge: seed.badge,
  shortDescription: seed.shortDescription,
  fullDescription: `${seed.shortDescription} Sản phẩm được kiểm định kỹ thuật 25 bước và phân phối chính hãng bởi Showroom 3L Tech tại Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng, đầy đủ chứng từ CO/CQ và hóa đơn VAT.`,
  careLevel: seed.careLevel,
  lightRequirement: seed.lightRequirement,
  watering: seed.watering,
  height: seed.height,
  potMaterial: seed.potMaterial,
  fengShuiElement: seed.fengShuiElement,
  benefits: seed.benefits,
  careGuide: {
    light: `Chuẩn kết nối & hiệu năng: ${seed.scientificName}.`,
    water: `Thông số giao tiếp chính: ${seed.watering}.`,
    soil: `Tiêu chuẩn lắp đặt & vỏ bảo vệ: ${seed.potMaterial}.`,
    fertilizer: 'Bảo hành chính hãng 24–36 tháng tại 3L Tech, hỗ trợ 1 đổi 1 trong 15 ngày đầu.',
    proTip: seed.proTip
  },
  inStock: true
});

const EXTRA_SEEDS: ExtraSeed[] = [
  {
    id: 'ly-archer-be900',
    name: 'Router Wi-Fi 7 Đầu Bảng LIANYUE (VN) Archer BE900 BE24000',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Router Wi-Fi 7 Quad-Band Màn Hình Cảm Ứng',
    scientificName: 'SX Lô CN7 An Dương · Quad-Band BE24000 · Dual 10G + 10G SFP+ Combo',
    category: 'router_wifi',
    categoryLabel: 'Router & Wi-Fi Mesh',
    price: 19490000,
    originalPrice: 21900000,
    rating: 5.0,
    reviewCount: 41,
    image: '/src/assets/images/net_wifi7_router_1796397186199.jpg',
    badge: 'LIANYUE (VN) · Quad-Band 24Gbps',
    shortDescription: 'Router Wi-Fi 7 bốn băng tần tốc độ 24.4 Gbps lắp ráp tại nhà máy LIANYUE (Việt Nam), tích hợp màn hình cảm ứng mặt trước và 12 ăng-ten định hướng tối ưu.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: 'Wi-Fi 7 / 10GbE',
    watering: '24.4 Gbps · 2x 10GbE (1 SFP+ Combo) + 4x 2.5GbE',
    height: '302 x 262 x 96 mm · Màn hình cảm ứng + LED Matrix',
    potMaterial: '12 Ăng-ten tích hợp + Tản nhiệt hợp kim nhôm',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Hai băng tần 5GHz độc lập kết hợp băng tần 6GHz 320MHz phục vụ hàng trăm máy trạm không nghẽn',
      'Màn hình cảm ứng theo dõi tốc độ thời gian thực, thời tiết và bật tắt mạng khách nhanh',
      'Xuất xưởng tại KCN An Dương Hải Phòng, sẵn sàng CO/CQ cho văn phòng và biệt thự cao cấp'
    ],
    proTip: 'Cắm trực tiếp cáp quang 10G SFP+ vào cổng Combo để khai thác tối đa thông lượng 24.4 Gbps.'
  },
  {
    id: 'ly-sw-sg3452xp',
    name: 'Switch PoE+ 48 Cổng LIANYUE (VN) JetStream TL-SG3452XP 500W',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Switch Managed 48 PoE+ 500W + 4x 10G SFP+',
    scientificName: 'SX Lô CN7 An Dương · 48x GbE PoE+ (500W) · 4x 10G SFP+ · Omada SDN',
    category: 'switch_enterprise',
    categoryLabel: 'Switch & Hạ Tầng Mạng',
    price: 18990000,
    originalPrice: 21200000,
    rating: 5.0,
    reviewCount: 36,
    image: '/products/switch-48p-rack.svg',
    badge: 'LIANYUE (VN) · 48 PoE+ 500W',
    shortDescription: 'Switch quản lý mật độ cao 48 cổng Gigabit PoE+ tổng công suất 500W kèm 4 cổng quang 10G SFP+ sản xuất tại LIANYUE (VN), cấp nguồn trọn tầng văn phòng & camera.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: 'Quang SFP+ / PoE+',
    watering: '176 Gbps · 48x GbE PoE+ (500W) + 4x 10G SFP+',
    height: '440 x 330 x 44 mm · Chuẩn Rack 1U 19-inch',
    potMaterial: 'Khung thép công nghiệp 1U + 3 Quạt làm mát thông minh',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Công suất PoE+ lên tới 500W gánh đồng thời 48 camera PoE hoặc bộ phát Wi-Fi + điện thoại VoIP',
      '4 khe 10G SFP+ gộp băng thông 40Gbps về Core Switch phòng máy chủ',
      'Quản lý tập trung qua Omada Cloud, chia VLAN, Static Routing L2+ và PoE Auto Recovery'
    ],
    proTip: 'Kích hoạt lịch tắt bật PoE tự động ngoài giờ hành chính để tiết kiệm điện năng cho văn phòng.'
  },
  {
    id: 'ly-nvr-2016h-16mp',
    name: 'Đầu Ghi Mạng 16 Kênh PoE 2-Bay LIANYUE (VN) VIGI NVR2016H-16MP',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Đầu Ghi PoE 16 Kênh Chuẩn Rack 2 Khay HDD 20TB',
    scientificName: '16 Port PoE+ 140W · 2x SATA Tối Đa 20TB · Giải Mã 4K · Băng Thông 160Mbps',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 9490000,
    originalPrice: 10500000,
    rating: 5.0,
    reviewCount: 29,
    image: '/products/nvr-16ch.svg',
    badge: 'LIANYUE (VN) · 16 Kênh 2 HDD 20TB',
    shortDescription: 'Đầu ghi NVR chuyên nghiệp 16 kênh có dây PoE tích hợp sẵn 2 khay ổ cứng tới 20TB cho phép lưu trữ liên tục 60–90 ngày tại nhà xưởng, kho cảng.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: '16x Port PoE+ · 2x HDD SATA (20TB) · HDMI 4K + VGA',
    height: '440 x 285 x 44.5 mm · Rack 1U Tủ Mạng',
    potMaterial: 'Thép sơn tĩnh điện đen + Đèn LED báo 16 kênh PoE',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Hỗ trợ ghi hình 16 camera độ phân giải tới 8MP đồng thời không giật khung hình',
      '2 khay ổ cứng SATA dung lượng tới 20TB kết hợp chuẩn nén H.265+ lưu siêu dài ngày',
      'Cắm dây mạng camera thẳng vào 16 cổng PoE phía sau là tự nhận diện Plug & Play'
    ],
    proTip: 'Lắp 2 ổ cứng chuyên dụng 8TB Enterprise để lưu trữ trọn vẹn 16 camera Full-Color suốt hơn 2 tháng.'
  },
  {
    id: 'ly-cam-tapo-c212',
    name: 'Camera Wi-Fi Trong Nhà Không Dây & LAN LIANYUE (VN) Tapo C212 2K',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Camera Xoay 360° Kết Nối Kép Wi-Fi + Cổng LAN',
    scientificName: '2K 3MP QHD · Xoay Ngang 360° · Hỗ Trợ Wi-Fi & RJ45 · AI Người/Khóc',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 790000,
    originalPrice: 950000,
    rating: 4.9,
    reviewCount: 112,
    image: '/products/cam-indoor-cube.svg',
    badge: 'LIANYUE (VN) · Phổ Thông Bán Chạy',
    shortDescription: 'Camera an ninh trong nhà nhỏ gọn sản xuất tại LIANYUE (VN), hỗ trợ linh hoạt cả kết nối không dây Wi-Fi lẫn cắm dây LAN RJ45 cố định.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: 'Wi-Fi 2.4GHz + 1x RJ45 LAN · Thẻ Nhớ Tới 512GB',
    height: '86.6 x 85 x 117.7 mm · Để bàn hoặc gắn trần',
    potMaterial: 'Nhựa ABS trắng mờ cao cấp + Chân đế gắn tường',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Linh hoạt vừa chạy không dây Wi-Fi vừa có cổng RJ45 cho vị trí sóng yếu',
      'Ghi hình 2K sắc nét, hồng ngoại ban đêm 10m và xoay theo dõi chuyển động 360°',
      'Giá thành cực kỳ kinh tế cho gia đình, cửa hàng và văn phòng nhỏ'
    ],
    proTip: 'Đặt lịch chế độ Riêng tư (Privacy Mode) tự tắt ống kính trong giờ hành chính nếu lắp ở phòng họp nội bộ.'
  },
  {
    id: 'ly-cam-vigi-c540w',
    name: 'Camera PTZ Wi-Fi Ngoài Trời LIANYUE (VN) VIGI C540-W Full-Color 4MP',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Camera PTZ Không Dây Wi-Fi Ngoài Trời 2K',
    scientificName: 'Wi-Fi Dual-Antenna + RJ45 · Quay Quét 350°/120° · 4MP Full-Color IP66',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 2390000,
    originalPrice: 2790000,
    rating: 4.9,
    reviewCount: 54,
    image: '/products/cam-ptz-outdoor.svg',
    badge: 'LIANYUE (VN) · PTZ Không Dây Có Màu 24/7',
    shortDescription: 'Camera quay quét PTZ không dây dòng doanh nghiệp VIGI của LIANYUE (VN), tích hợp ăng-ten Wi-Fi kép, tương thích chuẩn ONVIF đưa trực tiếp vào đầu ghi NVR.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: 'Wi-Fi Kép + Cổng LAN · Xoay 360° · Tương Thích ONVIF NVR',
    height: '120 x 172 x 198 mm · Chống nước IP66',
    potMaterial: 'Vỏ kỹ thuật chống UV IP66 + Đèn LED Spotlight răn đe',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Là dòng camera Wi-Fi hiếm hoi tương thích đầy đủ chuẩn ONVIF để lưu về đầu ghi NVR & NAS',
      'Tích hợp AI phát hiện người, phương tiện và tự động bám đuổi chuyển động 360°',
      'Hỗ trợ cả Wi-Fi không dây lẫn cắm dây mạng LAN cố định khi cần'
    ],
    proTip: 'Kết nối VIGI C540-W không dây về đầu ghi VIGI NVR để tập trung toàn bộ camera có dây và không dây vào cùng 1 màn hình.'
  },
  {
    id: 'ly-cam-tapo-c320ws',
    name: 'Camera Thân Wi-Fi Không Dây LIANYUE (VN) Tapo C320WS 2K QHD',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Camera Thân Wi-Fi Ngoài Trời Có Màu Ban Đêm',
    scientificName: 'Không Dây Wi-Fi 2 Ăng-ten · 2K QHD 4MP · Starlight Color · IP66',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 1290000,
    originalPrice: 1550000,
    rating: 4.9,
    reviewCount: 89,
    image: '/src/assets/images/cam_wifi_ptz_1796434226167.jpg',
    badge: 'LIANYUE (VN) · Camera Thân Wi-Fi',
    shortDescription: 'Camera thân trụ cố định kết nối Wi-Fi không dây ngoài trời của LIANYUE (VN), ống kính Starlight cho màu sắc rực rỡ trong đêm và còi báo động tích hợp.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: 'Wi-Fi 2x2 MIMO + Cổng Ethernet Dự Phòng · IP66',
    height: '142.3 x 103.4 x 64.3 mm · Gắn tường ngoài trời',
    potMaterial: 'Vỏ kín nước IP66 + 2 Ăng-ten Wi-Fi gắn ngoài',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Ghi hình 2K sắc nét gấp 1.7 lần Full HD 1080p, đọc rõ biển số xe trước cửa',
      'Hai ăng-ten ngoài giúp truyền video mượt mà qua nhiều lớp tường bê tông',
      'Đàm thoại 2 chiều to rõ kèm còi hú cảnh báo khi có người đột nhập'
    ],
    proTip: 'Bắt vít thẳng chân đế vào tường cổng cao 3m hướng xiên góc 30° để quan sát bao quát cửa ra vào.'
  },
  {
    id: 'ly-cam-vigi-c350',
    name: 'Camera Có Dây PoE 5MP LIANYUE (VN) VIGI C350 Chống Nước IP67',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Camera Thân Có Dây PoE 5MP Siêu Nét IP67',
    scientificName: 'Có Dây PoE (802.3af/at) · 5MP 2880x1620 · Smart Detection · IP67',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 2290000,
    originalPrice: 2650000,
    rating: 5.0,
    reviewCount: 44,
    image: '/src/assets/images/cam_poe_bullet_1796434226463.jpg',
    badge: 'LIANYUE (VN) · Có Dây PoE 5MP',
    shortDescription: 'Phiên bản nâng cấp độ phân giải 5MP Ultra HD của dòng camera có dây PoE LIANYUE VIGI, đạt chuẩn chống bụi nước công nghiệp IP67 và WDR thực 120dB.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: 'Có Dây RJ45 PoE+ · 5MP Full-Color · Mic Tích Hợp',
    height: '184 x 74 x 74 mm · Thân kim loại chịu nắng mưa',
    potMaterial: 'Hợp kim nhôm tản nhiệt + Gioăng cao su IP67',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Độ phân giải 5MP 2880x1620 giúp phóng to kiểm tra chi tiết hàng hóa và mã vận đơn trong kho',
      'Công nghệ True WDR 120dB chống chói lóa đèn pha xe tải ban đêm tại cổng nhà máy',
      'Chỉ cần 1 sợi cáp mạng Cat6 cấp nguồn PoE & truyền dữ liệu ổn định 24/7'
    ],
    proTip: 'Ưu tiên chọn ống kính 2.8mm cho góc siêu rộng trong kho hoặc 4mm cho cổng bảo vệ.'
  },
  {
    id: 'ly-m8550-mifi-5g',
    name: 'Bộ Phát Wi-Fi 6E Di Động 5G LIANYUE (VN) M8550 Pin 4700mAh',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Cục Phát Wi-Fi 5G Cầm Tay 3.6Gbps + Cổng LAN',
    scientificName: '5G 3.4Gbps · Wi-Fi 6E Tri-Band AXE3600 · Cổng LAN 2.5G + Màn Hình Cảm Ứng',
    category: 'radio_5g',
    categoryLabel: 'Bộ Đàm & Gateway 5G',
    price: 7890000,
    originalPrice: 8790000,
    rating: 4.9,
    reviewCount: 38,
    image: '/products/mifi-5g.svg',
    badge: 'LIANYUE (VN) · 5G Di Động + LAN 2.5G',
    shortDescription: 'Bộ phát Wi-Fi 6E di động dùng SIM 5G trang bị màn hình màu cảm ứng, pin 4700mAh dùng suốt 14 giờ và cổng mạng LAN 2.5G cho kỹ sư đi công tác, triển lãm.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: 'SIM 5G/4G + Wi-Fi 6E + 1x RJ45 2.5G + USB-C',
    height: '135 x 75.5 x 20.4 mm · Bỏ túi gọn nhẹ',
    potMaterial: 'Vỏ mờ cao cấp + Khe ăng-ten ngoài TS-9',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Phát Wi-Fi 6E băng tần 6GHz tốc độ 3.6Gbps cho tối đa 32 thiết bị laptop/điện thoại cùng lúc',
      'Tích hợp cổng LAN 2.5Gbps cắm trực tiếp máy trạm hoặc Switch dự phòng khi đi sự kiện',
      'Pin dung lượng 4700mAh sạc nhanh PD qua USB-C hoạt động liên tục cả ngày làm việc'
    ],
    proTip: 'Bật chế độ Tether USB-C hoặc cắm dây LAN 2.5G để vừa sạc vừa phát Internet độ trễ thấp nhất.'
  },
  {
    id: 'ly-tapo-p110m-plug',
    name: 'Ổ Cắm Thông Minh Đo Điện Matter LIANYUE (VN) Tapo P110M 16A',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Smart Plug Wi-Fi Đo Công Suất Tiêu Thụ Matter',
    scientificName: 'Chứng Nhận Matter · Tải Lớn 3680W 16A · Giám Sát Điện Năng Thời Gian Thực',
    category: 'electronics_power',
    categoryLabel: 'NAS & Điện Tử Công Nghiệp',
    price: 420000,
    originalPrice: 520000,
    rating: 4.9,
    reviewCount: 134,
    image: '/products/smart-plug.svg',
    badge: 'LIANYUE (VN) · Matter + Đo Công Suất',
    shortDescription: 'Ổ cắm thông minh Wi-Fi đạt chuẩn Matter quốc tế sản xuất tại LIANYUE (VN), hỗ trợ đo điện năng tiêu thụ chính xác và hẹn giờ khởi động lại thiết bị mạng từ xa.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: 'Wi-Fi 2.4GHz + Bluetooth Setup · Tải Tối Đa 16A / 3680W',
    height: '72 x 51 x 40 mm · Nhỏ gọn không che ổ kế bên',
    potMaterial: 'Nhựa chống cháy UL94-V0 an toàn điện tuyệt đối',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Theo dõi chính xác số điện kWh & công suất Watt tức thời của máy chủ, Switch hoặc điều hòa',
      'Tự động ngắt điện khi phát hiện quá tải bảo vệ thiết bị điện tử đắt tiền',
      'Tương thích Apple HomeKit, Google Home, Alexa và ứng dụng Tapo qua chuẩn Matter'
    ],
    proTip: 'Đặt lịch tắt bật 1 phút lúc 3 giờ sáng hàng tuần để làm mới hệ thống Router/Modem nhà mạng.'
  },
  {
    id: 'ly-tapo-p300-strip',
    name: 'Ổ Cắm Kéo Dài Thông Minh Matter LIANYUE (VN) Tapo P300 + USB-C PD',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Thanh Nguồn Thông Minh 3 Ổ AC Độc Lập + USB 18W',
    scientificName: 'Matter Certified · 3 Ổ Cắm Điều Khiển Riêng + 2 USB-A + 1 USB-C PD 18W',
    category: 'electronics_power',
    categoryLabel: 'NAS & Điện Tử Công Nghiệp',
    price: 990000,
    originalPrice: 1190000,
    rating: 4.9,
    reviewCount: 78,
    image: '/products/smart-strip.svg',
    badge: 'LIANYUE (VN) · Smart Power Strip',
    shortDescription: 'Thanh nguồn thông minh 3 ổ cắm AC điều khiển bật tắt độc lập từng cổng qua Wi-Fi kèm 3 cổng sạc nhanh USB-C/USB-A, tích hợp chống sét bảo vệ bàn làm việc.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: 'Wi-Fi Matter · 3 AC Independent + 3 USB 18W PD/QC3.0',
    height: '268 x 55 x 40 mm · Dây nguồn lõi đồng 1.5m',
    potMaterial: 'Vỏ chống cháy PC + Mạch chống quá tải & chống sét',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Điều khiển bật/tắt riêng rẽ từng ổ cắm Modem, Switch nhỏ, Đèn bàn hoặc Camera từ xa',
      'Cổng sạc nhanh USB-C PD 18W và 2 USB-A cấp nguồn trực tiếp cho Camera Tapo/Home Hub',
      'Tích hợp màn trập bảo vệ trẻ em và cầu chì chống quá áp'
    ],
    proTip: 'Gán tên riêng cho 3 ổ (Modem ISP, Router chính, Switch PoE) để khởi động lại từng thiết bị từ xa qua điện thoại.'
  },
  {
    id: 'ly-tapo-t315-eink',
    name: 'Cảm Biến Nhiệt Độ & Độ Ẩm Màn E-Ink LIANYUE (VN) Tapo T315',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Giám Sát Phòng Server / Kho Linh Kiện ±0.3°C',
    scientificName: 'Cảm Biến Thụy Sĩ ±0.3°C / ±3%RH · Màn Hình E-Ink 2.7" · Cảnh Báo App',
    category: 'electronics_power',
    categoryLabel: 'NAS & Điện Tử Công Nghiệp',
    price: 590000,
    originalPrice: 720000,
    rating: 5.0,
    reviewCount: 67,
    image: '/products/eink-sensor.svg',
    badge: 'LIANYUE (VN) · Giám Sát Tủ Rack / Kho',
    shortDescription: 'Thiết bị đo nhiệt độ và độ ẩm độ chính xác cao cấp Thụy Sĩ hiển thị trên màn hình giấy điện tử E-Ink 2.7 inch, gửi cảnh báo ngay khi tủ Server/kho bị nóng ẩm vượt ngưỡng.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: 'Sub-1G Tiết Kiệm Pin (Pin AAA Chạy 2 Năm) + Tapo Hub',
    height: '62 x 62 x 24.5 mm · Đế nam châm gắn tủ Rack',
    potMaterial: 'Màn hình E-Ink chống chói 2.7" + Cảm biến Sensirion',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Gắn trực tiếp lên thành tủ rack hoặc kho linh kiện điện tử nhờ đế nam châm tích hợp',
      'Cập nhật dữ liệu mỗi 2 giây và lưu biểu đồ lịch sử nhiệt độ/độ ẩm 2 năm để xuất báo cáo CSV',
      'Tự động kích hoạt quạt làm mát hoặc điều hòa khi ghép nối với Ổ cắm Tapo P110M'
    ],
    proTip: 'Đặt ngưỡng cảnh báo 28°C và độ ẩm >65% để bảo vệ Server, NAS và thiết bị quang phòng máy luôn mát khô.'
  },
  {
    id: 'ly-cable-cat8-pack',
    name: 'Bộ 5 Cáp Nhảy Mạng Cat8 SFTP 40Gbps LIANYUE (VN) Bọc Giáp Bện',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Dây Nhảy Cat8 2000MHz Chống Nhiễu 40GbE PoE++',
    scientificName: 'Cat8 2000MHz 40Gbps · Lõi Đồng Thuần 26AWG S/FTP · Đầu Bấm Mạ Vàng 50U',
    category: 'switch_enterprise',
    categoryLabel: 'Switch & Hạ Tầng Mạng',
    price: 890000,
    originalPrice: 1090000,
    rating: 5.0,
    reviewCount: 93,
    image: '/products/fiber-patch-cat8.svg',
    badge: 'LIANYUE (VN) · Cat8 40Gbps PoE++',
    shortDescription: 'Bộ 5 sợi cáp mạng nhảy tủ rack chuẩn Cat8 S/FTP chống nhiễu 2 lớp, hỗ trợ tốc độ lên tới 40Gbps và dòng PoE++ 90W giữa Router 10G, Switch và NAS.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: 'Quang SFP+ / PoE+',
    watering: '40 Gbps · Băng Thông 2000MHz · 5 Sợi x 2m',
    height: 'Chiều dài tiêu chuẩn 2m / sợi (Bộ 5 sợi)',
    potMaterial: 'Vỏ bện Nylon chịu lực + Giáp nhôm đôi S/FTP + Đầu đồng mạ vàng',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Truyền dẫn mượt mà tốc độ 10GbE / 25GbE / 40GbE không suy hao gói tin trong phòng máy',
      'Lõi đồng nguyên chất dẫn điện tốt giúp không sụt áp khi cấp nguồn PoE++ 90W',
      'Đầu bấm đúc liền chống gãy lẫy và chống oxy hóa vùng biển độ ẩm cao'
    ],
    proTip: 'Dùng để kết nối từ Modem 10G -> Router Wi-Fi 7 -> Switch Core -> NAS 10GbE đạt băng thông tối đa.'
  },
  {
    id: 'tel-yealink-uh37',
    name: 'Tai Nghe Chống Ồn Call Center Yealink UH37 Dual-Mic AI USB-C',
    vietnameseName: 'Yealink UH37 Dual USB-C/A (2 Micro Khử Ồn AI · Nhẹ 139g · Đèn BusyLight)',
    scientificName: 'Dual Micro Noise Canceling · Loa 35mm Hi-Fi · Nút Điều Khiển Teams/Call',
    category: 'telecom_voip',
    categoryLabel: 'Tổng Đài VoIP & Hội Nghị',
    price: 1790000,
    originalPrice: 2090000,
    rating: 4.9,
    reviewCount: 57,
    image: '/products/headset-uh37.svg',
    badge: 'Chống Ồn Call Center & Họp Zoom',
    shortDescription: 'Tai nghe có dây chuyên dụng cho tổng đài viên CSKH và nhân viên họp trực tuyến nhiều giờ, 2 micro khử ồn chủ động loại bỏ hoàn toàn tiếng nói bàn bên cạnh.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: 'Cắm USB-C & Đầu Chuyển USB-A · Tương Thích Điện Thoại IP Yealink',
    height: 'Siêu nhẹ 139.5g · Đệm tai da Protein Memory Foam',
    potMaterial: 'Khung thép đàn hồi + Đèn đỏ BusyLight tự sáng khi đang gọi',
    fengShuiElement: 'Yealink & Poly',
    benefits: [
      'Gập cần micro lên trên là tự động tắt tiếng Mute cực nhanh khi cần trao đổi riêng',
      'Đèn LED đỏ hai bên tai tự bật sáng báo hiệu "Đang họp/gọi" cho đồng nghiệp xung quanh',
      'Trọng lượng siêu nhẹ đeo liên tục 8 tiếng không đau vành tai'
    ],
    proTip: 'Cắm trực tiếp vào cổng USB trên điện thoại bàn Yealink SIP-T46U hoặc T58W Pro là nhận ngay.'
  },
  {
    id: 'tel-yealink-cp965',
    name: 'Điện Thoại Hội Nghị Đa Hướng Hình Sao Yealink CP965 PoE',
    vietnameseName: 'Yealink CP965 Android Conference Phone (12 Micro 360° Thu 6m · Màn 5")',
    scientificName: '12+1 Micro Thu Âm 360° 6m · Màn Cảm Ứng 5" · Wi-Fi/Bluetooth/PoE',
    category: 'telecom_voip',
    categoryLabel: 'Tổng Đài VoIP & Hội Nghị',
    price: 15900000,
    originalPrice: 17800000,
    rating: 5.0,
    reviewCount: 23,
    image: '/products/spider-phone.svg',
    badge: '12 Micro Thu 6m · Phòng Họp Lớn',
    shortDescription: 'Điện thoại hội nghị hình sao đẳng cấp đặt giữa bàn họp lớn, tích hợp mảng 13 micro thu giọng nói 360° rõ nét trong bán kính 6m và chạy Android mượt mà.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '1x RJ45 PoE (802.3af) + Wi-Fi 5G + Bluetooth + USB-C',
    height: '328 x 322 x 62 mm · Thiết kế mặt vải Acoustic chống tràn nước',
    potMaterial: 'Vải âm học kháng bụi nước + Màn hình cảm ứng kính cường lực 5"',
    fengShuiElement: 'Yealink & Poly',
    benefits: [
      'Khử tiếng ồn gõ phím, lật giấy và tiếng máy chiếu bằng AI Noise Proof thế hệ mới',
      'Có thể ghép nối mở rộng 3 máy CP965 nối tiếp nhau theo mô hình Star Cascade cho hội trường lớn',
      'Cắm 1 dây mạng PoE duy nhất đặt giữa bàn họp không vướng ổ điện'
    ],
    proTip: 'Kích hoạt chế độ thu âm Pentagram và mở rộng thêm cặp micro không dây CPW65 cho bàn họp dài trên 8m.'
  },
  {
    id: 'tel-yeastar-p550',
    name: 'Tổng Đài IP Doanh Nghiệp Yeastar P550 (50 User · Linkus Cloud)',
    vietnameseName: 'Yeastar P550 IP PBX System (50 Máy Nhánh · 25 Cuộc Gọi Đồng Thời · Call Center)',
    scientificName: '50 User SIP · 25 Cuộc Gọi Song Song · Khe Module FXO/FXS/4G · Softphone Linkus',
    category: 'telecom_voip',
    categoryLabel: 'Tổng Đài VoIP & Hội Nghị',
    price: 11890000,
    originalPrice: 13200000,
    rating: 5.0,
    reviewCount: 28,
    image: '/products/pbx-yeastar.svg',
    badge: 'Tổng Đài IP Hiện Đại · Có App Di Động',
    shortDescription: 'Tổng đài IP phần cứng chuẩn doanh nghiệp vừa của Yeastar tích hợp tính năng hàng đợi Call Center, ghi âm tự động và ứng dụng nghe gọi nội bộ Linkus trên Smartphone.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '2x Gigabit LAN/WAN + Khe Thẻ Nhớ TF + Cổng Module FXO/4G',
    height: '340 x 210 x 44 mm · Gắn tủ Rack 1U hoặc để bàn',
    potMaterial: 'Khung thép tản nhiệt công nghiệp · Màn LED báo line',
    fengShuiElement: 'Yealink & Poly',
    benefits: [
      'Cấp sẵn ứng dụng Linkus trên iOS/Android/PC giúp nhân viên nghe số tổng đài công ty ở mọi nơi',
      'Hiển thị bảng giám sát hàng đợi cuộc gọi Wallboard & tích hợp CRM trực quan',
      'Hoạt động ổn định tương thích 100% đầu số cố định SIP Trunk VNPT, Viettel, FPT, CMC'
    ],
    proTip: 'Lắp thêm module 4G LTE dự phòng trực tiếp vào bo mạch Yeastar P550 để giữ liên lạc hotline ngay cả khi mất Internet.'
  },
  {
    id: 'tel-yealink-w76p',
    name: 'Hệ Thống Điện Thoại DECT Chuyên Dụng Yealink W76P (10 Máy Nhánh)',
    vietnameseName: 'Yealink W76P DECT IP Bundle (Trạm W70B + Tay Con W56H Màn Màu 2.4")',
    scientificName: 'Màn Hình Lớn 2.4" · Pin Thoại 30 Giờ · Jack Tai Nghe 3.5mm · Phủ Sóng 300m',
    category: 'telecom_voip',
    categoryLabel: 'Tổng Đài VoIP & Hội Nghị',
    price: 4690000,
    originalPrice: 5250000,
    rating: 4.9,
    reviewCount: 31,
    image: '/products/dect-w76p.svg',
    badge: 'Tay Con Màn 2.4" · Có Jack Tai Nghe',
    shortDescription: 'Bộ điện thoại cầm tay không dây DECT cao cấp hơn với màn hình màu lớn 2.4 inch, thời lượng pin thoại 30 giờ, loa ngoài cực lớn và jack cắm tai nghe 3.5mm cho quản lý kho.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '1x GbE PoE Base W70B · Quản Lý 10 Tay Con Không Dây · Chờ 400h',
    height: 'Tay cầm 176 x 50 x 24 mm · Chân sạc đứng',
    potMaterial: 'Vỏ chống bám bụi + Kẹp thắt lưng chuyên dụng',
    fengShuiElement: 'Yealink & Poly',
    benefits: [
      'Màn hình 2.4 inch hiển thị danh bạ, lịch sử cuộc gọi và phím tắt thao tác cực kỳ dễ đọc',
      'Âm thanh HD Voice loa ngoài to rõ ngay giữa kho hàng và hỗ trợ sạc nhanh qua USB',
      'Mở rộng tối đa 10 tay con nhận 10 số máy nhánh khác nhau trên cùng 1 trạm phát W70B'
    ],
    proTip: 'Ghép thêm bộ tiếp sóng RT30 khi cần mở rộng phạm vi liên lạc xuyên nhiều dãy kho lạnh dài hơn 100m.'
  }
];

export const EXTRA_OFFICIAL_PRODUCTS: PlantProduct[] = EXTRA_SEEDS.map(buildExtraProduct);
