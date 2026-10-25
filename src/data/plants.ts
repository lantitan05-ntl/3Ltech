import { PlantProduct, Coupon } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_3l_garden_courtyard_1792926270835.jpg';

export const PLANT_PRODUCTS: PlantProduct[] = [
  {
    id: 'bonsai-tung-la-han',
    name: 'Bonsai Tùng La Hán Dáng Trực',
    vietnameseName: 'Tùng La Hán (Vạn Niên Tùng)',
    scientificName: 'Podocarpus macrophyllus',
    category: 'bonsai',
    categoryLabel: 'Bonsai Nghệ Thuật',
    price: 3850000,
    originalPrice: 4500000,
    rating: 4.9,
    reviewCount: 38,
    image: '/src/assets/images/plant_bonsai_pine_1792897860886.jpg',
    badge: 'Nghệ Nhân Uốn Dáng 6 Năm',
    shortDescription: 'Cây bonsai tùng la hán cổ kính, thân vặn tự nhiên, lá xanh quanh năm, tượng trưng cho trường thọ và khí phách kiên cường.',
    fullDescription: 'Tùng La Hán là dòng cây quý tộc được giới yêu cây cảnh đặc biệt ưa chuộng. Cây có sức sống mãnh liệt, thân gỗ đanh chắc, tán lá tầng tầng lớp lớp tựa mây xanh. Cây được tuyển chọn từ vườn ươm Nam Định và tạo tác qua hơn 6 năm bởi nghệ nhân, kèm theo chậu gốm nung men sa sành mộc mạc.',
    careLevel: 'Trung bình',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '2-3 ngày/lần khi đất ráo',
    height: '48cm - 55cm',
    potMaterial: 'Chậu gốm sa sành Bát Tràng thủ công',
    fengShuiElement: 'Thủy',
    benefits: [
      'Mang lại trường thọ, sức khỏe dồi dào',
      'Xua đuổi tà khí, thu hút vượng khí gia viên',
      'Đẳng cấp sang trọng cho phòng khách, phòng trà, sảnh đón'
    ],
    careGuide: {
      light: 'Thích ánh nắng dịu buổi sáng hoặc đặt cạnh cửa kính có rèm che mỏng.',
      water: 'Tưới đẫm khi thấy lớp đất bề mặt se khô 2cm. Không để đọng nước dưới đáy đĩa.',
      soil: 'Hỗn hợp xơ dừa, đá perlite, trấu hun và akadama thoát nước cực nhanh.',
      fertilizer: 'Bón phân hữu cơ viên nén chậm tan (NPK nhật) định kỳ 2 tháng/lần.',
      proTip: 'Dùng bình xịt phun sương lên tán lá vào buổi sáng sớm để giữ màu xanh mướt.'
    },
    inStock: true,
    potVariants: [
      { id: 'pot-standard', name: 'Chậu Gốm Sa Sành Mộc (Tiêu chuẩn)', extraPrice: 0 },
      { id: 'pot-premium', name: 'Chậu Đá Tự Nhiên Chạm Khắc', extraPrice: 350000 }
    ]
  },
  {
    id: 'monstera-deliciosa-trau-ba-nam-my',
    name: 'Trầu Bà Nam Mỹ Monstera Lá Xẻ',
    vietnameseName: 'Trầu Bà Lá Xẻ Nam Mỹ (Rùa Biển)',
    scientificName: 'Monstera deliciosa Liebm.',
    category: 'indoor',
    categoryLabel: 'Cây Trong Nhà',
    price: 950000,
    originalPrice: 1200000,
    rating: 5.0,
    reviewCount: 94,
    image: '/src/assets/images/plant_monstera_deliciosa_1792897860627.jpg',
    badge: 'Cây Xu Hướng Yêu Thích',
    shortDescription: 'Lá xẻ sâu tự nhiên bóng bẩy, thanh lọc không khí cực tốt, tạo điểm nhấn xanh nhiệt đới phóng khoáng cho không gian sống hiện đại.',
    fullDescription: 'Monstera Deliciosa mang hơi thở của rừng mưa nhiệt đới vào căn hộ của bạn. Những phiến lá to bản xẻ rãnh độc đáo không chỉ là tác phẩm điêu khắc tự nhiên mà còn có khả năng lọc bụi mịn và hấp thụ các khí độc formaldehyde từ đồ nội thất gỗ công nghiệp.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '1-2 lần/tuần',
    height: '75cm - 85cm',
    potMaterial: 'Chậu xi măng khía rãnh hiện đại',
    fengShuiElement: 'Mộc',
    benefits: [
      'Khả năng lọc không khí và bụi mịn hàng đầu theo nghiên cứu NASA',
      'Tăng độ ẩm tự nhiên cho phòng máy lạnh điều hòa',
      'Biểu trưng cho may mắn, bình an và phát triển bền vững'
    ],
    careGuide: {
      light: 'Vị trí lý tưởng: cách cửa sổ 1-2m, tránh ánh nắng gắt chiếu trực tiếp giữa trưa.',
      water: 'Kiểm tra độ ẩm đất sâu 3cm, chỉ tưới khi đất bắt đầu khô. Trung bình 4-5 ngày tưới 1 lần.',
      soil: 'Giá thể xốp tơi: vỏ thông, mùn dừa đã xử lý chát, perlite và trùn quế.',
      fertilizer: 'Dùng phân bón lá sinh học phun nhẹ 1 lần/tháng vào mùa sinh trưởng.',
      proTip: 'Lau nhẹ bề mặt lá bằng khăn ẩm mềm để giúp lá quang hợp tốt hơn và luôn bóng sáng.'
    },
    inStock: true,
    potVariants: [
      { id: 'pot-white', name: 'Chậu Xi Măng Khía Xám Khói (Gốc)', extraPrice: 0 },
      { id: 'pot-ceramic-gold', name: 'Chậu Gốm Sứ Bắc Âu Chân Kim Loại', extraPrice: 220000 }
    ]
  },
  {
    id: 'bang-singapore-cao-cap',
    name: 'Bàng Singapore Dáng Cây Thân Gỗ',
    vietnameseName: 'Bàng Singapore Lớn',
    scientificName: 'Ficus lyrata',
    category: 'indoor',
    categoryLabel: 'Cây Trong Nhà',
    price: 1350000,
    originalPrice: 1600000,
    rating: 4.8,
    reviewCount: 52,
    image: '/src/assets/images/plant_fiddle_leaf_1792897857914.jpg',
    badge: 'Chuẩn Nội Thất Kiến Trúc',
    shortDescription: 'Thân vươn thẳng đứng, lá xanh thẫm hình đàn fiddle, tạo cảm giác sang trọng và bề thế cho phòng khách, văn phòng giám đốc.',
    fullDescription: 'Cây Bàng Singapore là biểu tượng của sự ngay thẳng, chính trực và ý chí kiên định. Với những tán lá to bản hình chiếc đàn vĩ cầm xếp so le hài hòa, cây mang lại nguồn năng lượng sống dồi dào, điều hòa sinh khí cho toàn bộ căn phòng.',
    careLevel: 'Trung bình',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '1 lần/tuần',
    height: '110cm - 130cm',
    potMaterial: 'Chậu gốm đất nung men thô Wabi-Sabi',
    fengShuiElement: 'Mộc',
    benefits: [
      'Hút bớt sóng điện từ từ thiết bị máy tính, tivi',
      'Tạo điểm nhấn kiến trúc chiều cao cho góc phòng',
      'Đại diện cho tài lộc dồi dào và gia đạo thuận hòa'
    ],
    careGuide: {
      light: 'Cần nhiều ánh sáng tự nhiên gián tiếp. Đặt gần ban công hoặc cửa kính đón sáng.',
      water: 'Tưới đều xung quanh gốc cây, đợi nước thừa thoát hết ra đĩa rồi đổ bỏ.',
      soil: 'Đất phù sa trộn xơ dừa, phân bò hoai mục và trấu hun ủ vi sinh.',
      fertilizer: 'Bón NPK cân đối dạng hòa tan hoặc phân que cắm gốc 3 tháng/lần.',
      proTip: 'Xoay chậu 90 độ mỗi 2 tuần để tán cây phát triển đều đặn 4 phía.'
    },
    inStock: true,
    potVariants: [
      { id: 'pot-standard', name: 'Chậu Men Thô Trắng Ngà (Tiêu chuẩn)', extraPrice: 0 },
      { id: 'pot-fiberglass', name: 'Chậu Composite Cao Cấp Siêu Bền', extraPrice: 280000 }
    ]
  },
  {
    id: 'kim-ngan-5-than-tai-loc',
    name: 'Kim Ngân Củ Bím Thắt Bính Phát Tài',
    vietnameseName: 'Kim Ngân Phong Thủy (Cây Tiền)',
    scientificName: 'Pachira aquatica',
    category: 'fengshui',
    categoryLabel: 'Cây Phong Thủy',
    price: 680000,
    originalPrice: 850000,
    rating: 4.9,
    reviewCount: 116,
    image: '/src/assets/images/plant_money_tree_1792897860982.jpg',
    badge: 'Chiêu Tài Hút Lộc',
    shortDescription: '5 thân cây bện chặt tượng trưng cho Kim - Mộc - Thủy - Hỏa - Thổ, tán lá xanh mướt xòe 5 cánh biểu trưng ngũ phúc lâm môn.',
    fullDescription: 'Kim Ngân là một trong những loại cây phong thủy được yêu thích nhất tại Việt Nam. Thân cây bện xoắn tựa bím tóc thể hiện sự đoàn kết, giữ chặt của cải tiền tài. Tán lá xòe đều như bàn tay hứng lộc trời ban, rất thích hợp đặt bàn làm việc, quầy thu ngân hoặc khai trương tân gia.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '1 lần/tuần (chịu hạn tốt)',
    height: '40cm - 50cm',
    potMaterial: 'Chậu gốm vân xước xám mộc',
    fengShuiElement: 'Đa năng',
    benefits: [
      'Thu hút vượng khí, mở rộng đường công danh tài lộc',
      'Cực kỳ dễ sống trong môi trường văn phòng máy lạnh',
      'Món quà mừng tân gia, khai trương ý nghĩa trọn vẹn'
    ],
    careGuide: {
      light: 'Chịu được ánh sáng đèn huỳnh quang văn phòng, cách tuần mang ra nơi thoáng mát 1 ngày.',
      water: 'Chỉ tưới khi mặt đất khô ráo hoàn toàn. Tránh tưới trực tiếp vào thân củ.',
      soil: 'Đất tơi xốp, thoát nước tốt, trộn cát thô và vỏ lạc vụn.',
      fertilizer: 'Bón dưỡng rễ N3M hoặc rong biển kích rễ 1 tháng/lần.',
      proTip: 'Tuyệt đối không để nước đọng dưới đáy chậu vì rễ củ Kim Ngân dễ bị thối nếu úng.'
    },
    inStock: true
  },
  {
    id: 'luoi-ho-hoang-kim-thanh-loc',
    name: 'Lưỡi Hổ Hoàng Kim Viền Vàng',
    vietnameseName: 'Lưỡi Hổ Cọp Viền Vàng',
    scientificName: 'Sansevieria trifasciata Laurentii',
    category: 'indoor',
    categoryLabel: 'Cây Trong Nhà',
    price: 450000,
    originalPrice: 550000,
    rating: 4.9,
    reviewCount: 78,
    image: '/src/assets/images/plant_snake_plant_1792897862584.jpg',
    badge: 'Nhả Oxy Ban Đêm (CAM)',
    shortDescription: 'Dáng lá cứng cáp vươn thẳng, viền vàng sắc sảo, có cơ chế nhả khí oxy vào ban đêm, cây phòng ngủ số 1 thế giới.',
    fullDescription: 'Lưỡi Hổ Hoàng Kim sở hữu cơ chế quang hợp CAM độc đáo: ban ngày đóng khí khổng giữ nước, ban đêm mở khí khổng hấp thụ CO2 và nhả Oxy tươi. Cây có sức sống bất diệt, có thể sống khỏe ngay cả khi bạn quên tưới nước cả tháng trời.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ưa bóng râm',
    watering: '10-14 ngày/lần',
    height: '45cm - 55cm',
    potMaterial: 'Chậu gốm trụ tròn đen mờ chân đế rời',
    fengShuiElement: 'Kim',
    benefits: [
      'Nhả oxy thanh khiết và hấp thụ độc tố benzen, formaldehyde ban đêm',
      'Cực kỳ kiên cường, bất bại trước sự bận rộn của chủ nhân',
      'Hình dáng như lưỡi kiếm trừ tà, trấn an gia trạch'
    ],
    careGuide: {
      light: 'Thích nghi hoàn hảo từ góc tối trong phòng ngủ đến ban công nhiều sáng.',
      water: 'Tưới rất ít, chờ đất khô cong 100% rồi mới tưới xung quanh thành chậu.',
      soil: 'Đất cát pha tro trấu thoát nước tức thì.',
      fertilizer: 'Ít khi cần phân bón, chỉ cần vài hạt phân tan chậm 6 tháng/lần.',
      proTip: 'Nếu đặt trong phòng ngủ kín, cây giúp giấc ngủ sâu và thư thái hơn rất nhiều.'
    },
    inStock: true
  },
  {
    id: 'duoi-cong-orbifolia-bac-au',
    name: 'Đuôi Công Táo Xanh Orbifolia',
    vietnameseName: 'Đuôi Công Lá Tròn Bạc Sọc',
    scientificName: 'Calathea orbifolia',
    category: 'desktop',
    categoryLabel: 'Cây Để Bàn',
    price: 590000,
    originalPrice: 720000,
    rating: 4.7,
    reviewCount: 43,
    image: '/src/assets/images/plant_calathea_orbifolia_1792897913886.jpg',
    badge: 'Mỹ Miều Tinh Tế',
    shortDescription: 'Lá tròn xoe điểm xuyết những đường gân ánh bạc đối xứng hoàn hảo tựa tác phẩm hội họa, khép lá cầu nguyện về đêm.',
    fullDescription: 'Đuôi Công Calathea Orbifolia được mệnh danh là nàng thơ của giới cây cảnh. Mỗi chiếc lá là một bức tranh thiên nhiên tuyệt mỹ với sọc bạc kim loại óng ánh trên nền xanh ngọc. Ban đêm lá sẽ từ từ dựng thẳng lên như tư thế nguyện cầu tĩnh lặng.',
    careLevel: 'Trung bình',
    lightRequirement: 'Ưa bóng râm',
    watering: '3-4 ngày/lần giữ ẩm nhẹ',
    height: '35cm - 42cm',
    potMaterial: 'Chậu gốm men kem nung mờ',
    fengShuiElement: 'Thổ',
    benefits: [
      'Vẻ đẹp kiêu sa cuốn hút mọi ánh nhìn trên bàn làm việc, kệ sách',
      'Chỉ số tạo ẩm và làm mát không gian cao',
      'Tượng trưng cho sự viên mãn, sung túc và bình yên nội tâm'
    ],
    careGuide: {
      light: 'Không bao giờ để dưới ánh nắng gay gắt vì viền lá sẽ bị cháy. Thích ánh sáng dịu mát.',
      water: 'Thích nước lọc hoặc nước mưa, giữ ẩm đều đặn cho đất mà không sũng nước.',
      soil: 'Giá thể xơ dừa cao cấp trộn dớn mềm giữ ẩm và perlite.',
      fertilizer: 'Dùng phân hữu cơ loãng 3 tuần/lần.',
      proTip: 'Phun sương nhẹ quanh không khí xung quanh cây để giữ ẩm lá mượt mà.'
    },
    inStock: true
  },
  {
    id: 'bo-3-chau-gom-sa-sanh-wabi-sabi',
    name: 'Bộ 3 Chậu Gốm Sa Sành Men Rạn Wabi-Sabi',
    vietnameseName: 'Chậu Bonsai Thủ Công Bát Tràng',
    scientificName: 'Handcrafted Stoneware Planters',
    category: 'planters',
    categoryLabel: 'Chậu & Phụ Kiện',
    price: 490000,
    originalPrice: 650000,
    rating: 4.9,
    reviewCount: 31,
    image: '/src/assets/images/ceramic_planter_pot_1792897914515.jpg',
    badge: 'Thủ Công Bát Tràng',
    shortDescription: 'Bộ 3 chậu gốm sa sành dáng tròn thắt eo, men rạn ngọc và men đất mộc tự nhiên, có lỗ thoát nước tối ưu cho rễ cây cảnh.',
    fullDescription: 'Được vuốt tay hoàn toàn bởi thợ gốm lành nghề Bát Tràng và nung củi ở nhiệt độ 1250°C, bộ chậu sở hữu xương gốm đanh, khả năng giữ ẩm tự nhiên và tản nhiệt rễ vượt trội. Thiết kế mang tinh thần wabi-sabi tôn vinh nét đẹp thô mộc của đất mẹ.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: 'Lỗ thoát nước rộng có sẵn lưới chắn đất',
    height: 'Đường kính 14cm / 18cm / 22cm',
    potMaterial: 'Gốm sa sành nung củi cao độ',
    fengShuiElement: 'Thổ',
    benefits: [
      'Xương gốm xốp thở giúp rễ cây hô hấp không bao giờ bị bí',
      'Độ bền trường tồn trên 20 năm, màu men cổ kính càng dùng càng đẹp',
      'Kèm sẵn đĩa lót đáy và vỉ lưới inox chắn trôi đất'
    ],
    careGuide: {
      light: 'Thích hợp cả không gian trong nhà lẫn sân vườn ngoài trời.',
      water: 'Chống ẩm mốc, dễ dàng rửa sạch cặn muối khoáng bằng nước ấm.',
      soil: 'Phù hợp trồng bonsai mini, sen đá, trầu bà hoặc cây phong thủy để bàn.',
      fertilizer: 'Không thôi nhiễm hóa chất độc hại vào đất trồng.',
      proTip: 'Lót một lớp đất nung akadama hoặc đất sét nung phía đáy trước khi đổ đất.'
    },
    inStock: true
  }
];

