import { PlantProduct, Coupon } from '../types';
import { EXTENDED_PRODUCTS } from './extendedCatalog';
import heroNetworkDatacenter from '../assets/images/hero_network_datacenter_1796397185857.jpg';

export const HERO_IMAGE = heroNetworkDatacenter;

export const PLANT_PRODUCTS: PlantProduct[] = [
  {
    id: 'tp-archer-be900',
    name: 'Router Wi-Fi 7 Archer BE900 BE24000 Quad-Band',
    vietnameseName: '4 Băng Tần Wi-Fi 7 24 Gbps · 2x 10G SFP+ Combo & 4x 2.5G · Màn Hình Cảm Ứng',
    scientificName: 'Wi-Fi 7 802.11be · Quad-Band 24 Gbps · 2x 10G (SFP+ Combo) + 4x 2.5G',
    category: 'router_wifi',
    categoryLabel: 'Router Wi-Fi',
    price: 14490000,
    originalPrice: 16490000,
    rating: 5.0,
    reviewCount: 74,
    image: '/products/official/archer-be900.png',
    badge: 'Wi-Fi 7 Flagship · 24 Gbps',
    shortDescription: 'Router Wi-Fi 7 bốn băng tần BE24000 tốc độ 24 Gbps chuẩn tp-link.com/vn với 2 băng tần 5GHz tách biệt, 2 cổng 10Gbps (SFP+/RJ45 Combo), 4 cổng 2.5Gbps và màn hình cảm ứng.',
    fullDescription: 'Archer BE900 là router Wi-Fi 7 đầu bảng theo chuẩn thông số tp-link.com/vn: bốn băng tần BE24000 tốc độ tổng hợp 24 Gbps, 12 ăng-ten định hướng tối ưu bên trong cùng 2 cổng 10Gbps (gồm 1 cổng Combo RJ45/SFP+ quang học) và 4 cổng 2.5Gbps LAN. Màn hình cảm ứng trực quan kèm LED ma trận hiển thị lưu lượng mạng, thời tiết và trạng thái kết nối ngay tức thì.',
    careLevel: 'Doanh Nghiệp & KCN',
    lightRequirement: 'Wi-Fi 7 / Wi-Fi 6',
    watering: '24 Gbps Quad-Band · 2x 10GbE + 4x 2.5GbE + 2x USB',
    height: '302 x 262.5 x 96 mm · 12 Ăng-ten ngầm hiệu suất cao',
    potMaterial: 'Phân phối chính hãng chuẩn tp-link.com/vn',
    fengShuiElement: 'Dòng Archer Wi-Fi',
    benefits: [
      'Công nghệ Wi-Fi 7 Multi-Link Operation (MLO), kênh rộng 320MHz & 4K-QAM độ trễ siêu thấp',
      'Cổng Combo 10G SFP+/RJ45 cắm trực tiếp module quang hoặc đường truyền NAS 10Gbps',
      'Màn hình cảm ứng + LED ma trận quản lý nhanh, hỗ trợ EasyMesh & bảo mật HomeShield Pro'
    ],
    careGuide: {
      light: 'Bốn băng tần Wi-Fi 7: 6GHz (11520 Mbps) + 5GHz-1 (5760 Mbps) + 5GHz-2 (5760 Mbps) + 2.4GHz (1376 Mbps).',
      water: 'Cổng kết nối: 1x 10G WAN/LAN, 1x 10G SFP+/RJ45 Combo, 4x 2.5G LAN, 1x 1G LAN, 1x USB 3.0 & 1x USB 2.0.',
      soil: 'Hỗ trợ VPN Server/Client (WireGuard/OpenVPN), chia mạng IoT riêng biệt và bảo mật HomeShield.',
      fertilizer: 'Bảo hành chính hãng 36 tháng, nguyên seal CO/CQ và hóa đơn VAT tại showroom 3L Tech.',
      proTip: 'Kích hoạt băng tần 6GHz độ rộng kênh 320MHz kết hợp cổng 10G SFP+ về Switch TL-SX1008 để đạt băng thông Wi-Fi tối đa cho studio/văn phòng.'
    },
    inStock: true,
    potVariants: [
      { id: 'tp-be900-std', name: '1 Bộ Archer BE900 Nguyên Seal Chính Hãng', extraPrice: 0 },
      { id: 'tp-be900-cat8', name: 'Combo Archer BE900 + Module 10G SFP+ & 2 Cáp Cat8 SFTP', extraPrice: 1450000 }
    ]
  },
  {
    id: 'tp-archer-ax73',
    name: 'Router Wi-Fi 6 Archer AX73 AX5400 Dual-Band',
    vietnameseName: 'Wi-Fi 6 AX5400 (4804 + 574 Mbps) · 6 Ăng-ten · HE160 · 5 Cổng Gigabit & USB 3.0',
    scientificName: 'Wi-Fi 6 802.11ax · 5.4 Gbps (4804 + 574 Mbps) · Băng Thông 160MHz',
    category: 'router_wifi',
    categoryLabel: 'Router Wi-Fi',
    price: 2490000,
    originalPrice: 2890000,
    rating: 4.9,
    reviewCount: 164,
    image: '/products/official/archer-ax73.png',
    badge: 'AX5400 Bán Chạy #1',
    shortDescription: 'Router Wi-Fi 6 AX5400 6 ăng-ten quốc dân chuẩn tp-link.com/vn, băng tần 5GHz đạt 4804 Mbps với kênh 160MHz, tản nhiệt bề mặt lớn & chịu tải 200+ thiết bị.',
    fullDescription: 'Archer AX73 là mẫu Router Wi-Fi 6 hiệu năng trên giá thành nổi bật nhất. Sở hữu kiến trúc 4T4R kết hợp HE160 đẩy tốc độ băng tần 5GHz lên 4.8 Gbps, vi xử lý Triple-Core 1.5GHz mượt mà cho livestream 4K, họp trực tuyến và kết nối hàng loạt camera/smarthome qua công nghệ EasyMesh.',
    careLevel: 'Văn Phòng & Cửa Hàng',
    lightRequirement: 'Wi-Fi 7 / Wi-Fi 6',
    watering: '5.4 Gbps · 1x Gigabit WAN + 4x Gigabit LAN + USB 3.0',
    height: '272.5 x 147.2 x 49.2 mm · 6 Ăng-ten cố định hiệu suất cao',
    potMaterial: 'Phân phối chính hãng chuẩn tp-link.com/vn',
    fengShuiElement: 'Dòng Archer Wi-Fi',
    benefits: [
      'Cấu trúc 4T4R & HE160 băng thông 5GHz đạt 4804 Mbps xuyên tường mạnh mẽ cho nhà 3 tầng',
      'Cổng USB 3.0 chia sẻ ổ cứng di động thành đám mây gia đình nhanh chóng',
      'Tích hợp EasyMesh mở rộng vùng phủ dễ dàng với bộ mở rộng sóng RE705X / RE505X'
    ],
    careGuide: {
      light: 'Chuẩn Wi-Fi 6 IEEE 802.11ax/ac/n/a: 5GHz (4804 Mbps) + 2.4GHz (574 Mbps).',
      water: '1 cổng Gigabit WAN + 4 cổng Gigabit LAN (hỗ trợ Static Link Aggregation gộp 2 cổng LAN).',
      soil: 'Hỗ trợ VPN Server, HomeShield bảo vệ IoT, kiểm soát trẻ em và quản lý qua app Tether.',
      fertilizer: 'Mặt trên thiết kế lưới tản nhiệt diện tích lớn giúp Router chạy mát 24/7 không tụt tốc độ.',
      proTip: 'Bật tính năng Smart Connect trên Tether App để điện thoại và laptop tự động bám sóng 5GHz tốc độ cao khi ở gần và chuyển 2.4GHz khi ra xa.'
    },
    inStock: true,
    potVariants: [
      { id: 'tp-ax73-std', name: '1 Bộ Archer AX73 Chính Hãng', extraPrice: 0 },
      { id: 'tp-ax73-mesh', name: 'Combo Archer AX73 + Kích Sóng RE505X EasyMesh', extraPrice: 1150000 }
    ]
  },
  {
    id: 'tp-deco-be65',
    name: 'Hệ Thống Wi-Fi 7 Mesh Deco BE65 BE11000 (Bộ 2 Node)',
    vietnameseName: 'Tri-Band Wi-Fi 7 11 Gbps · 4x 2.5Gbps mỗi Node · MLO Backhaul · Phủ 540m²',
    scientificName: 'Wi-Fi 7 Mesh BE11000 · Tri-Band 11 Gbps · 4x 2.5GbE/Node',
    category: 'wifi_mesh',
    categoryLabel: 'Wi-Fi Mesh Deco',
    price: 11990000,
    originalPrice: 13490000,
    rating: 5.0,
    reviewCount: 62,
    image: '/products/official/deco-be65.png',
    badge: 'Mesh Wi-Fi 7 · 4x 2.5G',
    shortDescription: 'Hệ thống Wi-Fi 7 Mesh ba băng tần BE11000 chuẩn tp-link.com/vn, mỗi Node trang bị 4 cổng 2.5Gbps cùng công nghệ Combined Wired & Wireless Backhaul siêu ổn định.',
    fullDescription: 'Deco BE65 mang công nghệ Wi-Fi 7 băng tần 6GHz kênh 320MHz vào hệ thống lưới phủ sóng toàn nhà không điểm chết. Mỗi Node có tới 4 cổng mạng 2.5Gbps và cổng USB 3.0, kết hợp đồng thời Backhaul có dây và không dây MLO cho tốc độ mượt mà ở mọi tầng lầu.',
    careLevel: 'Doanh Nghiệp & KCN',
    lightRequirement: 'Wi-Fi Mesh / EasyMesh',
    watering: '11 Gbps · 4x 2.5GbE + USB 3.0 mỗi Node · Phủ 540m²',
    height: '107.5 x 107.5 x 176 mm (x2 Node) · Bộ 2 Pack',
    potMaterial: 'Phân phối chính hãng chuẩn tp-link.com/vn',
    fengShuiElement: 'Dòng Deco Mesh',
    benefits: [
      'AI-Driven Mesh tự động tối ưu đường truyền và chuyển vùng 802.11k/v/r không rớt cuộc gọi',
      'Hỗ trợ tới 200 thiết bị truy cập cùng lúc không nghẽn băng thông',
      '4 cổng 2.5Gbps trên từng Node dễ dàng nối trực tiếp NAS, PC và Switch Multi-Gig'
    ],
    careGuide: {
      light: 'Ba băng tần Wi-Fi 7: 6GHz (5760 Mbps) + 5GHz (4320 Mbps) + 2.4GHz (688 Mbps).',
      water: 'Mỗi Node có 4 cổng WAN/LAN 2.5Gbps tự động nhận diện và 1 cổng USB 3.0.',
      soil: 'Quản trị từ xa qua Deco App tiếng Việt, tích hợp HomeShield bảo vệ camera & thiết bị IoT.',
      fertilizer: 'Bảo hành chính hãng 36 tháng; hỗ trợ khảo sát vị trí đặt Node tại Hải Phòng & toàn quốc.',
      proTip: 'Nối dây cáp Cat6/Cat6A giữa Node chính và Node phụ để tận dụng đồng thời cả Backhaul có dây lẫn không dây.'
    },
    inStock: true,
    potVariants: [
      { id: 'be65-pack2', name: 'Bộ 2 Node Deco BE65 (Phủ Sóng 540m²)', extraPrice: 0 },
      { id: 'be65-pack3', name: 'Bộ 3 Node Deco BE65 (Phủ Sóng 750m²)', extraPrice: 5200000 }
    ]
  },
  {
    id: 'tp-deco-x50',
    name: 'Hệ Thống Wi-Fi 6 Mesh Deco X50 AX3000 (Bộ 3 Node)',
    vietnameseName: 'Dual-Band Wi-Fi 6 AX3000 · HE160 · 3x Gigabit/Node · Phủ Sóng 600m² · 150 Thiết Bị',
    scientificName: 'Wi-Fi 6 Mesh AX3000 · 3.0 Gbps (2402 + 574 Mbps) · 3x Gigabit/Node',
    category: 'wifi_mesh',
    categoryLabel: 'Wi-Fi Mesh Deco',
    price: 6190000,
    originalPrice: 6890000,
    rating: 4.9,
    reviewCount: 158,
    image: '/products/official/deco-x50.png',
    badge: 'Mesh Bán Chạy #1',
    shortDescription: 'Bộ 3 Node Wi-Fi 6 Mesh AX3000 được ưa chuộng nhất, băng thông 160MHz phủ sóng liền mạch tới 600m² cho nhà 3–5 tầng hoặc văn phòng với 3 cổng Gigabit mỗi Node.',
    fullDescription: 'Deco X50 mang sức mạnh Wi-Fi 6 kênh rộng 160MHz kết hợp AI-Driven Mesh trong bộ 3 trụ trắng thanh lịch. Mỗi Node có tới 3 cổng Gigabit WAN/LAN giúp linh hoạt cắm dây Backhaul và nối thẳng cho PC, Smart TV hoặc đầu ghi camera mà không cần mua thêm bộ chia mạng nhỏ.',
    careLevel: 'Gia Đình & Căn Hộ',
    lightRequirement: 'Wi-Fi Mesh / EasyMesh',
    watering: '3.0 Gbps · 3x Gigabit mỗi Node · Phủ 600m²',
    height: '110 x 110 x 114 mm (x3 Node) · Bộ 3 Pack',
    potMaterial: 'Phân phối chính hãng chuẩn tp-link.com/vn',
    fengShuiElement: 'Dòng Deco Mesh',
    benefits: [
      'Độ rộng kênh 160MHz nhân đôi tốc độ thực tế cho smartphone và laptop hỗ trợ Wi-Fi 6',
      'Mỗi Node tích hợp 3 cổng Gigabit RJ45 tiện lợi đấu dây trực tiếp lên TV, PC hoặc Switch',
      'Hòa lưới mượt mà tới 150 thiết bị với 1 tên Wi-Fi duy nhất không lo rớt mạng khi di chuyển tầng'
    ],
    careGuide: {
      light: 'Wi-Fi 6 băng tần kép: 5GHz (2402 Mbps HE160) + 2.4GHz (574 Mbps).',
      water: '3 cổng Gigabit Ethernet tự nhận WAN/LAN trên mỗi Node, hỗ trợ Wired Ethernet Backhaul.',
      soil: 'Tích hợp HomeShield quét lỗ hổng mạng, chặn trang web độc hại và hẹn giờ học tập cho trẻ.',
      fertilizer: 'Hoạt động tương thích với tất cả các model Deco khác khi cần mở rộng thêm Node sau này.',
      proTip: 'Đặt 1 Node ở mỗi tầng (gần cầu thang hoặc hành lang) và chuyển modem nhà mạng sang chế độ Bridge để Deco X50 cấp IP mượt mà nhất.'
    },
    inStock: true,
    potVariants: [
      { id: 'x50-pack3', name: 'Bộ 3 Node Deco X50 (Phủ Sóng 600m²)', extraPrice: 0 },
      { id: 'x50-pack2', name: 'Bộ 2 Node Deco X50 (Phủ Sóng 420m²)', extraPrice: -1750000 }
    ]
  },
  {
    id: 'tp-tapo-c520ws',
    name: 'Camera Wi-Fi Ngoài Trời 360° Tapo C520WS 2K QHD',
    vietnameseName: '2K QHD 4MP · Starlight F1.6 Có Màu Ban Đêm · Xoay 360° · 2 Ăng-ten + LAN · IP66',
    scientificName: '2K QHD 4MP (2560x1440) · F1.6 Starlight · Pan/Tilt 360° · IP66',
    category: 'camera_tapo',
    categoryLabel: 'Camera An Ninh',
    price: 950000,
    originalPrice: 1150000,
    rating: 5.0,
    reviewCount: 126,
    image: '/products/official/tapo-c520ws.jpg',
    badge: 'Ngoài Trời 360° #1',
    shortDescription: 'Camera Wi-Fi ngoài trời quay quét 360° đầu bảng, độ phân giải 2K QHD 4MP khẩu độ lớn F1.6 ghi hình Starlight có màu ban đêm, IP66 & 2 ăng-ten kép kèm cổng LAN RJ45.',
    fullDescription: 'Tapo C520WS là mẫu camera ngoài trời toàn diện chuẩn tp-link.com/vn: xoay ngang 360° và dọc 130° xóa mọi góc khuất, 2 ăng-ten Wi-Fi ngoài xuyên tường khỏe kèm 1 cổng mạng RJ45 dự phòng, AI nhận diện miễn phí Người/Thú cưng/Xe cộ và còi đèn báo động chủ động.',
    careLevel: 'Gia Đình & Căn Hộ',
    lightRequirement: 'Camera AI / Starlight',
    watering: '2K QHD 4MP · Wi-Fi Dual-Antenna + LAN RJ45 · IP66',
    height: '123.8 x 123 x 90 mm · Quay 360° / Chống nước IP66',
    potMaterial: 'Phân phối chính hãng chuẩn tp-link.com/vn',
    fengShuiElement: 'Dòng Camera Tapo',
    benefits: [
      'Cảm biến Starlight khẩu độ F1.6 thu sáng vượt trội cho video ban đêm có màu sắc rõ nét',
      '2 ăng-ten Wi-Fi gắn ngoài bắt sóng xa ổn định hoặc cắm dây mạng RJ45 linh hoạt tùy địa hình',
      'AI phân loại chính xác Người, Thú cưng, Phương tiện miễn phí trọn đời không cần thuê bao'
    ],
    careGuide: {
      light: 'Độ phân giải 2K QHD (2560 x 1440), khẩu độ F1.6, tầm nhìn đêm lên tới 30 mét.',
      water: 'Hỗ trợ cả kết nối Wi-Fi 2.4GHz băng thông rộng lẫn cổng dây LAN RJ45 10/100Mbps.',
      soil: 'Lưu trữ thẻ nhớ microSD lên tới 512GB hoặc Tapo Care Cloud, đàm thoại 2 chiều và báo động tùy chỉnh.',
      fertilizer: 'Bảo hành chính hãng 24 tháng, lắp đặt ngoài trời mưa nắng bền bỉ chuẩn IP66.',
      proTip: 'Kích hoạt chế độ Tuần Tra (Patrol Mode) đặt 4 góc quay cố định (cổng chính, sân xe, cửa hông, đường đi) để camera tự động quét luân phiên.'
    },
    inStock: true,
    potVariants: [
      { id: 'c520ws-only', name: '1 Camera Tapo C520WS Nguyên Seal', extraPrice: 0 },
      { id: 'c520ws-sd128', name: 'Combo Tapo C520WS + Thẻ Nhớ Chuyên Dụng 128GB', extraPrice: 280000 }
    ]
  },
  {
    id: 'tp-tapo-dl130',
    name: 'Khóa Cửa Thông Minh Wi-Fi Tapo DL130 Vân Tay & Camera',
    vietnameseName: 'Khóa Thông Minh Tích Hợp Camera 2K + Chuông · 6 Cách Mở Khóa · Wi-Fi Trực Tiếp · Pin 10.000mAh',
    scientificName: 'Smart Video Door Lock · 2K QHD Camera + Fingerprint · Wi-Fi + Bluetooth',
    category: 'door_security',
    categoryLabel: 'An Ninh & Kiểm Soát Cửa',
    price: 4290000,
    originalPrice: 4890000,
    rating: 5.0,
    reviewCount: 48,
    image: '/products/official/tapo-dl130.png',
    badge: 'Khóa Camera 2K Mới',
    shortDescription: 'Khóa cửa thông minh tích hợp camera an ninh 2K góc rộng 180° và nút bấm chuông cửa trực tiếp trên thân khóa, hỗ trợ 6 phương thức mở khóa qua vân tay, mã PIN, NFC, Wi-Fi & Apple Home Key.',
    fullDescription: 'Tapo DL130 kết hợp hoàn hảo giữa khóa cửa điện tử bảo mật ANSI/BHMA Grade 2 và chuông cửa camera 2K QHD trên một thiết bị duy nhất. Kết nối thẳng Wi-Fi không cần Hub, đàm thoại hai chiều với khách đứng ngoài cửa ngay trên ứng dụng Tapo, gửi cảnh báo AI phát hiện người và mở khóa từ xa cực kỳ an toàn.',
    careLevel: 'Gia Đình & Căn Hộ',
    lightRequirement: 'An Ninh & Smart Home',
    watering: 'Camera 2K 180° + Vân Tay + Mã PIN + Thẻ/Chìa Cơ · IP65',
    height: 'Pin sạc 10.000mAh tháo rời · Kết nối Wi-Fi + Bluetooth',
    potMaterial: 'Phân phối chính hãng chuẩn tp-link.com/vn',
    fengShuiElement: 'Khóa Cửa, Chuông & Cảm Biến',
    benefits: [
      'Tích hợp sẵn camera 2K QHD nhìn đêm có màu và nút gọi video trực tiếp qua app Tapo',
      'Mở khóa siêu nhanh bằng vân tay sinh trắc học 0.3s, mã PIN ảo chống nhìn trộm, thẻ NFC hoặc app từ xa',
      'Tự động khóa cửa thông minh sau khi đóng, lưu nhật ký lịch sử ra vào chi tiết từng thành viên'
    ],
    careGuide: {
      light: 'Cảm biến vân tay lưu 100 dấu vân tay, tạo mã PIN tạm thời một lần cho khách hoặc giúp việc.',
      water: 'Pin sạc dung lượng cao 10.000mAh dùng nhiều tháng, hỗ trợ cổng cấp nguồn khẩn cấp USB-C.',
      soil: 'Thân ngoài chuẩn chống chịu thời tiết IP65, lắp vừa cửa gỗ/cửa thép tiêu chuẩn dày 35–57mm.',
      fertilizer: 'Bảo hành chính hãng 24 tháng, hỗ trợ tư vấn lắp đặt tại Hải Phòng.',
      proTip: 'Tạo mã PIN định kỳ theo khung giờ (Scheduled Passcode) cho nhân viên dọn dẹp hoặc kỹ thuật bảo trì văn phòng.'
    },
    inStock: true
  },
  ...EXTENDED_PRODUCTS
];

