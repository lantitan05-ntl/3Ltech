import { PlantProduct, Coupon } from '../types';
import { EXTENDED_PRODUCTS } from './extendedCatalog';
import { EXTRA_OFFICIAL_PRODUCTS } from './extraOfficialProducts';

export const HERO_IMAGE = '/src/assets/images/hero_network_datacenter_1796397185857.jpg';

export const PLANT_PRODUCTS: PlantProduct[] = [
  {
    id: 'ly-archer-be800',
    name: 'Router Wi-Fi 7 LIANYUE (VN) Archer BE800 BE19000',
    vietnameseName: 'Công Ty TNHH LIANYUE (Việt Nam) · Router Wi-Fi 7 Archer BE800 Tri-Band',
    scientificName: 'SX Lô CN7 KCN An Dương · BE19000 Wi-Fi 7 · Dual 10G + SFP+ Combo',
    category: 'router_wifi',
    categoryLabel: 'Router & Wi-Fi Mesh',
    price: 14990000,
    originalPrice: 16990000,
    rating: 5.0,
    reviewCount: 68,
    image: '/src/assets/images/net_wifi7_router_1796397186199.jpg',
    badge: 'LIANYUE (VN) · SX Tại Hải Phòng',
    shortDescription: 'Router Wi-Fi 7 ba băng tần 19 Gbps sản xuất trực tiếp tại nhà máy Công ty TNHH LIANYUE (Việt Nam), trang bị 2 cổng 10Gbps (SFP+ Combo) và màn hình LED ma trận.',
    fullDescription: 'Router Wi-Fi 7 LIANYUE (VN) Archer BE800 được lắp ráp và kiểm định xuất xưởng ngay tại tổ hợp nhà máy Công ty TNHH LIANYUE (Việt Nam) — Thửa B09–B14, Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng (hệ sinh thái sản xuất TP-Link Việt Nam). Sở hữu tốc độ BE19000 ba băng tần, công nghệ MLO, EasyMesh và 2 cổng 10G đáp ứng văn phòng, biệt thự và nhà máy.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: 'Wi-Fi 7 / 10GbE',
    watering: '19 Gbps · 2x 10GbE (1 SFP+) + 4x 2.5GbE',
    height: '302 x 262.5 x 96 mm · SX Lô CN7 KCN An Dương',
    potMaterial: '8 Ăng-ten định hướng tối ưu + Vỏ tản nhiệt kim loại',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Sản xuất & kiểm định chất lượng tại nhà máy LIANYUE (Việt Nam) KCN An Dương, đầy đủ CO/CQ',
      'Cổng Combo 10G SFP+/RJ45 cắm trực tiếp dây quang ISP hoặc Switch Core doanh nghiệp',
      'Màn hình LED ma trận hiển thị lưu lượng, thời tiết và trạng thái mạng theo thời gian thực'
    ],
    careGuide: {
      light: 'Ba băng tần Wi-Fi 7: 6GHz (11520 Mbps), 5GHz (5760 Mbps) và 2.4GHz (1376 Mbps).',
      water: 'Cổng kết nối: 1x 10G RJ45/SFP+ WAN/LAN, 1x 10G WAN/LAN, 4x 2.5G LAN, 1x USB 3.0.',
      soil: 'Hỗ trợ EasyMesh, HomeShield Pro, VPN Server/Client (WireGuard/OpenVPN) bảo mật cao.',
      fertilizer: 'Bảo hành chính hãng 36 tháng tại showroom 3L Tech & trạm kỹ thuật Lô CN7 An Dương.',
      proTip: 'Kích hoạt băng tần 6GHz độ rộng kênh 320MHz kết hợp đường truyền 10G SFP+ để đạt băng thông Wi-Fi tối đa cho laptop/workstation.'
    },
    inStock: true,
    potVariants: [
      { id: 'ly-be800-std', name: '1 Bộ LIANYUE (VN) Archer BE800 Nguyên Seal', extraPrice: 0 },
      { id: 'ly-be800-cat8', name: 'Combo Kèm Module 10G SFP+ & 2 Cáp Cat8 Chống Nhiễu', extraPrice: 1250000 }
    ]
  },
  {
    id: 'ly-cam-tapo-c520ws',
    name: 'Camera Wi-Fi Không Dây LIANYUE (VN) Tapo C520WS 2K QHD',
    vietnameseName: 'Công Ty TNHH LIANYUE (Việt Nam) · Camera Không Dây Wi-Fi Ngoài Trời 360°',
    scientificName: 'Camera Không Dây LIANYUE · 2K QHD 4MP · Starlight Có Màu Ban Đêm · IP66',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 1590000,
    originalPrice: 1890000,
    rating: 4.9,
    reviewCount: 96,
    image: '/src/assets/images/cam_wifi_ptz_1796434226167.jpg',
    badge: 'LIANYUE (VN) · Không Dây Wi-Fi 360°',
    shortDescription: 'Camera an ninh không dây Wi-Fi quay quét 360° sản xuất tại Công ty TNHH LIANYUE (Việt Nam), cảm biến Starlight F1.6 có màu ban đêm, chống nước IP66 & AI nhận diện người/xe.',
    fullDescription: 'Camera không dây Tapo C520WS được sản xuất và kiểm định quang học tại nhà máy Công ty TNHH LIANYUE (Việt Nam) — Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng. Lắp đặt linh hoạt qua kết nối Wi-Fi ăng-ten kép công suất cao mà không cần kéo dây cáp tín hiệu, hỗ trợ xoay ngang 360°, dọc 130° theo dõi thông minh và còi đèn báo động chủ động.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: 'Không Dây Wi-Fi Dual-Antenna · 2K QHD 4MP',
    height: '123.8 x 123 x 90 mm · Chuẩn Ngoài Trời IP66',
    potMaterial: 'Vỏ Polycarbonate chống UV + 2 Ăng-ten Wi-Fi ngoài',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Kết nối Wi-Fi không dây tầm xa xuyên tường, không cần đi dây cáp mạng phức tạp',
      'AI thông minh phân biệt miễn phí Người, Thú cưng & Phương tiện, tự động xoay bám theo chuyển động',
      'Lưu trữ thẻ nhớ microSD tới 512GB hoặc Tapo Cloud, đàm thoại 2 chiều trực tiếp qua App'
    ],
    careGuide: {
      light: 'Độ phân giải 2K QHD (2560 x 1440), khẩu độ lớn F1.6 ghi hình Starlight có màu ban đêm rõ nét.',
      water: 'Kết nối không dây Wi-Fi 2.4GHz ăng-ten kép (có thêm 1 cổng RJ45 dự phòng nếu muốn cắm dây).',
      soil: 'Chuẩn chống bụi nước IP66 chịu mưa bão ngoài trời, còi hú & đèn spotlight răn đe xâm nhập.',
      fertilizer: 'Dùng nguồn Adapter DC 9V đi kèm, gắn thẻ nhớ chuyên dụng High-Endurance để ghi vòng lặp bền bỉ.',
      proTip: 'Kích hoạt chế độ Tuần Tra (Patrol Mode) và đặt 4 điểm góc quay cố định để camera tự quét toàn bộ sân cổng định kỳ.'
    },
    inStock: true,
    potVariants: [
      { id: 'c520-cam-only', name: '1 Camera Không Dây LIANYUE Tapo C520WS', extraPrice: 0 },
      { id: 'c520-with-sd128', name: 'Combo Camera + Thẻ Nhớ Chuyên Dụng 128GB', extraPrice: 280000 }
    ]
  },
  {
    id: 'ly-cam-vigi-c340-poe',
    name: 'Camera Có Dây PoE LIANYUE (VN) VIGI C340 4MP Full-Color',
    vietnameseName: 'Công Ty TNHH LIANYUE (Việt Nam) · Camera Thân Có Dây PoE H.265+',
    scientificName: 'Camera Có Dây PoE LIANYUE · 4MP Full-Color 24/7 · Chống Nước IP67 · H.265+',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 1850000,
    originalPrice: 2190000,
    rating: 5.0,
    reviewCount: 84,
    image: '/src/assets/images/cam_poe_bullet_1796434226463.jpg',
    badge: 'LIANYUE (VN) · Có Dây PoE IP67',
    shortDescription: 'Camera thân trụ có dây mạng RJ45 chuẩn PoE sản xuất bởi Công ty TNHH LIANYUE (Việt Nam), truyền tín hiệu & cấp nguồn qua 1 dây cáp Cat6 tới 100m, có màu 24/7 chuẩn IP67.',
    fullDescription: 'VIGI C340 (4mm) phiên bản sản xuất tại Công ty TNHH LIANYUE (Việt Nam) là dòng camera giám sát có dây PoE chuyên dụng cho nhà xưởng KCN, bãi xe, kho hàng và văn phòng đòi hỏi độ ổn định tuyệt đối 24/7. Chỉ cần 1 sợi cáp mạng nối về Switch PoE hoặc đầu ghi NVR để vừa truyền video chuẩn nén H.265+ vừa cấp nguồn an toàn.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: 'Có Dây RJ45 PoE (802.3af/at) · 4MP Full-Color',
    height: '184 x 74 x 74 mm · Chuẩn Công Nghiệp IP67',
    potMaterial: 'Thân kim loại tản nhiệt + Chụp che mưa nắng IP67',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Đường truyền có dây RJ45 PoE siêu ổn định không bị nhiễu sóng Wi-Fi hay suy hao khoảng cách 100m',
      'Công nghệ WDR thực 120dB, Smart IR & đèn trắng cho hình ảnh màu sắc rõ nét cả trong đêm tối',
      'Phân loại AI Người & Xe, cảnh báo vượt hàng rào ảo/xâm nhập vùng cấm chính xác tại nhà máy'
    ],
    careGuide: {
      light: 'Cảm biến 4MP (2560 x 1440) ống kính 4mm góc nhìn tối ưu cho cổng nhà máy và hành lang kho.',
      water: 'Cổng mạng 1x RJ45 10/100Mbps hỗ trợ PoE chuẩn IEEE 802.3af/at hoặc nguồn 12V DC.',
      soil: 'Hỗ trợ chuẩn ONVIF tương thích mọi đầu ghi NVR VIGI, Hikvision, Dahua và NAS Synology.',
      fertilizer: 'Sử dụng cáp mạng Cat5e/Cat6 lõi đồng thuần nối về Switch PoE+ LIANYUE TL-SG3428XMP để cấp nguồn tập trung.',
      proTip: 'Lắp kèm hộp kỹ thuật chống nước tại chân đế để bảo vệ đầu bấm RJ45 khỏi oxy hóa khi lắp ngoài trời nhiều năm.'
    },
    inStock: true,
    potVariants: [
      { id: 'vigi-c340-single', name: '1 Camera Có Dây PoE VIGI C340 (Kèm Hộp Kỹ Thuật)', extraPrice: 0 },
      { id: 'vigi-c340-pack4', name: 'Combo 4 Camera Có Dây PoE + 100m Cáp Mạng Cat6', extraPrice: 5400000 }
    ]
  },
  {
    id: 'net-asus-be96u',
    name: 'Router Wi-Fi 7 ASUS ROG Rapture GT-BE98 Pro',
    vietnameseName: 'ASUS ROG Rapture GT-BE98 Pro (Quad-Band BE30000)',
    scientificName: 'IEEE 802.11be · Quad-Band 30 Gbps · Dual 10G WAN/LAN',
    category: 'router_wifi',
    categoryLabel: 'Router & Wi-Fi Mesh',
    price: 18990000,
    originalPrice: 20990000,
    rating: 4.9,
    reviewCount: 74,
    image: '/src/assets/images/net_wifi7_router_1796397186199.jpg',
    badge: 'Wi-Fi 7 Đầu Bảng 30Gbps',
    shortDescription: 'Router Wi-Fi 7 bốn băng tần 6GHz kép chuẩn BE30000, trang bị 2 cổng 10Gbps và 4 cổng 2.5Gbps cho văn phòng băng thông siêu rộng.',
    fullDescription: 'ASUS ROG Rapture GT-BE98 Pro mang đến chuẩn kết nối Wi-Fi 7 (802.11be) thế hệ mới với băng thông 320MHz và điều chế 4K-QAM tăng 20% tốc độ truyền tải. Bộ vi xử lý lõi tứ 2.6GHz kết hợp công nghệ Multi-Link Operation (MLO) giảm độ trễ xuống dưới 2ms, đáp ứng đồng thời hơn 200 thiết bị truyền dữ liệu lớn.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: 'Wi-Fi 7 / 10GbE',
    watering: '30 Gbps · 2x 10GbE + 4x 2.5GbE',
    height: '350.4 x 350.4 x 220.6 mm · 2.0 kg',
    potMaterial: '8 Ăng-ten ngoài công suất cao · Tản nhiệt nhôm nguyên khối',
    fengShuiElement: 'ASUS & TP-Link',
    benefits: [
      'Công nghệ Multi-Link Operation (MLO) gộp băng tần 5GHz & 6GHz tăng tốc ổn định',
      'Tích hợp AiProtection Pro & VPN Fusion bảo mật cấp doanh nghiệp không cần phí thuê bao',
      'Hỗ trợ AiMesh mở rộng phủ sóng liền mạch toàn tòa nhà văn phòng hoặc nhà xưởng'
    ],
    careGuide: {
      light: 'Chuẩn phát sóng IEEE 802.11be (Wi-Fi 7) hỗ trợ kênh 320MHz và 4096-QAM.',
      water: 'Cổng kết nối: 1x 10G WAN/LAN, 1x 10G LAN, 4x 2.5G LAN, 1x USB 3.2 Gen 1.',
      soil: 'Bảo mật WPA3 Enterprise, hỗ trợ Multi-SSID chia VLAN riêng cho khách & nội bộ.',
      fertilizer: 'Nguồn DC 19.5V/3.33A ổn định, khuyến nghị kết hợp Switch 10GbE hoặc UPS chống sét lan truyền.',
      proTip: 'Kích hoạt tính năng MLO (Multi-Link Operation) và đặt độ rộng kênh 320MHz trên băng tần 6GHz để đạt tốc độ Wi-Fi thực tế trên 4.5 Gbps.'
    },
    inStock: true,
    potVariants: [
      { id: 'single-router', name: '1 Bộ Router GT-BE98 Pro Nguyên Seal', extraPrice: 0 },
      { id: 'combo-cat8', name: 'Combo Router + 3 Cáp Mạng Cat8 SFTP Chống Nhiễu', extraPrice: 850000 }
    ]
  },
  {
    id: 'ly-omada-sg3428xmp',
    name: 'Switch PoE+ LIANYUE (VN) JetStream TL-SG3428XMP 24P',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Switch Managed 24 PoE+ & 4x 10G SFP+',
    scientificName: 'Nhà Máy LIANYUE · 24x GbE PoE+ 384W · 4x 10G SFP+ Omada SDN',
    category: 'switch_enterprise',
    categoryLabel: 'Switch & Hạ Tầng Mạng',
    price: 11490000,
    originalPrice: 12990000,
    rating: 4.9,
    reviewCount: 54,
    image: '/src/assets/images/net_managed_switch_1796397188108.jpg',
    badge: 'LIANYUE (VN) · PoE+ 384W',
    shortDescription: 'Switch quản lý L2+ 24 cổng PoE+ tổng công suất 384W và 4 cổng Uplink quang 10G SFP+ sản xuất bởi Công ty TNHH LIANYUE (Việt Nam), hỗ trợ Omada Cloud SDN.',
    fullDescription: 'Switch JetStream TL-SG3428XMP phiên bản sản xuất tại Công ty TNHH LIANYUE (Việt Nam) - KCN An Dương, TP Hải Phòng là thiết bị chuyển mạch chủ lực cho hệ thống Access Point Wi-Fi 7, camera IP và tổng đài VoIP nhà xưởng. Trang bị 4 cổng quang 10G SFP+ không nghẽn cổ chai và nguồn PoE+ công suất lớn 384W.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: 'Quang SFP+ / PoE+',
    watering: '128 Gbps · Công suất PoE+ 384W',
    height: '440 x 330 x 44 mm · Chuẩn Rack 1U (LIANYUE VN)',
    potMaterial: 'Khung thép tản nhiệt công nghiệp · Quạt đôi điều tốc',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Cung cấp nguồn PoE+ (802.3at/af) tới 30W/cổng trên toàn bộ 24 port đồng thời',
      'Quản trị tập trung Omada SDN trên Cloud/App, chia VLAN & định tuyến tĩnh L2+ chuyên sâu',
      'Sản xuất tại Hải Phòng giúp doanh nghiệp tối ưu chi phí, sẵn linh kiện & CO/CQ ngay trong ngày'
    ],
    careGuide: {
      light: '24 cổng RJ45 10/100/1000Mbps PoE+ (tổng 384W) + 4 khe quang 10G SFP+ Uplink.',
      water: 'Băng thông chuyển mạch 128 Gbps, chống sét 4kV trên từng cổng mạng.',
      soil: 'Hỗ trợ ERPS Ring, Static Routing, ACL, QoS ưu tiên VoIP và bảo mật DHCP Snooping.',
      fertilizer: 'Lắp đặt tủ rack 19 inch 1U chuẩn công nghiệp, cấp nguồn AC 100–240V qua UPS.',
      proTip: 'Kích hoạt PoE Auto Recovery để Switch tự động khởi động lại camera hoặc bộ phát Wi-Fi nếu phát hiện thiết bị treo.'
    },
    inStock: true,
    potVariants: [
      { id: 'ly-sw-only', name: 'Switch LIANYUE TL-SG3428XMP (Tiêu Chuẩn Rack 1U)', extraPrice: 0 },
      { id: 'ly-sw-sfp', name: 'Combo Switch + 2 Module Quang 10G SFP+ Multi-Mode', extraPrice: 2100000 }
    ]
  },
  {
    id: 'ly-tapo-smart-hub',
    name: 'Bộ Trung Tâm & Camera AI LIANYUE (VN) Tapo H500 Kit',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Smart HomeBase H500 + 2 Camera AI 4K',
    scientificName: 'Điện Tử Thông Minh LIANYUE · AI Chip Local · Lưu Trữ Mở Rộng 16TB',
    category: 'electronics_power',
    categoryLabel: 'NAS & Điện Tử Công Nghiệp',
    price: 4890000,
    originalPrice: 5490000,
    rating: 4.9,
    reviewCount: 61,
    image: '/products/smart_hub_kit.svg',
    badge: 'LIANYUE (VN) · Điện Tử Thông Minh',
    shortDescription: 'Tổ hợp thiết bị điện tử thông minh và giám sát AI sản xuất tại Công ty TNHH LIANYUE (Việt Nam), tích hợp bộ trung tâm H500 HDMI + lưu trữ HDD/SSD 2.5" tới 16TB.',
    fullDescription: 'Bộ giải pháp điện tử thông minh & an ninh Tapo H500 Smart HomeBase Kit được chế tạo trên dây chuyền SMT chính xác cao của Công ty TNHH LIANYUE (Việt Nam) tại KCN An Dương. Hỗ trợ nhận diện khuôn mặt/biển số bằng chip AI cục bộ không tốn phí Cloud, xuất hình ảnh trực tiếp qua cổng HDMI lên màn hình giám sát.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: 'Wi-Fi Dual-Band + Ethernet · Lưu trữ tới 16TB',
    height: '185 x 145 x 95 mm · Bộ Trung Tâm + 2 Camera 4K',
    potMaterial: 'Vỏ ABS chống cháy UV + Chân đế hợp kim',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Còi báo động tích hợp 110dB + xuất HDMI xem trực tiếp 16 kênh camera cùng lúc',
      'Hỗ trợ giao thức Matter & Sub-1G kết nối tới 64 cảm biến cửa, khói, nhiệt độ nhà máy/văn phòng',
      'Khe lắp ổ cứng 2.5 inch nâng cấp tới 16TB lưu lịch sử ghi hình nội bộ an toàn tuyệt đối'
    ],
    careGuide: {
      light: 'Cảm biến Starlight 4K 8MP ghi hình màu ban đêm, chuẩn chống bụi nước ngoài trời IP66.',
      water: 'Cổng LAN Gigabit + Wi-Fi nội bộ riêng biệt kết nối tới 16 thiết bị Tapo đồng thời.',
      soil: 'Mã hóa AES-128 & TLS 1.2 bảo vệ toàn bộ luồng video và dữ liệu nhận diện AI.',
      fertilizer: 'Cài đặt ứng dụng Tapo, gắn ổ cứng SSD/HDD 2.5" vào khay H500 để kích hoạt ghi hình liên tục 24/7.',
      proTip: 'Gắn bộ trung tâm H500 trực tiếp vào TV/màn hình bảo vệ qua cổng HDMI để giám sát kho xưởng không cần bật máy tính.'
    },
    inStock: true
  },
  {
    id: 'net-deco-be85',
    name: 'Hệ Thống Wi-Fi 7 Mesh TP-Link Deco BE85 (Pack 2)',
    vietnameseName: 'TP-Link Deco BE85 Tri-Band BE22000 (Bộ 2 Node)',
    scientificName: 'Tri-Band BE22000 · 2x 10G RJ45/SFP+ Combo',
    category: 'router_wifi',
    categoryLabel: 'Router & Wi-Fi Mesh',
    price: 21490000,
    originalPrice: 23900000,
    rating: 4.9,
    reviewCount: 58,
    image: '/products/wifi_mesh_node.svg',
    badge: 'Phủ Sóng 890m² · Backhaul 10G',
    shortDescription: 'Bộ đôi Mesh Wi-Fi 7 tốc độ 22 Gbps tích hợp cổng quang 10G SFP+ Combo, phủ sóng xuyên tường liền mạch cho biệt thự và văn phòng nhiều tầng.',
    fullDescription: 'TP-Link Deco BE85 loại bỏ hoàn toàn điểm chết Wi-Fi trong không gian lên tới 890m² với một tên mạng SSID duy nhất. Trang bị đồng thời Backhaul có dây 10Gbps qua cáp đồng RJ45 hoặc cáp quang SFP+ và Backhaul không dây MLO đa băng tần siêu ổn định.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: 'Wi-Fi 7 / 10GbE',
    watering: '22 Gbps · 1x 10G SFP+/RJ45 + 1x 10G',
    height: '128 x 128 x 236 mm · Thiết kế trụ đứng tối giản',
    potMaterial: '8 Ăng-ten định hướng ngầm · Làm mát đối lưu êm ái',
    fengShuiElement: 'ASUS & TP-Link',
    benefits: [
      'Chuyển vùng liền mạch AI-Driven Roaming không rớt gói tin khi họp video / gọi VoIP',
      'Hỗ trợ 200+ thiết bị IoT, camera IP và laptop đồng thời không nghẽn cổ chai',
      'Quản lý trực quan qua ứng dụng Deco hoặc trình duyệt Web với tính năng HomeShield'
    ],
    careGuide: {
      light: 'Ba băng tần Wi-Fi 7: 6GHz (11520 Mbps) + 5GHz (8640 Mbps) + 2.4GHz (1376 Mbps).',
      water: 'Mỗi Node có 2 cổng 10Gbps (gồm 1 cổng Combo SFP+ quang học) và 2 cổng 2.5Gbps.',
      soil: 'Hỗ trợ chuẩn MLO + OFDMA + MU-MIMO giảm độ trễ hội nghị truyền hình.',
      fertilizer: 'Nên đi dây cáp Cat6A trở lên hoặc module quang SFP+ 10G nối giữa 2 Node để tối ưu Backhaul.',
      proTip: 'Đặt Node phụ cách Node chính tối đa 2 bức tường bê tông và ưu tiên nối dây LAN qua cổng 10G để giữ full tốc độ Internet quang.'
    },
    inStock: true,
    potVariants: [
      { id: 'pack-2', name: 'Bộ 2 Node Phủ Sóng Tới 600–890m²', extraPrice: 0 },
      { id: 'pack-3', name: 'Bộ 3 Node Phủ Sóng Toàn Tòa Nhà 1.200m²', extraPrice: 9800000 }
    ]
  },
  {
    id: 'sw-cisco-c1200',
    name: 'Switch Cisco Catalyst 1200-24FP-4X PoE+ Managed',
    vietnameseName: 'Cisco Catalyst C1200-24FP-4X (24 PoE+ 370W + 4x 10G SFP+)',
    scientificName: 'Cisco C1200-24FP-4X · Layer 2/3 Static Routing',
    category: 'switch_enterprise',
    categoryLabel: 'Switch & Hạ Tầng Mạng',
    price: 28500000,
    originalPrice: 31800000,
    rating: 5.0,
    reviewCount: 49,
    image: '/src/assets/images/net_managed_switch_1796397188108.jpg',
    badge: 'Chuẩn Doanh Nghiệp · 4x 10G SFP+',
    shortDescription: 'Thiết bị chuyển mạch Cisco Catalyst thế hệ mới với 24 cổng Gigabit PoE+ tổng công suất 370W cùng 4 cổng Uplink quang 10G SFP+.',
    fullDescription: 'Cisco Catalyst 1200-24FP-4X là xương sống mạng đáng tin cậy cho văn phòng doanh nghiệp, nhà máy KCN và khách sạn. Hỗ trợ cấp nguồn PoE+ lên tới 30W mỗi cổng cho bộ phát Wi-Fi, điện thoại IP VoIP và camera an ninh, kèm định tuyến tĩnh Layer 3 và bảo mật 802.1X nghiêm ngặt.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: 'Quang SFP+ / PoE+',
    watering: '128 Gbps · Công suất PoE+ 370W',
    height: '445 x 299 x 44 mm · Chuẩn Rack 1U (3.5 kg)',
    potMaterial: 'Khung thép công nghiệp gắn tủ Rack 19 inch',
    fengShuiElement: 'Cisco',
    benefits: [
      '4 cổng Uplink quang 10G SFP+ kết nối tốc độ cao về Core Switch hoặc Server NAS',
      'Chia VLAN, QoS ưu tiên lưu lượng thoại VoIP & hội nghị truyền hình không giật lag',
      'Bảo vệ chống Loop STP/RSTP, DHCP Snooping và Port Security đạt chuẩn doanh nghiệp'
    ],
    careGuide: {
      light: '24 cổng RJ45 10/100/1000 PoE+ (370W) + 4 cổng quang 10G SFP+ tốc độ cao.',
      water: 'Băng thông chuyển mạch 128 Gbps, tốc độ chuyển tiếp gói tin 95.23 Mpps.',
      soil: 'Quản trị qua Cisco Business Dashboard, Web UI trực quan hoặc dòng lệnh CLI SSH.',
      fertilizer: 'Lắp đặt trong tủ rack thoáng khí chuẩn 1U, cấp nguồn qua bộ lưu điện Smart UPS.',
      proTip: 'Cấu hình Auto Smartport & Voice VLAN để Switch tự nhận diện điện thoại VoIP và ưu tiên băng thông thoại cao nhất.'
    },
    inStock: true,
    potVariants: [
      { id: 'switch-only', name: 'Chỉ Switch Cisco C1200-24FP-4X (Kèm Tai Rack)', extraPrice: 0 },
      { id: 'with-sfp', name: 'Kèm 2 Module Quang Cisco 10G SFP+ SR Chính Hãng', extraPrice: 3600000 }
    ]
  },
  {
    id: 'sw-unifi-24poe',
    name: 'Switch Ubiquiti UniFi Pro Max 24 PoE 400W',
    vietnameseName: 'Ubiquiti UniFi USW-Pro-Max-24-PoE (Layer 3 · 2.5GbE PoE++)',
    scientificName: 'USW-Pro-Max-24-PoE · Etherlighting™ & PoE++ 400W',
    category: 'switch_enterprise',
    categoryLabel: 'Switch & Hạ Tầng Mạng',
    price: 22900000,
    originalPrice: 24900000,
    rating: 4.9,
    reviewCount: 63,
    image: '/src/assets/images/net_managed_switch_1796397188108.jpg',
    badge: '2.5GbE PoE++ · Đèn Port Thông Minh',
    shortDescription: 'Switch Layer 3 có màn hình cảm ứng LCM 1.3", 8 cổng 2.5GbE PoE++ công suất tới 60W/cổng và công nghệ đèn định vị cổng Etherlighting.',
    fullDescription: 'Ubiquiti UniFi Pro Max 24 PoE được sinh ra cho hạ tầng Wi-Fi 7 và máy trạm tốc độ cao với 8 cổng 2.5GbE hỗ trợ chuẩn PoE++ (802.3bt) công suất tổng 400W. Đèn Etherlighting phát sáng trực tiếp theo tốc độ link hoặc VLAN giúp kỹ thuật viên tra cứu đấu nối trong tủ rack chỉ trong tích tắc.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: 'Quang SFP+ / PoE+',
    watering: '112 Gbps · Nguồn PoE++ 400W',
    height: '442.4 x 325 x 43.7 mm · Rack 1U (5.1 kg)',
    potMaterial: 'Vỏ nhôm Anodized CNC chuẩn Studio/Server',
    fengShuiElement: 'Ubiquiti',
    benefits: [
      'Cấp nguồn chuẩn PoE++ 60W/port cho Access Point Wi-Fi 7 và màn hình hội nghị',
      '2 cổng 10G SFP+ hỗ trợ gộp băng thông LACP và nguồn dự phòng DC USP-RPS',
      'Quản lý tập trung miễn phí trọn đời qua UniFi Network Controller trên Cloud hoặc Local'
    ],
    careGuide: {
      light: '8 cổng 2.5GbE PoE++, 16 cổng 1GbE (8 PoE+ / 8 PoE++), 2 cổng quang 10G SFP+.',
      water: 'Tổng khả năng chuyển mạch 112 Gbps non-blocking, hỗ trợ định tuyến Layer 3 nội bộ.',
      soil: 'Màn hình cảm ứng 1.3 inch hiển thị công suất PoE tiêu thụ, nhiệt độ và cảnh báo lỗi.',
      fertilizer: 'Tương thích hoàn hảo khi phối hợp cùng UniFi Dream Machine Pro/SE và cáp patch Etherlighting.',
      proTip: 'Gán màu đèn Etherlighting riêng cho từng VLAN (Xanh lá: Nhân viên, Tím: VoIP, Cam: Camera/IoT) để bảo trì tủ mạng không cần dò dây.'
    },
    inStock: true
  },
  {
    id: 'tel-yealink-t58w',
    name: 'Điện Thoại Hội Nghị IP Yealink SIP-T58W Pro',
    vietnameseName: 'Yealink SIP-T58W Pro Video IP Phone + Tay Nghe Bluetooth',
    scientificName: '16 Tài Khoản SIP · Màn Hình Cảm Ứng 7" · Wi-Fi/PoE',
    category: 'telecom_voip',
    categoryLabel: 'Tổng Đài VoIP & Hội Nghị',
    price: 7890000,
    originalPrice: 8900000,
    rating: 4.9,
    reviewCount: 52,
    image: '/products/voip_desk_phone.svg',
    badge: 'Tay Nghe Bluetooth · Âm Thanh HD',
    shortDescription: 'Điện thoại bàn IP doanh nghiệp chạy Android 9.0, màn hình cảm ứng 7 inch xoay gập, tay nghe không dây Bluetooth BTH58 và hỗ trợ PoE.',
    fullDescription: 'Yealink SIP-T58W Pro nâng tầm bàn làm việc lãnh đạo và phòng giao dịch với âm thanh Optima HD khử ồn thông minh Acoustic Shield. Hỗ trợ tới 16 tài khoản SIP, tích hợp sẵn Wi-Fi băng tần kép, Bluetooth 4.2, hai cổng Gigabit PoE và khả năng mở rộng camera 5MP hội nghị video.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '16 SIP Lines · Dual-Port GbE PoE',
    height: '259.4 x 220 x 215 mm · Chân đế chỉnh góc',
    potMaterial: 'Nhựa ABS chống tĩnh điện & Màn hình IPS 7"',
    fengShuiElement: 'Yealink & Poly',
    benefits: [
      'Tay nghe không dây Bluetooth BTH58 cho phép di chuyển trong bán kính 10m khi đàm thoại',
      'Công nghệ Yealink Noise Proof lọc tạp âm văn phòng giúp giọng nói trong trẻo tuyệt đối',
      'Tương thích mọi tổng đài IP Asterisk, FreePBX, 3CX, Yeastar và nhà mạng VNPT/Viettel/FPT'
    ],
    careGuide: {
      light: 'Màn hình cảm ứng 7 inch (1024x600) đa điểm hỗ trợ ghi âm cuộc gọi trực tiếp qua USB.',
      water: 'Cấp nguồn linh hoạt qua cáp mạng PoE (802.3af) hoặc Adapter 5V/2A đi kèm.',
      soil: 'Hỗ trợ chuẩn mã hóa SRTP/TLS, bảo mật danh bạ doanh nghiệp LDAP/XML.',
      fertilizer: 'Có thể ghép nối tối đa 3 module bàn phím mở rộng EXP50 cho bàn lễ tân tổng đài.',
      proTip: 'Cắm thẳng dây LAN từ Switch PoE để vừa cấp nguồn vừa truyền dữ liệu thoại QoS mà không cần thêm ổ điện trên bàn giám đốc.'
    },
    inStock: true,
    potVariants: [
      { id: 'audio-pro', name: 'Bản SIP-T58W Pro (Kèm Tay Nghe Bluetooth)', extraPrice: 0 },
      { id: 'with-cam50', name: 'Combo Kèm Camera Hội Nghị USB CAM50 1080p', extraPrice: 2400000 }
    ]
  },
  {
    id: 'tel-poly-studio',
    name: 'Thanh Hội Nghị Truyền Hình Poly Studio X52 All-in-One',
    vietnameseName: 'Poly (HP) Studio X52 Video Conference Bar + TC10 Touch',
    scientificName: 'Camera 4K 20MP · Micro Beamforming 6m · Zoom/Teams Certified',
    category: 'telecom_voip',
    categoryLabel: 'Tổng Đài VoIP & Hội Nghị',
    price: 54900000,
    originalPrice: 59500000,
    rating: 5.0,
    reviewCount: 31,
    image: '/src/assets/images/telecom_ip_conference_1796397187414.jpg',
    badge: 'Phòng Họp 4K AI DirectorAI',
    shortDescription: 'Thiết bị hội nghị truyền hình All-in-One cho phòng họp vừa, trang bị camera 4K 20MP tự đóng khung người nói và lọc tiếng ồn AI NoiseBlockAI.',
    fullDescription: 'Poly Studio X52 mang trải nghiệm phòng họp đẳng cấp quốc tế đến doanh nghiệp mà không cần máy tính rời nhờ hệ điều hành Poly VideoOS tích hợp sẵn Zoom Rooms, Microsoft Teams và chuẩn SIP/H.323. Công nghệ DirectorAI tự động chia khung hình từng người phát biểu mượt mà.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '4K UHD 20MP · Thu âm bán kính 6m',
    height: '769.5 x 115.2 x 103 mm · Gắn tường hoặc TV',
    potMaterial: 'Khung nhôm & Vải âm thanh Acoustic Fabric',
    fengShuiElement: 'Yealink & Poly',
    benefits: [
      'Cụm 4 micro MEMS thu âm đa hướng rõ nét tới 6.1m kèm hàng rào âm thanh Acoustic Fence',
      'Cổng HDMI kép xuất 2 màn hình phòng họp & chia sẻ nội dung không dây 4K',
      'Đi kèm bảng điều khiển cảm ứng Poly TC10 10.1 inch đặt bàn họp kết nối qua 1 dây PoE'
    ],
    careGuide: {
      light: 'Cảm biến camera 20MP góc rộng 95° DFOV, zoom kỹ thuật số 5x giữ nét người phát biểu.',
      water: 'Hệ thống loa stereo công suất lớn 2x 20W RMS tái tạo giọng nói trung thực.',
      soil: 'Kết nối 1x Gigabit Ethernet PoE++, Wi-Fi 6E, Bluetooth 5.0 và 2x HDMI Out.',
      fertilizer: 'Lắp đặt ở độ cao 1.1m–1.3m ngang tầm mắt bàn họp để AI DirectorAI nhận diện khuôn mặt chuẩn xác nhất.',
      proTip: 'Thiết lập Acoustic Fence giới hạn góc thu âm 90° phía trước bàn họp để loại bỏ hoàn toàn tiếng bước chân ngoài hành lang.'
    },
    inStock: true
  },
  {
    id: 'tel-peplink-5g',
    name: 'Router Công Nghiệp Peplink MAX BR1 Pro 5G Dual-SIM',
    vietnameseName: 'Peplink MAX BR1 Pro 5G (Dual-SIM LTE/5G + Wi-Fi 6 + GPS)',
    scientificName: '5G Sub-6Ghz SA/NSA · SpeedFusion Bonding · Vỏ Kim Loại',
    category: 'radio_5g',
    categoryLabel: 'Bộ Đàm & Gateway 5G',
    price: 26800000,
    originalPrice: 29200000,
    rating: 4.9,
    reviewCount: 44,
    image: '/src/assets/images/telecom_5g_radio_1796397188637.jpg',
    badge: 'Dự Phòng Mạng 5G KCN & Xe Lưu Động',
    shortDescription: 'Gateway truyền thông 5G công nghiệp 2 khay SIM chuyển mạch dự phòng <1 giây, vỏ kim loại chịu nhiệt -40°C đến 65°C kèm GPS.',
    fullDescription: 'Peplink MAX BR1 Pro 5G là giải pháp đảm bảo kết nối Internet không gián đoạn cho nhà máy khu công nghiệp, trạm cân điện tử, xe truyền hình lưu động và chi nhánh ngân hàng. Hỗ trợ băng thông 5G lên tới 3.4Gbps cùng công nghệ SpeedFusion VPN gộp đường truyền cáp quang và 5G mượt mà.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '3.4 Gbps 5G · Dual-SIM Failover',
    height: '193 x 110 x 35 mm · Vỏ thép công nghiệp (730g)',
    potMaterial: 'Hợp kim thép tản nhiệt thụ động · 4x SMA 5G + GPS',
    fengShuiElement: 'Motorola & Đa hãng',
    benefits: [
      '2 khe Nano-SIM hỗ trợ đa nhà mạng Viettel/Vinaphone/MobiFone tự động chuyển đổi khi mất sóng',
      'Cấp nguồn dải rộng 10–30V DC đấu trực tiếp vào tủ điện công nghiệp hoặc bình ắc quy xe',
      'Quản trị hàng trăm trạm từ xa qua đám mây InControl 2 kèm định vị GPS theo thời gian thực'
    ],
    careGuide: {
      light: 'Modem 5G Sub-6Ghz & LTE Cat-20 tương thích ngược 4G, Wi-Fi 6 chuẩn AX1800 tích hợp.',
      water: 'Cổng mạng: 1x 2.5GbE WAN + 2x 1GbE LAN, 4 đầu nối SMA cho ăng-ten 5G MIMO.',
      soil: 'Chịu dải nhiệt khắc nghiệt -40°C tới +65°C, chống rung chuẩn EN 61373.',
      fertilizer: 'Nếu đặt router bên trong tủ điện kim loại, hãy dùng ăng-ten kéo dài gắn ngoài nóc tủ để bắt sóng 5G tối đa.',
      proTip: 'Kích hoạt SpeedFusion Hot Failover để hệ thống tự chuyển mạch từ cáp quang sang SIM 5G mà không làm rớt phiên làm việc ERP/POS.'
    },
    inStock: true
  },
  {
    id: 'tel-motorola-r7',
    name: 'Bộ Đàm Kỹ Thuật Số Motorola MOTOTRBO R7 UHF/VHF',
    vietnameseName: 'Motorola MOTOTRBO R7 FKP Digital Two-Way Radio (Chính Hãng)',
    scientificName: 'DMR Tier II/III · Chuẩn IP68 · Khử Ồn Công Nghiệp AI',
    category: 'radio_5g',
    categoryLabel: 'Bộ Đàm & Gateway 5G',
    price: 13490000,
    originalPrice: 14900000,
    rating: 5.0,
    reviewCount: 83,
    image: '/products/walkie_talkie_dmr.svg',
    badge: 'Chống Nước IP68 · Pin 28 Giờ',
    shortDescription: 'Bộ đàm cầm tay kỹ thuật số DMR cao cấp nhất của Motorola cho nhà xưởng KCN, cảng biển và công trường, âm thanh rõ nét giữa tiếng máy móc 100dB.',
    fullDescription: 'Motorola MOTOTRBO R7 sở hữu công nghệ khử ồn hai micro thích ứng kết hợp loa công suất lớn 102 phon giúp đàm thoại rõ ràng ngay trong xưởng cơ khí, công trường hay cảng container ồn ào. Vỏ máy đạt chuẩn chống bụi nước IP68 (ngâm nước 2m trong 2 giờ) và tiêu chuẩn quân đội MIL-STD-810.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '4W UHF / 5W VHF · Pin IMPRES 28h',
    height: '132 x 56 x 35 mm · Trọng lượng 316g',
    potMaterial: 'Polycarbonate gia cường chống va đập · IP68',
    fengShuiElement: 'Motorola & Đa hãng',
    benefits: [
      'Hoạt động song song chế độ Analog và Digital DMR tương thích hệ thống bộ đàm cũ tại nhà máy',
      'Tích hợp Wi-Fi lập trình OTA từ xa và Bluetooth 5.2 kết nối tai nghe không dây',
      'Pin thông minh IMPRES 2450mAh dùng liên tục 28 giờ, cảnh báo Man Down / Lone Worker an toàn lao động'
    ],
    careGuide: {
      light: 'Băng tần UHF (400–527 MHz) xuyên tầng tốt hoặc VHF (136–174 MHz) đi xa ngoài trời.',
      water: '1000 kênh nhớ, màn hình QVGA 2.4 inch hiển thị sắc nét ngoài nắng gắt.',
      soil: 'Công nghệ SINC+ khử tiếng ồn động cơ, máy nén khí và gió bão hiệu quả.',
      fertilizer: 'Trọn bộ tiêu chuẩn gồm: Thân máy R7, Pin IMPRES, Đế sạc nhanh đơn, Ăng-ten & Bát cài thắt lưng.',
      proTip: '3L Tech hỗ trợ cài đặt đồng bộ tần số miễn phí với hệ thống bộ đàm hiện có của quý doanh nghiệp trước khi giao hàng.'
    },
    inStock: true,
    potVariants: [
      { id: 'uhf-single', name: '1 Bộ Motorola R7 UHF (Kèm Pin & Đế Sạc)', extraPrice: 0 },
      { id: 'uhf-pair', name: 'Combo 2 Bộ Đồng Bộ Tần Số Sẵn + Tai Nghe Ống Khí', extraPrice: 12900000 }
    ]
  },
  {
    id: 'elec-synology-923',
    name: 'Máy Chủ Lưu Trữ NAS Synology DS923+ 4-Bay',
    vietnameseName: 'Synology DiskStation DS923+ (AMD Ryzen · 4GB ECC · 10GbE Ready)',
    scientificName: 'AMD Ryzen R1600 Dual-Core · 4-Bay SATA + 2x M.2 NVMe',
    category: 'electronics_power',
    categoryLabel: 'NAS & Điện Tử Công Nghiệp',
    price: 16290000,
    originalPrice: 17900000,
    rating: 4.9,
    reviewCount: 91,
    image: '/src/assets/images/elec_nas_ups_1796397188718.jpg',
    badge: 'Đám Mây Riêng Doanh Nghiệp',
    shortDescription: 'Thiết bị lưu trữ mạng 4 khay ổ cứng dùng chip AMD Ryzen và RAM ECC tự sửa lỗi, hỗ trợ nâng cấp card 10GbE tốc độ đọc ghi 625 MB/s.',
    fullDescription: 'Synology DS923+ giúp doanh nghiệp xây dựng hệ thống Cloud nội bộ an toàn tuyệt đối không tốn phí thuê bao hàng tháng. Với 4 khay ổ cứng mở rộng tối đa tới 9 khay qua DX517 cùng 2 khe SSD M.2 NVMe làm bộ nhớ đệm, thiết bị xử lý mượt mà chia sẻ file kỹ thuật, sao lưu Microsoft 365/Google Workspace và lưu camera giám sát.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '625 MB/s · 2x 1GbE + Khe 10GbE',
    height: '166 x 199 x 223 mm · 2.24 kg (4 Khay Hot-Swap)',
    potMaterial: 'Khung thép tản nhiệt quạt kép 92mm siêu êm',
    fengShuiElement: 'Synology & APC',
    benefits: [
      'RAM DDR4 ECC 4GB (nâng cấp tới 32GB) tự động phát hiện & sửa lỗi bit dữ liệu quan trọng',
      'Hệ điều hành Synology DSM tích hợp Synology Drive, Active Backup & Snapshot chống Ransomware',
      'Hỗ trợ RAID 1/5/6/10/SHR bảo vệ an toàn dữ liệu ngay cả khi hỏng 1–2 ổ cứng vật lý'
    ],
    careGuide: {
      light: 'CPU AMD Ryzen R1600 2.6–3.1GHz, 2x cổng LAN 1GbE hỗ trợ Link Aggregation & Failover.',
      water: 'Khe mở rộng PCIe chuyên dụng lắp card mạng Synology E10G22-T1-Mini 10GbE cực nhanh.',
      soil: 'Cài đặt Snapshot Replication chụp nhanh dữ liệu mỗi 5 phút phòng chống mã độc tống tiền.',
      fertilizer: 'Nên lắp ổ cứng chuyên dụng NAS (Seagate IronWolf / WD Red Plus) và nối nguồn qua UPS APC có cáp USB.',
      proTip: 'Cắm cáp USB từ bộ lưu điện APC Smart-UPS vào cổng USB trên DS923+ để NAS tự động tắt an toàn khi mất điện kéo dài.'
    },
    inStock: true,
    potVariants: [
      { id: 'nas-diskless', name: 'Chỉ Thân Máy NAS DS923+ (Chưa Kèm Ổ Cứng)', extraPrice: 0 },
      { id: 'nas-2x4tb', name: 'Combo NAS DS923+ Kèm 2x Ổ HDD NAS 4TB (8TB Raw)', extraPrice: 7400000 }
    ]
  },
  {
    id: 'elec-apc-ups1500',
    name: 'Bộ Lưu Điện APC Smart-UPS 1500VA LCD (SMT1500IC)',
    vietnameseName: 'APC Smart-UPS 1500VA / 1000W Sóng Sin Chuẩn + SmartConnect',
    scientificName: 'SMT1500IC · Pure Sine Wave · AVR Ổn Áp Tự Động',
    category: 'electronics_power',
    categoryLabel: 'NAS & Điện Tử Công Nghiệp',
    price: 14500000,
    originalPrice: 15990000,
    rating: 4.9,
    reviewCount: 47,
    image: '/products/ups-tower.svg',
    badge: 'Bảo Vệ Nguồn Điện Tủ Mạng & Server',
    shortDescription: 'Bộ lưu điện APC sóng sin chuẩn (Pure Sine Wave) công suất 1500VA/1000W có màn hình LCD thông số điện áp và giám sát từ xa SmartConnect.',
    fullDescription: 'APC Smart-UPS SMT1500IC là lá chắn điện năng thiết yếu bảo vệ hệ thống Switch PoE, Router, tổng đài VoIP và máy chủ NAS khỏi sự cố sụt áp, mất điện đột ngột và xung sét tại các khu công nghiệp. Công nghệ AVR tự động ổn định điện áp mà không cần xả ắc quy giúp tăng gấp đôi tuổi thọ pin.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '1500VA / 1000W · Sóng Sin Thuần',
    height: '219 x 171 x 439 mm · Nặng 24.1 kg',
    potMaterial: 'Vỏ thép sơn tĩnh điện chống nhiễu EMI/RFI',
    fengShuiElement: 'Synology & APC',
    benefits: [
      'Đầu ra sóng sin thuần (Pure Sine Wave) tương thích hoàn hảo với nguồn Server & thiết bị điện tử nhạy cảm',
      '8 ngõ ra chuẩn IEC 320 C13 kèm bảo vệ xung sét 459 Joules và lọc nhiễu toàn thời gian',
      'Cổng mạng SmartConnect tự động gửi cảnh báo tình trạng ắc quy & sự cố điện lưới lên Cloud'
    ],
    careGuide: {
      light: 'Công suất 1500VA / 1000W, thời gian chuyển mạch siêu nhanh 6ms không sập nguồn Switch/NAS.',
      water: 'Màn hình LCD đa ngôn ngữ hiển thị tải %, điện áp vào/ra, thời gian lưu điện còn lại theo phút.',
      soil: 'Kèm cổng USB/Serial/SmartSlot kết nối NAS Synology để ra lệnh tự động Shutdown an toàn.',
      fertilizer: 'Đặt ở nơi khô thoáng, không đặt sát tường che khe gió tản nhiệt và kiểm tra ắc quy định kỳ mỗi 12 tháng.',
      proTip: 'Không cắm máy in laser hoặc thiết bị gia nhiệt công suất cao vào cổng UPS để tránh quá tải đột ngột khi khởi động.'
    },
    inStock: true
  },
  {
    id: 'ly-eap773-ap',
    name: 'Bộ Phát Wi-Fi 7 Gắn Trần LIANYUE (VN) Omada EAP773',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Access Point Wi-Fi 7 BE11000 (10G PoE++)',
    scientificName: 'SX KCN An Dương · BE11000 Tri-Band · 1x 10G PoE++ · Siêu Mỏng 32.5mm',
    category: 'router_wifi',
    categoryLabel: 'Router & Wi-Fi Mesh',
    price: 6290000,
    originalPrice: 6990000,
    rating: 4.9,
    reviewCount: 42,
    image: '/src/assets/images/net_ceiling_ap_1796434227268.jpg',
    badge: 'LIANYUE (VN) · AP Gắn Trần 10G',
    shortDescription: 'Điểm truy cập Wi-Fi 7 gắn trần chuẩn doanh nghiệp sản xuất bởi Công ty TNHH LIANYUE (Việt Nam), đạt tốc độ 11 Gbps qua duy nhất 1 dây cáp 10G PoE++.',
    fullDescription: 'Omada EAP773 phiên bản LIANYUE (Việt Nam) mang thiết kế siêu mỏng chỉ 32.5mm tối ưu cho trần văn phòng, sảnh khách sạn và phòng sạch khu công nghiệp. Hỗ trợ băng thông 320MHz trên tần số 6GHz và công nghệ Multi-RU/Preamble Puncturing chống nhiễu sóng hiệu quả ở môi trường mật độ cao.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: 'Wi-Fi 7 / 10GbE',
    watering: '11 Gbps · 1x 10GbE PoE++ (802.3bt)',
    height: 'Ø 220 x 32.5 mm · Gắn trần / Gắn tường',
    potMaterial: 'Vỏ chống cháy UL2043 + Tấm tản nhiệt hợp kim',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Phủ sóng ổn định 140m² mỗi Node, chịu tải 380+ thiết bị truy cập đồng thời',
      'Hỗ trợ Omada Mesh, Fast Roaming 802.11k/v/r chuyển vùng không ngắt kết nối khi di chuyển',
      'Cấp nguồn linh hoạt qua Switch PoE++ 10G hoặc Adapter DC 12V (tiêu chuẩn LIANYUE VN)'
    ],
    careGuide: {
      light: 'Ba băng tần BE11000: 6GHz (5760 Mbps) + 5GHz (4320 Mbps) + 2.4GHz (574 Mbps).',
      water: '1 cổng Ethernet 10Gbps PoE++ chuẩn IEEE 802.3bt (hoặc chạy với PoE+ giảm tải RF).',
      soil: 'Hỗ trợ tới 24 SSID (8 SSID/băng tần), Captive Portal đăng nhập Wi-Fi Marketing.',
      fertilizer: 'Dùng dây mạng Cat6A trở lên kết nối với Switch PoE++ 10G hoặc Injector 90W LIANYUE.',
      proTip: 'Bật tính năng Band Steering và AI Roaming trong Omada Controller để tự động đẩy laptop/điện thoại mới lên băng tần 6GHz ít nhiễu.'
    },
    inStock: true,
    potVariants: [
      { id: 'ly-ap-single', name: '1 AP LIANYUE Omada EAP773 (Kèm Pat Gắn Trần)', extraPrice: 0 },
      { id: 'ly-ap-injector', name: 'Combo AP EAP773 + Bộ Nguồn PoE++ 10G LIANYUE', extraPrice: 950000 }
    ]
  },
  {
    id: 'ly-archer-nx510v',
    name: 'Router 5G & Thoại VoIP LIANYUE (VN) Archer NX510v',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Gateway 5G AX3000 + Cổng Điện Thoại VoIP',
    scientificName: 'Truyền Thông 5G Sub-6Ghz 3.4Gbps · Wi-Fi 6 AX3000 · Cổng RJ11 VoIP',
    category: 'radio_5g',
    categoryLabel: 'Bộ Đàm & Gateway 5G',
    price: 7450000,
    originalPrice: 8290000,
    rating: 4.8,
    reviewCount: 37,
    image: '/products/gateway_5g_cpe.svg',
    badge: 'LIANYUE (VN) · 5G + Thoại VoIP',
    shortDescription: 'Thiết bị truyền thông 5G kết hợp cổng thoại bàn VoIP RJ11 sản xuất bởi Công ty TNHH LIANYUE (Việt Nam), cắm SIM 5G phát Wi-Fi 6 tốc độ 3 Gbps.',
    fullDescription: 'Archer NX510v do Công ty TNHH LIANYUE (Việt Nam) sản xuất tích hợp modem 5G NR Sub-6GHz (tải xuống tới 3.4Gbps), Wi-Fi 6 AX3000 băng tần kép và cổng RJ11 hỗ trợ chuẩn thoại VoIP/VoLTE. Giải pháp lý tưởng cho văn phòng công trường, trạm logistics và chi nhánh cần cả Internet 5G lẫn điện thoại cố định.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '3.4 Gbps 5G + 3x 1GbE LAN/WAN + RJ11 VoIP',
    height: '99 x 99 x 192 mm · Dạng trụ để bàn sang trọng',
    potMaterial: 'Ăng-ten 5G đa hướng bên trong + 2 cổng ăng-ten ngoài TS-9',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Cắm SIM 5G chạy ngay không cần kéo cáp quang, hỗ trợ Failover chuyển dự phòng WAN tự động',
      'Cổng điện thoại RJ11 tích hợp hỗ trợ VoLTE/CSFB/VoIP giữ liên lạc tổng đài liên tục',
      'Tương thích EasyMesh cho phép ghép nối thêm bộ phát Wi-Fi LIANYUE mở rộng vùng phủ'
    ],
    careGuide: {
      light: 'Băng tần 5G N1/N3/N5/N7/N8/N20/N28/N38/N40/N41/N77/N78 tương thích 100% nhà mạng VN.',
      water: '3 cổng Gigabit LAN/WAN, 1 khe Nano-SIM, 1 cổng thoại RJ11 và 2 đầu nối ăng-ten ngoài.',
      soil: 'Hỗ trợ VPN PPTP/L2TP/OpenVPN và cấu hình DMZ/Port Forwarding cho camera từ xa.',
      fertilizer: 'Đặt gần cửa sổ kính thoáng sóng và chọn chế độ tự động chuyển mạch WAN-5G để không rớt mạng.',
      proTip: 'Với khu vực xưởng kín sóng, gắn thêm 2 ăng-ten 5G ngoài qua cổng TS-9 phía sau máy để tăng cường độ tín hiệu SINR.'
    },
    inStock: true
  },
  {
    id: 'ly-poe-power-module',
    name: 'Bộ Nguồn PoE++ 90W & Bảo Vệ Công Nghiệp LIANYUE (VN)',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Industrial PoE++ Injector 90W + Chống Sét',
    scientificName: 'Linh Kiện Điện Tử LIANYUE · 10G PoE++ 802.3bt 90W · Chống Sét 6kV',
    category: 'electronics_power',
    categoryLabel: 'NAS & Điện Tử Công Nghiệp',
    price: 2690000,
    originalPrice: 2990000,
    rating: 4.9,
    reviewCount: 46,
    image: '/src/assets/images/net_sfp_accessories_1796434228322.jpg',
    badge: 'LIANYUE (VN) · Nguồn & Linh Kiện',
    shortDescription: 'Bộ cấp nguồn và bảo vệ mạch công nghiệp PoE++ 90W băng thông 10Gbps sản xuất tại Công ty TNHH LIANYUE (Việt Nam), tích hợp mạch ổn áp & chống sét lan truyền 6kV.',
    fullDescription: 'Được nghiên cứu và chế tạo tại xưởng bo mạch & nguồn điện tử của Công ty TNHH LIANYUE (Việt Nam) (Lô CN7, KCN An Dương, TP Hải Phòng), bộ nguồn công nghiệp PoE++ Injector 90W (802.3bt) truyền đồng thời dữ liệu 10Gbps và điện năng sạch công suất cao tới 100m cáp mạng, bảo vệ an toàn tuyệt đối cho Access Point Wi-Fi 7, camera PTZ và thiết bị đầu cuối.',
    careLevel: 'Data Center / Công Nghiệp',
    lightRequirement: '5G / VoIP / Nguồn Điện',
    watering: '10 Gbps · Công suất PoE++ 90W Chuẩn 802.3bt',
    height: '158 x 70.7 x 40.6 mm · Gắn DIN-Rail / Tường',
    potMaterial: 'Vỏ hợp kim nhôm chống nhiễu EMI · Cách ly 6kV',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Cung cấp công suất thực 90W ổn định điện áp, tự động nhận diện tải chuẩn IEEE 802.3af/at/bt',
      'Mạch bảo vệ quá áp OVP, quá dòng OCP, ngắn mạch và chống sét lan truyền cổng mạng 6kV',
      'Hoạt động bền bỉ trong dải nhiệt nhà xưởng -40°C đến 60°C, không dùng quạt chống bụi công nghiệp'
    ],
    careGuide: {
      light: '1 cổng Data In 10GbE + 1 cổng PoE++ Out 10GbE hỗ trợ truyền dẫn cáp Cat6A/Cat7 tới 100m.',
      water: 'Đèn LED trạng thái báo công suất cấp nguồn PoE (30W / 60W / 90W) và cảnh báo quá tải.',
      soil: 'Lắp đặt nhanh trên thanh ray DIN-Rail 35mm trong tủ điện công nghiệp hoặc gắn tường.',
      fertilizer: 'Sử dụng dây mạng lõi đồng nguyên chất 23AWG để giảm suy hao điện áp trên đường dây dài.',
      proTip: 'Kết hợp bộ nguồn PoE++ LIANYUE với AP EAP773 hoặc Switch không PoE để nâng cấp nhanh điểm phát Wi-Fi 7 10G mà không phải thay toàn bộ Switch cũ.'
    },
    inStock: true
  },
  {
    id: 'ly-cam-tapo-c425-kit',
    name: 'Camera Không Dây Pin & Solar LIANYUE (VN) Tapo C425 KIT',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Camera Không Dây 100% Dùng Pin + Tấm Solar',
    scientificName: 'Không Dây Hoàn Toàn · Pin 10.000mAh + Solar A201 · 2K QHD · IP66',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 2490000,
    originalPrice: 2890000,
    rating: 4.9,
    reviewCount: 53,
    image: '/src/assets/images/cam_solar_wireless_1796434227125.jpg',
    badge: 'LIANYUE (VN) · Không Dây Pin Solar',
    shortDescription: 'Camera không dây hoàn toàn (không dây điện, không dây mạng) sản xuất tại Công ty TNHH LIANYUE (Việt Nam), tích hợp pin 10.000mAh và tấm sạc năng lượng mặt trời.',
    fullDescription: 'Tapo C425 KIT do Công ty TNHH LIANYUE (Việt Nam) sản xuất giải phóng hoàn toàn giới hạn kéo dây điện và dây LAN ở sân vườn, cổng rào, kho bãi ngoài trời hoặc công trường xây dựng. Chỉ cần 45 phút nắng mỗi ngày qua tấm pin mặt trời đi kèm để camera vận hành liên tục quanh năm ở độ phân giải 2K QHD.',
    careLevel: 'Văn Phòng & Gia Đình',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: '100% Không Dây · Wi-Fi + Pin 10.000mAh + Solar',
    height: '116 x 64.8 x 64.8 mm · Đế Nam Châm Siêu Chắc',
    potMaterial: 'Chống nước IP66 + Tấm pin mặt trời Silicon đơn tinh thể',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Lắp đặt 5 phút ở mọi vị trí nhờ đế nam châm tháo lắp nhanh và không cần kéo bất kỳ sợi dây nào',
      'Pin dung lượng khủng 10.000mAh dùng tới 300 ngày/lần sạc, tự nạp liên tục qua tấm Solar',
      'Góc siêu rộng 150° DFOV, có màu ban đêm với 4 đèn spotlight và thẻ nhớ tới 512GB'
    ],
    careGuide: {
      light: 'Độ phân giải 2K QHD 4MP góc rộng 150° bao quát sân bãi rộng không góc khuất.',
      water: 'Kết nối Wi-Fi 2.4GHz ổn định, lưu trực tiếp thẻ microSD hoặc đồng bộ qua Hub Tapo H500.',
      soil: 'Chuẩn chống nước IP66 cả thân camera lẫn tấm pin năng lượng mặt trời ngoài trời.',
      fertilizer: 'Đặt tấm Solar hướng đón nắng trực tiếp (Nam hoặc Đông Nam) và lau bề mặt kính mỗi 3 tháng.',
      proTip: 'Kết nối Tapo C425 KIT vào bộ trung tâm Tapo H500 để lưu lịch sử video về ổ cứng trong nhà an toàn ngay cả khi mất camera ngoài trời.'
    },
    inStock: true
  },
  {
    id: 'ly-cam-vigi-c440-nvr',
    name: 'Hệ Thống Camera Dome Có Dây PoE & NVR LIANYUE (VN) VIGI Kit',
    vietnameseName: 'Công Ty TNHH LIANYUE (VN) · Camera Dome Có Dây PoE VIGI C440 + NVR1008H-8MP',
    scientificName: 'Trọn Bộ Có Dây PoE Chuyên Nghiệp · 4MP Dome IP67 + Đầu Ghi 8 Kênh PoE 4K',
    category: 'camera_security',
    categoryLabel: 'Camera An Ninh (Wi-Fi & PoE)',
    price: 4690000,
    originalPrice: 5390000,
    rating: 5.0,
    reviewCount: 41,
    image: '/src/assets/images/cam_nvr_dome_1796434227385.jpg',
    badge: 'LIANYUE (VN) · Trọn Bộ Có Dây + NVR',
    shortDescription: 'Giải pháp camera dome có dây PoE+ kèm đầu ghi hình mạng 8 kênh PoE NVR1008H-8MP xuất 4K HDMI sản xuất bởi Công ty TNHH LIANYUE (Việt Nam), cắm dây là chạy tự động.',
    fullDescription: 'Bộ đôi Camera bán cầu có dây PoE VIGI C440 và Đầu ghi mạng 8 kênh PoE NVR1008H-8MP của Công ty TNHH LIANYUE (Việt Nam) mang lại hệ thống giám sát có dây khép kín chuẩn doanh nghiệp. Chỉ cần cắm dây mạng từ camera vào 8 cổng PoE sẵn trên đầu ghi để truyền hình ảnh 4MP sắc nét, ghi hình 24/7 lên ổ cứng tới 10TB.',
    careLevel: 'Doanh Nghiệp (SMB)',
    lightRequirement: 'Camera Wi-Fi / PoE',
    watering: 'Có Dây PoE+ 8 Kênh · Xuất Hình 4K HDMI · Hỗ Trợ 10TB',
    height: 'Camera Ø123 x 84 mm + Đầu Ghi NVR 294 x 180 x 44 mm',
    potMaterial: 'Camera bán cầu chống va đập IK08/IP67 + Đầu ghi vỏ thép',
    fengShuiElement: 'LIANYUE (Việt Nam)',
    benefits: [
      'Cấp nguồn & tín hiệu đồng thời qua dây mạng trực tiếp từ đầu ghi NVR Plug & Play không cần Switch rời',
      'Tích hợp micro thu âm rõ nét trên camera Dome, chuẩn nén H.265+ tiết kiệm 57% dung lượng ổ cứng',
      'Xem lại đồng thời 8 kênh qua cổng HDMI 4K, phần mềm VIGI VMS & App miễn phí trọn đời'
    ],
    careGuide: {
      light: 'Đầu ghi NVR1008H-8MP hỗ trợ giải mã tối đa 8 kênh 4MP, ngõ ra HDMI 4K và VGA song song.',
      water: '8 cổng LAN PoE+ 802.3at/af tổng công suất 113W cấp nguồn cho cả 8 camera có dây ở khoảng cách tới 250m (Extend Mode).',
      soil: 'Hỗ trợ 1 khay ổ cứng SATA 3.5 inch chuyên dụng camera tối đa 10TB (tùy chọn lắp sẵn khi đặt hàng).',
      fertilizer: 'Nên kết hợp ổ cứng SkyHawk/WD Purple chuyên ghi hình 24/7 và cấp nguồn đầu ghi qua bộ lưu điện UPS.',
      proTip: 'Bật chế độ Extend Mode trên cổng PoE đầu ghi khi cần kéo dây mạng cho camera cổng bảo vệ ở khoảng cách xa tới 250m.'
    },
    inStock: true,
    potVariants: [
      { id: 'vigi-2cam-nvr', name: 'Combo 2 Camera Có Dây C440 + Đầu Ghi 8 Kênh PoE NVR1008H', extraPrice: 0 },
      { id: 'vigi-4cam-2tb', name: 'Trọn Bộ 4 Camera Có Dây C440 + NVR 8 Kênh + Ổ Cứng 2TB', extraPrice: 3900000 }
    ]
  },
  ...EXTENDED_PRODUCTS,
  ...EXTRA_OFFICIAL_PRODUCTS
];

