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
  },
  {
    id: 'kim-tien-de-ban-van-phong',
    name: 'Kim Tiền Mini Để Bàn Phát Tài',
    vietnameseName: 'Cây Kim Tiền (Kim Phát Tài Văn Phòng)',
    scientificName: 'Zamioculcas zamiifolia',
    category: 'desktop',
    categoryLabel: 'Cây Để Bàn',
    price: 390000,
    originalPrice: 480000,
    rating: 5.0,
    reviewCount: 86,
    image: '/src/assets/images/plant_office_zz_1794107120209.jpg',
    badge: 'Chịu Máy Lạnh Số 1',
    shortDescription: 'Thân cành vươn thẳng mập mạp, phiến lá xanh mỡ màng sáng bóng, chịu điều hòa cực tốt và giúp giải tỏa căng thẳng mắt cho dân văn phòng.',
    fullDescription: 'Kim Tiền (ZZ Plant) là loại cây văn phòng hoàn hảo nhất nhờ khả năng chịu đựng phòng máy lạnh khép kín và ánh sáng đèn LED. Cây tích trữ nước trong củ rễ nên dù bạn bận rộn cả tuần không tưới, cây vẫn luôn mướt xanh. Trong phong thủy công sở, Kim Tiền tượng trưng cho đường thăng tiến rộng mở, thu hút vận may và tài lộc.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '7-10 ngày/lần khi đất khô ráo',
    height: '28cm - 36cm',
    potMaterial: 'Chậu gốm sa sành xám mộc nung củi Bát Tràng',
    fengShuiElement: 'Mộc',
    benefits: [
      'Thích nghi hoàn hảo môi trường máy lạnh điều hòa 18-24°C',
      'Hấp thụ bớt sóng bức xạ điện tử từ laptop và màn hình máy tính',
      'Chiêu tài vượng lộc, hỗ trợ sự nghiệp hanh thông vững chắc',
      'Lá xanh bóng loáng làm dịu mắt sau nhiều giờ nhìn màn hình'
    ],
    careGuide: {
      light: 'Sống tốt dưới ánh đèn huỳnh quang hoặc đèn LED bàn làm việc. Tránh nắng gắt chiếu thẳng.',
      water: 'Tưới vừa phải 7-10 ngày một lần. Thà để cây hơi khô ráo còn hơn tưới quá nhiều.',
      soil: 'Giá thể xơ dừa vi sinh, tro trấu và đá perlite thoát nước tuyệt đối.',
      fertilizer: 'Bón vài viên phân tan chậm gốc 3 tháng/lần.',
      proTip: 'Lau nhẹ bụi trên phiến lá bằng khăn giấy ẩm để lá luôn xanh mọng phản chiếu ánh sáng văn phòng.'
    },
    inStock: true,
    potVariants: [
      { id: 'pot-standard', name: 'Chậu Gốm Xám Mộc Bát Tràng (Tiêu chuẩn)', extraPrice: 0 },
      { id: 'pot-ceramic-gold', name: 'Chậu Gốm Sa Sành Men Rạn Kèm Đĩa Lót', extraPrice: 60000 }
    ]
  },
  {
    id: 'lan-y-loc-khong-khi-van-phong',
    name: 'Lan Ý Lọc Bức Xạ & Khí Độc Mực In',
    vietnameseName: 'Cây Lan Ý (Bạch Môn / Huệ Hòa Bình)',
    scientificName: 'Spathiphyllum wallisii',
    category: 'desktop',
    categoryLabel: 'Cây Để Bàn',
    price: 420000,
    originalPrice: 520000,
    rating: 4.9,
    reviewCount: 67,
    image: '/src/assets/images/plant_office_peacelily_1794107134540.jpg',
    badge: 'Lọc Bụi Mực & NASA Khuyên Dùng',
    shortDescription: 'Hoa cánh buồm trắng tinh khiết, lọc sạch khí độc phát tán từ máy in, máy photocopy và sóng máy tính, tăng độ ẩm chống khô da.',
    fullDescription: 'Được cơ quan NASA xếp vào nhóm đầu các loài cây thanh lọc không khí trong nhà, Lan Ý có khả năng hấp thụ độc tố benzen, formaldehyde, trichloroethylene và các hợp chất hữu cơ bay hơi từ mực in văn phòng. Hoa trắng thanh nhã nở bền 1-2 tháng, mang lại cảm giác an yên, hòa thuận giữa các đồng nghiệp.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ưa bóng râm',
    watering: '3-4 ngày/lần',
    height: '32cm - 40cm',
    potMaterial: 'Chậu gốm men rạn trắng ngà có đĩa hứng nước',
    fengShuiElement: 'Kim',
    benefits: [
      'Phân giải các hợp chất xylene, toluene độc hại phát ra từ máy in và máy photocopy',
      'Tăng độ ẩm tự nhiên 5% trong phòng điều hòa giúp da và mắt không bị khô',
      'Hấp thụ sóng bức xạ Wi-Fi và thiết bị văn phòng',
      'Biểu tượng của hòa bình, tinh thần sáng suốt và giải quyết công việc trôi chảy'
    ],
    careGuide: {
      light: 'Thích bóng râm mát, đặt trên bàn làm việc hoặc góc phòng có ánh sáng khuếch tán.',
      water: 'Tưới khi thấy đất mặt se ráo. Khi cây thiếu nước lá sẽ hơi rủ nhẹ, tưới nước vào lá sẽ tươi tỉnh lại ngay sau 30 phút.',
      soil: 'Đất tơi xốp giàu mùn và chất hữu cơ thoát nước tốt.',
      fertilizer: 'Tưới nước pha loãng B1 hoặc phân vi lượng 1 tháng/lần để kích hoa trắng nở to.',
      proTip: 'Cắt bỏ cuống hoa khi hoa tàn ngả xanh để cây tiếp tục dồn sức nuôi đợt hoa mới.'
    },
    inStock: true,
    potVariants: [
      { id: 'pot-standard', name: 'Chậu Gốm Men Rạn Trắng Kèm Đĩa Lót', extraPrice: 0 },
      { id: 'pot-ceramic-saucer', name: 'Chậu Men Cổ Sa Sành Nung Mộc', extraPrice: 70000 }
    ]
  },
  {
    id: 'trau-ba-de-vuong-do-van-phong',
    name: 'Trầu Bà Đế Vương Đỏ Uy Quyền',
    vietnameseName: 'Đế Vương Đỏ (Trầu Bà Cung Đình)',
    scientificName: "Philodendron 'Imperial Red'",
    category: 'desktop',
    categoryLabel: 'Cây Để Bàn',
    price: 480000,
    originalPrice: 590000,
    rating: 4.9,
    reviewCount: 53,
    image: '/src/assets/images/plant_office_imperial_red_1794107148898.jpg',
    badge: 'Khẳng Định Vị Thế Quản Lý',
    shortDescription: 'Lá non màu đỏ tía óng ả chuyển dần sang xanh thẫm quyền lực, hấp thụ từ tính màn hình, biểu tượng cho thăng tiến lãnh đạo.',
    fullDescription: 'Trầu Bà Đế Vương Đỏ mang phong thái uy nghiêm, đĩnh đạc của bậc thủ lĩnh. Những chiếc lá dày dặn hình tim màu đỏ thẫm óng ánh tựa nhung lụa tạo điểm nhấn sang trọng cho bàn làm việc trưởng phòng, giám đốc hoặc quản lý dự án. Cây có sức sống dẻo dai, chống chịu khói bụi và môi trường khép kín tuyệt vời.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '1 lần/tuần',
    height: '30cm - 38cm',
    potMaterial: 'Chậu đất nung men mộc Terracotta tối giản',
    fengShuiElement: 'Hỏa',
    benefits: [
      'Gia tăng uy quyền, sự quyết đoán và năng lượng lãnh đạo',
      'Hấp thụ bức xạ sóng điện từ và khí độc thải ra từ thảm trải sàn',
      'Lá to bản dày dặn giữ ẩm và làm mát bầu không khí',
      'Rất hợp người mệnh Hỏa và mệnh Thổ mong muốn bứt phá sự nghiệp'
    ],
    careGuide: {
      light: 'Thích ánh sáng đèn văn phòng hoặc ánh sáng tán xạ qua kính cửa sổ.',
      water: 'Tưới 1 lần mỗi tuần khi đất khô. Tránh tưới đẫm nước ngập củ rễ.',
      soil: 'Giá thể xơ dừa, perlite, vỏ thông vụn giúp rễ thở thoáng.',
      fertilizer: 'Bón phân hữu cơ viên nén chậm tan định kỳ 2 tháng/lần.',
      proTip: 'Lau nhẹ mặt lá bằng khăn mềm thấm nước để lá luôn bóng bẩy phản chiếu ánh đèn.'
    },
    inStock: true
  },
  {
    id: 'sen-da-thach-bich-hut-buc-xa',
    name: 'Chậu Thạch Bích & Sen Đá Chống Bức Xạ',
    vietnameseName: 'Cây Thạch Bích Mini (Ngọc Bích Hút Bức Xạ)',
    scientificName: 'Crassula ovata & Echeveria Desk Planter',
    category: 'desktop',
    categoryLabel: 'Cây Để Bàn',
    price: 290000,
    originalPrice: 360000,
    rating: 5.0,
    reviewCount: 128,
    image: '/src/assets/images/plant_office_jade_succulent_1794107162908.jpg',
    badge: 'Chuyên Chống Bức Xạ Máy Tính',
    shortDescription: 'Kích thước siêu nhỏ gọn đặt sát bàn phím máy tính, lá mọng nước dày dặn hấp thụ tia bức xạ có hại, 2 tuần mới cần tưới 1 lần.',
    fullDescription: 'Tiểu cảnh Thạch Bích (Ngọc Bích) kết hợp Sen Đá được thiết kế chuyên biệt cho bàn làm việc dân IT, kế toán, văn phòng thường xuyên ngồi trước màn hình máy tính 8-10 tiếng mỗi ngày. Các phiến lá mọng nước xanh ngọc có cơ chế quang hợp hấp thụ tia tử ngoại và bức xạ điện tử, giảm mỏi mắt tức thì.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '10-14 ngày/lần (cực kỳ ít nước)',
    height: '18cm - 24cm (Siêu gọn gàng)',
    potMaterial: 'Chậu gốm hoa lam vẽ tay Bát Tràng cao cấp',
    fengShuiElement: 'Mộc',
    benefits: [
      'Lá dày mọng nước chuyên hấp thụ tia bức xạ điện tử từ màn hình vi tính và điện thoại',
      'Kích thước cực kỳ nhỏ gọn, không chiếm diện tích bàn làm việc',
      'Độ bền cao, dù bận rộn quên tưới 2 tuần cây vẫn xanh tươi',
      'Tượng trưng cho sự tích lũy của cải, thăng tiến thuận lợi và gắn kết đồng đội'
    ],
    careGuide: {
      light: 'Thích ánh sáng sáng sủa, để cạnh màn hình máy tính gần nguồn sáng phòng.',
      water: 'Chỉ tưới rất ít quanh gốc khi đất khô cong (khoảng 10-14 ngày/lần). Không tưới đọng lên ngọn sen đá.',
      soil: 'Hỗn hợp xỉ than, đá perlite, trấu hun tơi xốp thoát nước chớp nhoáng.',
      fertilizer: 'Hầu như không cần phân bón, 6 tháng rắc vài hạt phân tan chậm.',
      proTip: 'Nếu cuối tuần nghỉ làm, có thể mang chậu ra gần cửa sổ hứng chút nắng sớm thứ Hai cây sẽ càng căng mọng.'
    },
    inStock: true
  },
  {
    id: 'co-lan-chi-day-nhen-van-phong',
    name: 'Cỏ Lan Chi Dây Nhện Hút Khí Độc',
    vietnameseName: 'Cỏ Lan Chi (Cây Dây Nhện / Mẫu Tử)',
    scientificName: 'Chlorophytum comosum',
    category: 'desktop',
    categoryLabel: 'Cây Để Bàn',
    price: 260000,
    originalPrice: 320000,
    rating: 4.8,
    reviewCount: 49,
    image: '/src/assets/images/plant_office_spider_plant_1794107178461.jpg',
    badge: 'Máy Lọc Khí Tự Nhiên',
    shortDescription: 'Tán lá thuôn dài sọc trắng xanh mềm mại rủ nhẹ, quang hợp hấp thụ 95% lượng khí CO và Formaldehyde trong văn phòng kín.',
    fullDescription: 'Cỏ Lan Chi (Spider Plant) được ví như chiếc máy lọc không khí sinh học mini của bàn làm việc. Với những dải lá thanh mảnh điểm sọc kem trang nhã rủ mềm xung quanh thành chậu, cây tạo cảm giác thư giãn nhẹ nhàng, giải tỏa áp lực deadline. Cây còn mọc các nhánh cây con vươn ra ngoài tượng trưng cho sự sinh sôi nảy nở.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '4-5 ngày/lần',
    height: '25cm - 32cm',
    potMaterial: 'Chậu gốm sa sành dáng tròn mộc Bát Tràng',
    fengShuiElement: 'Kim',
    benefits: [
      'Loại bỏ đến 95% khí CO và khí độc tích tụ trong phòng kín điều hòa',
      'An toàn tuyệt đối, điều hòa tâm trạng và giảm stress căng thẳng',
      'Dễ trồng, nhanh ra nhánh con mang ý nghĩa may mắn tài lộc con đàn cháu đống',
      'Chi phí hợp lý, độ bền cao phù hợp cho mọi góc làm việc'
    ],
    careGuide: {
      light: 'Ánh sáng tán xạ nhẹ nhàng hoặc ánh đèn huỳnh quang văn phòng.',
      water: 'Tưới giữ ẩm đều 4-5 ngày/lần. Tránh để chậu bị khô hạn lâu ngày.',
      soil: 'Đất tơi xốp trộn mùn dừa và trùn quế dinh dưỡng nhẹ.',
      fertilizer: 'Bón phân loãng 1 tháng/lần vào mùa sinh trưởng.',
      proTip: 'Cắt các cây con mọc ở đầu cành cắm vào ly nước là bạn đã nhân giống được thêm một chậu cây mới cho đồng nghiệp.'
    },
    inStock: true
  },
  {
    id: 'bonsai-mai-chieu-thuy-nghe-thuat',
    name: 'Bonsai Mai Chiếu Thủy Hoa Trắng Thơm Ngát',
    vietnameseName: 'Mai Chiếu Thủy Cổ Dáng Huyền',
    scientificName: 'Wrightia religiosa',
    category: 'bonsai',
    categoryLabel: 'Bonsai Nghệ Thuật',
    price: 2850000,
    originalPrice: 3400000,
    rating: 5.0,
    reviewCount: 42,
    image: '/src/assets/images/plant_water_jasmine_1794140395178.jpg',
    badge: 'Hoa Nở Quanh Năm & Thơm Thanh Khiết',
    shortDescription: 'Thân xù xì cổ kính uốn lượn mềm mại, hoa nhỏ màu trắng buông rủ thơm ngát dịu dàng, biểu tượng trường thọ và cát tường phong thủy.',
    fullDescription: 'Mai Chiếu Thủy (Water Jasmine) được coi là linh hồn của nghệ thuật Bonsai Nam Bộ. Cây sở hữu những chùm hoa trắng li ti luôn hướng mặt xuống đất như biểu thị sự khiêm nhường, tỏa hương thơm ngát dễ chịu giúp xoa dịu tinh thần sau giờ làm việc. Thân cây gân guốc được chăm sóc uốn nắn qua 5 năm, kết hợp chậu gốm đất nung men mộc truyền thống.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ưa nắng trực tiếp',
    watering: '1-2 ngày/lần ưa ẩm',
    height: '38cm - 45cm',
    potMaterial: 'Chậu gốm đất nung tròn men mộc cổ có đôn gỗ',
    fengShuiElement: 'Thủy',
    benefits: [
      'Hương hoa tự nhiên thơm ngát dịu êm, giúp tĩnh tâm an thần',
      'Ra hoa liên tục nhiều đợt quanh năm khi đủ ánh nắng',
      'Biểu trưng cho sự trường thọ, bền vững và phong thủy trấn trạch bình an'
    ],
    careGuide: {
      light: 'Thích tắm nắng sớm 3-4 tiếng mỗi ngày ngoài ban công hoặc sân thượng.',
      water: 'Ưa ẩm, tưới đều đặn mỗi sáng sớm. Mùa hè có thể tưới thêm một lần chiều mát.',
      soil: 'Đất phù sa trộn xỉ than tổ ong, trấu hun và akadama hạt trung.',
      fertilizer: 'Bón phân hữu cơ Dynamic hoặc bánh dầu ủ men 1 tháng/lần để kích đợt hoa sai trĩu.',
      proTip: 'Sau mỗi đợt hoa tàn, bấm tỉa nhẹ ngọn cành để kích thích chồi mới và hoa đợt kế tiếp.'
    },
    inStock: true,
    potVariants: [
      { id: 'pot-standard', name: 'Chậu Gốm Đất Nung Tròn Men Mộc (Tiêu chuẩn)', extraPrice: 0 },
      { id: 'pot-premium-stand', name: 'Chậu Kèm Đôn Gỗ Hương Chạm Khắc', extraPrice: 250000 }
    ]
  },
  {
    id: 'cay-hanh-phuc-3-tang-phong-thuy',
    name: 'Cây Hạnh Phúc Đại Cát Bình An',
    vietnameseName: 'Cây Hạnh Phúc (Radermachera Sinica)',
    scientificName: 'Radermachera sinica',
    category: 'indoor',
    categoryLabel: 'Cây Trong Nhà',
    price: 1150000,
    originalPrice: 1450000,
    rating: 4.9,
    reviewCount: 64,
    image: '/src/assets/images/plant_fortune_tree_1794140394758.jpg',
    badge: 'Gia Đạo Êm Ấm & Bình An',
    shortDescription: 'Tán lá răng cưa kép xanh mướt óng ả xếp tầng um tùm, mang lại cảm giác bình yên, ấm cúng và gắn kết tình cảm các thành viên trong gia đình.',
    fullDescription: 'Cây Hạnh Phúc mang vẻ đẹp thanh lịch với những phiến lá răng cưa xanh bóng mướt mọng nước tràn đầy năng lượng. Trong phong thủy nội thất, cây tượng trưng cho tình yêu thương, sự sum vầy, niềm vui và sự gắn bó khăng khít. Cây rất thích hợp đặt tại góc sofa phòng khách, hành lang hoặc ban công có rèm che.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '2 lần/tuần',
    height: '95cm - 115cm',
    potMaterial: 'Chậu gốm sọc khía trắng ngà Bắc Âu có đĩa lót',
    fengShuiElement: 'Mộc',
    benefits: [
      'Tạo sinh khí tươi mới dồi dào, xua tan căng thẳng mệt mỏi',
      'Biểu tượng số một cho gia đạo thuận hòa, con cháu ấm no',
      'Hút bụi mịn, tăng cường độ ẩm tự nhiên trong phòng khách'
    ],
    careGuide: {
      light: 'Thích ánh sáng gián tiếp chan hòa gần cửa sổ hoặc giếng trời.',
      water: 'Tưới ẩm khi lớp đất bề mặt se khô khoảng 2-3cm, trung bình 3-4 ngày/lần.',
      soil: 'Hỗn hợp đất thịt màu mỡ trộn xơ dừa băm và trấu hun vi sinh.',
      fertilizer: 'Bón phân hữu cơ vi sinh 2 tháng/lần quanh gốc.',
      proTip: 'Lau nhẹ mặt lá bằng khăn ẩm mềm để cây luôn quang hợp tốt và giữ màu xanh bóng mỡ.'
    },
    inStock: true,
    potVariants: [
      { id: 'pot-standard', name: 'Chậu Gốm Khía Trắng Bắc Âu (Tiêu chuẩn)', extraPrice: 0 },
      { id: 'pot-ceramic-saucer', name: 'Chậu Composite Cao Cấp Có Bánh Xe Di Chuyển', extraPrice: 220000 }
    ]
  },
  {
    id: 'da-bup-do-cam-thach-ruby',
    name: 'Đa Búp Đỏ Cẩm Thạch Ruby Quý Phái',
    vietnameseName: 'Đa Búp Đỏ Cẩm Thạch (Ficus Elastica Ruby)',
    scientificName: 'Ficus elastica Ruby',
    category: 'indoor',
    categoryLabel: 'Cây Trong Nhà',
    price: 890000,
    originalPrice: 1100000,
    rating: 4.9,
    reviewCount: 58,
    image: '/src/assets/images/plant_ficus_ruby_1794140413786.jpg',
    badge: 'Màu Hồng Ngọc Cẩm Thạch Hiếm Gặp',
    shortDescription: 'Phiến lá dày bóng loáng loang màu hồng ngọc, kem sữa và xanh lục thẫm, lọc sạch độc tố không khí và tôn vinh không gian sống hiện đại.',
    fullDescription: 'Đa Búp Đỏ Ruby là một trong những kiệt tác cây trong nhà được săn đón nhiều nhất trên thế giới. Từng chiếc lá dày dặn leathery bóng mỡ có sự kết hợp màu sắc mê hoặc giữa sắc hồng ruby rực rỡ khi còn búp non rồi chuyển dần sang cẩm thạch kem xanh. Cây có khả năng hút khí độc formaldehyde và khói thuốc lá tuyệt hảo.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '5-7 ngày/lần khi đất khô ráo',
    height: '65cm - 75cm',
    potMaterial: 'Chậu đá mài thô xám xi măng cao cấp kèm đĩa lót',
    fengShuiElement: 'Hỏa',
    benefits: [
      'Màu sắc cẩm thạch hồng ruby độc đáo làm sáng bừng căn phòng',
      'Hấp thụ độc tố từ sơn tường, thảm trải và khói bụi',
      'Biểu tượng cho sự kiên cường, trường tồn và tài lộc rực rỡ'
    ],
    careGuide: {
      light: 'Cần nhiều ánh sáng khuếch tán để giữ màu hồng cẩm thạch rực rỡ.',
      water: 'Chỉ tưới khi thấy đất khô ráo hoàn toàn. Tránh tưới quá nhiều làm úng rễ.',
      soil: 'Giá thể xốp tơi: mùn dừa, đá perlite và phân trùn quế.',
      fertilizer: 'Dùng phân bón lá loãng phun nhẹ 1 lần/tháng vào mùa xuân và hạ.',
      proTip: 'Lau sạch bụi định kỳ trên phiến lá để lá giữ được lớp biểu bì bóng bẩy hút mắt.'
    },
    inStock: true
  },
  {
    id: 'trau-ba-thanh-xuan-selloum',
    name: 'Trầu Bà Thanh Xuân Xanadu Lá Xòe',
    vietnameseName: 'Trầu Bà Tay Phật (Thanh Xuân Chân Vịt)',
    scientificName: 'Philodendron xanadu / bipinnatifidum',
    category: 'indoor',
    categoryLabel: 'Cây Trong Nhà',
    price: 790000,
    originalPrice: 980000,
    rating: 5.0,
    reviewCount: 83,
    image: '/src/assets/images/plant_selloum_leaf_1794140411477.jpg',
    badge: 'Lá Xòe Cánh Bướm Tươi Trẻ',
    shortDescription: 'Tán lá xẻ thùy uốn lượn bồng bềnh tựa tay Phật che chở, giữ không gian luôn tươi mát, trẻ trung tràn đầy nhựa sống tuổi thanh xuân.',
    fullDescription: 'Trầu Bà Thanh Xuân được xem như vị thần mang lại sức trẻ và thịnh vượng trường tồn cho gia chủ. Lá cây xẻ nhiều rãnh sâu lượn sóng mềm mại, tỏa đều như đài sen hay bàn tay Phật che chở gia đình khỏi tai ương. Cây tỏa ra mùi thơm dịu nhẹ thoang thoảng của thảo mộc tự nhiên.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '3-4 ngày/lần',
    height: '55cm - 68cm',
    potMaterial: 'Chậu đất nung Terracotta cổ điển kèm đĩa hứng',
    fengShuiElement: 'Thủy',
    benefits: [
      'Tạo vẻ đẹp nhiệt đới xanh mướt bất tận cho góc làm việc và nhà ở',
      'Tăng sinh khí, duy trì sự tươi trẻ và năng lượng sáng tạo tích cực',
      'Bền bỉ dẻo dai, ít sâu bệnh, chịu bóng râm mát mẻ'
    ],
    careGuide: {
      light: 'Thích bóng râm mát mẻ hoặc ánh sáng dịu qua cửa kính.',
      water: 'Giữ ẩm đều cho đất trồng, tưới quanh thành chậu 3-4 ngày/lần.',
      soil: 'Đất mùn tơi xốp trộn trấu hun và perlite giữ ẩm thoát nước tốt.',
      fertilizer: 'Bón phân hữu cơ vi sinh 1 tháng/lần.',
      proTip: 'Có thể phun sương làm mát tán lá vào những ngày hè oi bức.'
    },
    inStock: true
  },
  {
    id: 'cay-phu-quy-la-do-tai-loc',
    name: 'Cây Phú Quý Lá Đỏ Đón Vận May',
    vietnameseName: 'Cây Phú Quý (Aglaonema Red Valentine)',
    scientificName: "Aglaonema 'Red Valentine'",
    category: 'desktop',
    categoryLabel: 'Cây Để Bàn',
    price: 340000,
    originalPrice: 420000,
    rating: 4.8,
    reviewCount: 91,
    image: '/src/assets/images/plant_aglaonema_red_1794140429220.jpg',
    badge: 'Đỏ May Mắn Chiêu Tài Lộc',
    shortDescription: 'Sắc đỏ son rực rỡ nổi bật trên nền xanh thẫm, mang lại nguồn năng lượng may mắn, giàu sang phú quý cho bàn làm việc và quầy thu ngân.',
    fullDescription: 'Phú Quý đúng như tên gọi của mình, là biểu tượng của tiền tài danh vọng và cuộc sống no đủ. Những chiếc lá đỏ rực viền xanh đậm đà tạo điểm nhấn phong thủy rực rỡ trên bàn phím máy tính hoặc bàn tiếp khách. Cây quang hợp lọc không khí tốt, giúp tinh thần luôn hứng khởi, kích thích ý tưởng kinh doanh sinh lời.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ánh sáng khuếch tán',
    watering: '5-7 ngày/lần',
    height: '26cm - 34cm',
    potMaterial: 'Chậu sứ trắng bóng men ngọc Bát Tràng có đĩa lót',
    fengShuiElement: 'Hỏa',
    benefits: [
      'Sắc đỏ phong thủy kích hoạt cung tài lộc và vận may sự nghiệp',
      'Thích nghi hoàn hảo môi trường máy lạnh điều hòa văn phòng',
      'Quà tặng khai trương, thăng chức hoặc sinh nhật đồng nghiệp tinh tế'
    ],
    careGuide: {
      light: 'Sống khỏe dưới ánh đèn huỳnh quang hoặc ánh sáng nhẹ phòng làm việc.',
      water: 'Tưới vừa phải khi đất khô se bề mặt, khoảng 5-7 ngày/lần.',
      soil: 'Hỗn hợp xơ dừa đã xả chát, trấu hun và cát hạt to.',
      fertilizer: 'Bón phân tan chậm 3 tháng/lần.',
      proTip: 'Không tưới đẫm ngập rễ vì củ phú quý rất nhạy cảm với nước đọng lâu ngày.'
    },
    inStock: true
  },
  {
    id: 'bonsai-sanh-co-thu-dang-lang',
    name: 'Bonsai Sanh Cổ Thụ Ôm Đá Dáng Làng',
    vietnameseName: 'Cây Sanh Cổ Thụ Quấn Đá',
    scientificName: 'Ficus microcarpa / benjamina',
    category: 'bonsai',
    categoryLabel: 'Bonsai Nghệ Thuật',
    price: 4600000,
    originalPrice: 5500000,
    rating: 5.0,
    reviewCount: 29,
    image: '/src/assets/images/plant_sanh_bonsai_1794140429429.jpg',
    badge: 'Tuyệt Tác Nghệ Nhân 8 Năm Uốn Rễ',
    shortDescription: 'Bộ rễ cổ thụ cuồn cuộn ôm chặt khối đá tự nhiên, tán lá xanh mướt tầng mây vững chãi, biểu tượng gia tộc hưng thịnh vững bền tựa núi.',
    fullDescription: 'Cây Sanh Dáng Làng Ôm Đá là tác phẩm tâm đắc bậc nhất tại vườn 3L Garden. Được nghệ nhân uốn nắn và nuôi rễ xuyên suốt 8 năm ròng, rễ cây buông rủ bện chặt vào đá tai mèo cổ thạch, tượng trưng cho nền móng vững chắc không thể lay chuyển của gia đình hay sự nghiệp doanh nghiệp. Tán cây phân tầng chuẩn mực theo nghệ thuật bonsai truyền thống.',
    careLevel: 'Dễ chăm sóc',
    lightRequirement: 'Ưa nắng trực tiếp',
    watering: '1-2 ngày/lần',
    height: '42cm - 52cm',
    potMaterial: 'Khay gốm sứ men lam vẽ cổ tích Bát Tràng',
    fengShuiElement: 'Mộc',
    benefits: [
      'Vượng khí gia viên hùng hậu, trấn trạch hóa giải sát khí',
      'Sức sống trường sinh bất tử qua hàng chục năm',
      'Khẳng định gu thẩm mỹ đỉnh cao và vị thế của gia chủ'
    ],
    careGuide: {
      light: 'Thích nhiều nắng và gió tự nhiên, đặt ở sân vườn, sảnh lớn hoặc ban công đón sáng.',
      water: 'Tưới đẫm rễ và phun sương lá mỗi ngày 1 lần vào buổi sáng sớm.',
      soil: 'Đất phù sa màu mỡ trộn xơ dừa và phân hữu cơ hoai mục.',
      fertilizer: 'Bón NPK cân đối hoặc phân trùn quế định kỳ 2 tháng/lần.',
      proTip: 'Dùng kéo chuyên dụng bấm tỉa lá già và cành dăm vượt để giữ phom dáng tán mây hoàn hảo.'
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
  },
  {
    code: 'LEHOIXANH20',
    discountPercent: 20,
    description: 'Phiếu giảm giá ngày lễ: Giảm 20% mừng Đại Lễ & Cuối Tuần Xanh',
    minOrder: 700000
  },
  {
    code: 'NGAYLE100K',
    discountAmount: 100000,
    description: 'Phiếu quà tặng ngày lễ: Trừ thẳng 100.000₫ cho mọi đơn hàng cây cảnh',
    minOrder: 900000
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