export const TECH_PRODUCTS = PLANT_PRODUCTS;
export const CAMERA_PRODUCTS = PLANT_PRODUCTS;

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: '3LTECH10',
    discountPercent: 10,
    description: 'Giảm 10% cho đơn hàng đầu tiên thiết bị mạng & nhà thông minh tại 3L Tech',
    minOrder: 1500000
  },
  {
    code: 'FREESHIP',
    discountAmount: 60000,
    description: 'Miễn phí vận chuyển đóng gói chống sốc tĩnh điện toàn quốc',
    minOrder: 1500000
  },
  {
    code: 'TPLINKVIP10',
    discountPercent: 10,
    description: 'Giảm 10% cho Router Wi-Fi 7 Archer, Deco Mesh & Switch Omada',
    minOrder: 3000000
  },
  {
    code: 'SMARTHOME15',
    discountPercent: 15,
    description: 'Ưu đãi 15% cho combo Camera, Khóa cửa Tapo, Đèn & Robot hút bụi',
    minOrder: 3000000
  },
  {
    code: 'NGAYLE500K',
    discountAmount: 500000,
    description: 'Trừ thẳng 500.000₫ cho đơn hàng thiết bị công nghệ từ 10 triệu đồng',
    minOrder: 10000000
  }
];

export const STORE_PROMISES = [
  {
    title: 'Phân Phối Chính Hãng Chuẩn Website Công Ty',
    description: '100% sản phẩm nguyên seal nhập trực tiếp theo danh mục chính thức tp-link.com/vn, bảo hành 24–36 tháng.'
  },
  {
    title: 'Đóng Thùng Chống Sốc & Tĩnh Điện ESD',
    description: 'Kiểm tra niêm phong seal chính hãng, bọc xốp chống sốc EPE & túi ESD, giao hỏa tốc 1–3h tại Hải Phòng.'
  },
  {
    title: 'Đầy Đủ Tem Bảo Hành, VAT & CO/CQ',
    description: 'Xuất hóa đơn VAT điện tử nhanh trong ngày, cung cấp CO/CQ cho dự án Switch Omada, Wi-Fi 7 & Smart Home.'
  },
  {
    title: 'Hỗ Trợ Cài Đặt Mesh, An Ninh & Smart Home 24/7',
    description: 'Kỹ thuật viên hỗ trợ cài sẵn Wi-Fi Mesh Deco, VLAN Switch, Camera Tapo, Khóa cửa & tự động hóa đèn/cảm biến.'
  }
];