export const TECH_PRODUCTS = PLANT_PRODUCTS;
export const CAMERA_PRODUCTS = PLANT_PRODUCTS;

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: '3LTECH10',
    discountPercent: 10,
    description: 'Giảm 10% cho đơn hàng đầu tiên chào mừng thành viên mới 3L Tech',
    minOrder: 2000000
  },
  {
    code: 'FREESHIP',
    discountAmount: 60000,
    description: 'Miễn phí vận chuyển chống sốc tĩnh điện & bảo hiểm hàng hóa toàn quốc',
    minOrder: 2000000
  },
  {
    code: 'SWITCHVIP10',
    discountPercent: 10,
    description: 'Giảm 10% cho Switch PoE+, Router Wi-Fi 7 & Thiết bị hội nghị VoIP',
    minOrder: 2000000
  },
  {
    code: 'LEHOICN20',
    discountPercent: 15,
    description: 'Phiếu giảm giá ngày lễ: Giảm 15% Hạ tầng Mạng, Truyền thông & Điện tử',
    minOrder: 5000000
  },
  {
    code: 'NGAYLE500K',
    discountAmount: 500000,
    description: 'Phiếu quà tặng ngày lễ: Trừ thẳng 500.000₫ cho mọi đơn thiết bị từ 10 triệu',
    minOrder: 10000000
  }
];

export const STORE_PROMISES = [
  {
    title: 'Bảo Hành Chính Hãng 24–36 Tháng',
    description: '1 đổi 1 trong 15 ngày đầu nếu lỗi phần cứng nhà sản xuất, hỗ trợ đổi thiết bị dự phòng cho doanh nghiệp.'
  },
  {
    title: 'Đóng Thùng Chống Sốc & Tĩnh Điện ESD',
    description: 'Niêm phong seal chính hãng, bọc túi chống tĩnh điện ESD + xốp EPE, giao hỏa tốc 1-3h tại Hải Phòng.'
  },
  {
    title: 'Kiểm Định Thông Số & CO/CQ Đầy Đủ',
    description: 'Cam kết hàng mới 100% nguyên seal, test băng thông/PoE 25 bước và hỗ trợ xuất hóa đơn VAT, CO/CQ.'
  },
  {
    title: 'Hỗ Trợ Kỹ Thuật Cấu Hình 24/7',
    description: 'Kỹ sư mạng hỗ trợ cấu hình sẵn VLAN, Wi-Fi Mesh, tổng đài SIP VoIP, RAID NAS và đồng bộ tần số bộ đàm.'
  }
];