export const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: '3LGARDEN',
    discountPercent: 15,
    description: 'Giảm 15% cho đơn hàng đầu tiên chào mừng thành viên mới 3L Garden',
    minOrder: 500000
  },
  {
    code: 'FREESHIP',
    discountAmount: 40000,
    description: 'Miễn phí vận chuyển tận nhà chuyên biệt cho cây cảnh',
    minOrder: 800000
  },
  {
    code: 'VUONXANH10',
    discountPercent: 10,
    description: 'Giảm 10% cho đơn hàng cây phong thủy & bonsai',
    minOrder: 300000
  }
];

export const STORE_PROMISES = [
  {
    title: 'Bảo Hành Sống Khỏe 30 Ngày',
    description: '1 đổi 1 tận nơi nếu cây gặp vấn đề do vận chuyển hoặc không thích nghi trong tháng đầu.'
  },
  {
    title: 'Giao Hàng Chuyên Biệt Bọc Khung Gỗ',
    description: 'Đóng gói bầu ẩm và khung cố định chống dập lá, giao hoả tốc nội thành trong 2-4 giờ.'
  },
  {
    title: 'Đất Sẵn Dinh Dưỡng Hữu Cơ',
    description: 'Mỗi chậu cây đều được thay đất vi sinh nhập khẩu, đầy đủ dinh dưỡng trong 6 tháng.'
  },
  {
    title: 'Hỗ Trợ Bác Sĩ Cây Suốt Đời',
    description: 'Gửi ảnh qua Zalo đội ngũ kỹ sư nông nghiệp sẵn sàng tư vấn cách chăm sóc 24/7.'
  }
];
