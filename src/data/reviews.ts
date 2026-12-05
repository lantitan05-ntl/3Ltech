import { PlantProduct, ProductReview } from '../types';

export const REVIEWS_STORAGE_KEY = '3l_tech_product_reviews_v1';

export const INITIAL_PRODUCT_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1001',
    productId: 'net-asus-be96u',
    customerName: 'Nguyễn Minh Tuấn',
    customerEmail: 'tuan.nguyen@gmail.com',
    rating: 5,
    title: 'Wi-Fi 7 chạy thực tế cực kỳ ổn định, ping thấp hẳn cho văn phòng',
    comment:
      'Mình lấy ASUS GT-BE98 Pro tại showroom Lô CN7 KCN An Dương giao trong buổi sáng rất nhanh. Kỹ thuật viên hỗ trợ cấu hình sẵn MLO và chia VLAN khách tách biệt với mạng nội bộ.',
    createdAt: '2026-02-18T09:15:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Tech trân trọng cảm ơn anh Tuấn! Đội ngũ kỹ sư mạng luôn sẵn sàng hỗ trợ tối ưu kênh phát sóng và cập nhật firmware định kỳ miễn phí cho văn phòng mình ạ.',
    adminReplyAt: '2026-02-18T11:30:00.000Z'
  },
  {
    id: 'rev-1002',
    productId: 'net-asus-be96u',
    customerName: 'Trần Hoàng Long',
    customerEmail: 'long.th@outlook.com',
    rating: 5,
    title: 'Combo kèm cáp Cat8 SFTP chạy cổng 10G tới NAS đạt gần 9.4 Gbps',
    comment:
      'Chép file bản vẽ CAD và render video qua Wi-Fi 7 nhanh ngang cắm dây mạng trước đây. Đóng gói nguyên seal chính hãng rất yên tâm.',
    createdAt: '2026-02-22T14:40:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1003',
    productId: 'sw-cisco-c1200',
    customerName: 'Lê Thảo Vy',
    customerEmail: 'thaovy.le@gmail.com',
    rating: 5,
    title: 'Switch Cisco C1200 cấp nguồn PoE+ cho cả 18 AP và camera xưởng rất mát',
    comment:
      'Công ty mình đặt 2 con Switch Cisco Catalyst C1200-24FP-4X lắp cho nhà xưởng ở KCN An Dương. Shop xuất đầy đủ hóa đơn VAT, CO/CQ và giao tận cổng nhà máy trong 1 tiếng.',
    createdAt: '2026-02-25T16:10:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Cảm ơn chị Thảo Vy và quý công ty đã tin tưởng 3L Tech! Cần mở rộng thêm module quang SFP+ 10G chị cứ gọi hotline 1900 8829 bên em có mặt ngay ạ.',
    adminReplyAt: '2026-02-25T17:05:00.000Z'
  },
  {
    id: 'rev-1004',
    productId: 'sw-unifi-24poe',
    customerName: 'Phạm Quốc Bảo',
    customerEmail: 'bao.pham@gmail.com',
    rating: 5,
    title: 'Đèn Etherlighting rất tiện khi dò dây trong tủ rack',
    comment:
      'Cổng 2.5GbE PoE++ gánh trọn bộ phát Wi-Fi 7 không cần adapter rời. Giao hàng đúng hẹn và hộp chống tĩnh điện đóng gói cực kỳ chắc chắn.',
    createdAt: '2026-03-01T10:20:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1005',
    productId: 'tel-poly-studio',
    customerName: 'Đỗ Ngọc Hà',
    customerEmail: 'ngocha.corp@gmail.com',
    rating: 5,
    title: 'Họp trực tuyến với đối tác Nhật Bản hình ảnh 4K và âm thanh quá rõ',
    comment:
      'Phòng họp 15 người của bên mình lắp bộ Poly Studio X52 từ 3L Tech. Tính năng Acoustic Fence chặn hẳn tiếng ồn ngoài hành lang, bảng điều khiển TC10 bấm phát là vào họp.',
    createdAt: '2026-03-03T08:50:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Tech cảm ơn quý công ty đã đồng hành. Đội ngũ kỹ thuật luôn sẵn sàng hỗ trợ bảo trì thiết bị hội nghị định kỳ miễn phí ạ.',
    adminReplyAt: '2026-03-03T10:00:00.000Z'
  },
  {
    id: 'rev-1006',
    productId: 'tel-peplink-5g',
    customerName: 'Vũ Đức Thịnh',
    customerEmail: 'thinh.vu@gmail.com',
    rating: 5,
    title: 'Chạy 2 SIM 5G dự phòng cho hệ thống cân xe tải không bị rớt mạng bao giờ',
    comment:
      'Đặt trong tủ điện công trường nóng ẩm vẫn chạy ổn định 24/7. Chuyển mạch giữa cáp quang và 5G mượt mà không bị đứt kết nối phần mềm ERP.',
    createdAt: '2026-03-05T15:30:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1007',
    productId: 'tel-motorola-r7',
    customerName: 'Nguyễn Thị Mai Anh',
    customerEmail: 'maianh@gmail.com',
    rating: 5,
    title: 'Khử ồn giữa xưởng dập kim loại quá ấn tượng, pin trụ trọn 2 ca làm',
    comment:
      'Bộ phận an ninh và kho vận bên mình dùng cặp Motorola R7 do 3L Tech đồng bộ sẵn tần số với dàn bộ đàm cũ. Rớt xuống nền ẩm vẫn nghe gọi rõ mồn một.',
    createdAt: '2026-03-08T19:00:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1008',
    productId: 'elec-synology-923',
    customerName: 'Hoàng Văn Nam',
    customerEmail: 'nam.it@gmail.com',
    rating: 5,
    title: 'Lắp đặt RAID 5 và đồng bộ tự động Google Workspace rất nhàn',
    comment:
      'Mua combo DS923+ kèm 2 ổ cứng NAS 4TB tại KCN An Dương, kỹ thuật viên cài sẵn Snapshot chống Ransomware và kết nối dây USB với bộ lưu điện APC trong 15 phút.',
    createdAt: '2026-03-10T07:45:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Rất vui khi anh Nam hài lòng với giải pháp lưu trữ NAS Synology và dịch vụ setup tận nơi của 3L Tech ạ!',
    adminReplyAt: '2026-03-10T09:15:00.000Z'
  },
  {
    id: 'rev-1009',
    productId: 'tel-yealink-t58w',
    customerName: 'Bùi Thanh Hằng',
    customerEmail: 'hang.bui@gmail.com',
    rating: 5,
    title: 'Tay nghe Bluetooth đi lại trong phòng họp gọi khách cực tiện',
    comment:
      'Cắm 1 dây LAN PoE là lên nguồn và tự nhận tổng đài IP của công ty, màn hình cảm ứng lớn rất dễ tra cứu danh bạ nội bộ.',
    createdAt: '2026-03-12T11:25:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1010',
    productId: 'net-deco-be85',
    customerName: 'Đặng Kiều Oanh',
    customerEmail: 'oanh.dk@gmail.com',
    rating: 5,
    title: 'Phủ sóng hết 4 tầng nhà và sân vườn mà tốc độ vẫn căng vạch',
    comment:
      'Đi qua các tầng gọi video call không bị khựng giây nào. Thiết kế trụ trắng tối giản đặt phòng khách rất gọn gàng.',
    createdAt: '2026-03-14T13:15:00.000Z',
    status: 'pending',
    verifiedPurchase: true
  },
  {
    id: 'rev-1011',
    productId: 'elec-apc-ups1500',
    customerName: 'Trương Gia Huy',
    customerEmail: 'huy.truong@gmail.com',
    rating: 5,
    title: 'Mất điện đột ngột tủ mạng Switch + NAS vẫn chạy phà phà hơn 35 phút',
    comment:
      'Có màn hình LCD theo dõi công suất tải trực tiếp và tính năng SmartConnect báo pin về điện thoại rất an tâm.',
    createdAt: '2026-03-15T16:45:00.000Z',
    status: 'pending',
    verifiedPurchase: true
  },
  {
    id: 'rev-1012',
    productId: 'net-asus-be96u',
    customerName: 'Khách Vãng Lai',
    customerEmail: 'spam.test@example.com',
    rating: 2,
    title: 'Cần kiểm tra lại nội dung',
    comment: 'Bình luận thử nghiệm không rõ thông tin đơn hàng.',
    createdAt: '2026-03-16T08:00:00.000Z',
    status: 'hidden',
    verifiedPurchase: false
  },
  {
    id: 'rev-1013',
    productId: 'ly-archer-be800',
    customerName: 'Nguyễn Hữu Phước',
    customerEmail: 'phuoc.nh@gmail.com',
    rating: 5,
    title: 'Hàng Công ty TNHH LIANYUE (Việt Nam) sản xuất tại KCN An Dương quá chất lượng',
    comment:
      'Mình ở gần khu công nghiệp An Dương qua lấy trực tiếp Router Wi-Fi 7 Archer BE800 của LIANYUE (Việt Nam). Tốc độ 10G SFP+ rất ổn định, màn hình LED hiển thị đẹp và đủ chứng nhận xuất xưởng CO/CQ.',
    createdAt: '2026-03-18T09:30:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Tech cảm ơn anh Phước đã tin dùng sản phẩm chính hãng của Công ty TNHH LIANYUE (Việt Nam)! Cần hỗ trợ kỹ thuật cấu hình MLO hoặc cổng 10G anh cứ gọi 1900 8829 ạ.',
    adminReplyAt: '2026-03-18T10:15:00.000Z'
  },
  {
    id: 'rev-1014',
    productId: 'ly-omada-sg3428xmp',
    customerName: 'Trần Quang Minh',
    customerEmail: 'minh.tq@haiphongtech.vn',
    rating: 5,
    title: 'Switch PoE+ 384W của LIANYUE VN gánh trọn dàn Access Point & Camera nhà xưởng',
    comment:
      'Đặt 3 chiếc TL-SG3428XMP của LIANYUE (Việt Nam) giao hỏa tốc ngay trong buổi sáng tại Hải Phòng. Quản lý Omada SDN trên Cloud cực tiện, chạy êm và mát.',
    createdAt: '2026-03-20T14:20:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1015',
    productId: 'ly-cam-tapo-c520ws',
    customerName: 'Phạm Thị Lan Anh',
    customerEmail: 'lananh.hp@gmail.com',
    rating: 5,
    title: 'Camera không dây Wi-Fi LIANYUE xoay 360° ban đêm có màu cực nét',
    comment:
      'Mình lắp 2 chiếc Tapo C520WS không dây ngoài sân cổng ở Hải Phòng, bắt Wi-Fi xuyên tường rất khỏe. Trời mưa to vẫn quay rõ nét có màu và tự xoay bám theo người ra vào.',
    createdAt: '2026-03-22T18:10:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Tech cảm ơn chị Lan Anh đã ủng hộ dòng camera không dây chính hãng của Công ty TNHH LIANYUE (Việt Nam) ạ!'
  },
  {
    id: 'rev-1016',
    productId: 'ly-cam-vigi-c340-poe',
    customerName: 'Đoàn Mạnh Hùng',
    customerEmail: 'hung.dm@kcnanduong.vn',
    rating: 5,
    title: 'Camera có dây PoE VIGI C340 cắm 1 sợi cáp mạng chạy 24/7 cực ổn định',
    comment:
      'Xưởng bên mình tại KCN An Dương lấy combo 4 camera có dây PoE LIANYUE VIGI C340 đấu thẳng về Switch TL-SG3428XMP. Hình ảnh Full-Color ban đêm sáng rõ, đủ CO/CQ xuất xưởng.',
    createdAt: '2026-03-24T09:45:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1017',
    productId: 'ly-sw-sg3452xp',
    customerName: 'Lê Hoàng Nam',
    customerEmail: 'nam.lh@haiphongport.vn',
    rating: 5,
    title: 'Switch 48 cổng PoE+ 500W của LIANYUE chạy cực mát cho cả 3 tầng văn phòng',
    comment:
      'Gánh hơn 40 camera PoE + AP Wi-Fi cùng lúc mà công suất mới dùng một nửa. Giao hàng từ KCN An Dương kèm CO/CQ đầy đủ ngay trong buổi chiều.',
    createdAt: '2026-03-26T10:15:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Cảm ơn anh Nam và quý đơn vị đã tin dùng giải pháp hạ tầng mạng chính hãng LIANYUE (VN) từ 3L Tech!'
  },
  {
    id: 'rev-1018',
    productId: 'ly-nvr-2016h-16mp',
    customerName: 'Nguyễn Văn Thắng',
    customerEmail: 'thang.nv@anduongfactory.vn',
    rating: 5,
    title: 'Đầu ghi 16 kênh PoE lắp tủ rack 2 ổ cứng lưu 2 tháng cực kỳ ổn định',
    comment:
      'Cắm 16 camera VIGI C340 & C350 trực tiếp vào cổng PoE sau đầu ghi là tự lên hình hết, không phải kéo nguồn rời hay switch phụ.',
    createdAt: '2026-03-27T14:40:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1019',
    productId: 'ly-archer-be900',
    customerName: 'Trần Minh Đức',
    customerEmail: 'duc.tm@studio3d.vn',
    rating: 5,
    title: 'Màn hình cảm ứng trên Router Wi-Fi 7 BE900 cực kỳ xịn, tốc độ 10G quá nhanh',
    comment:
      'Dùng trong studio dựng phim kết nối trực tiếp NAS 10GbE SFP+, kéo file 4K qua Wi-Fi 7 6GHz mượt không độ trễ.',
    createdAt: '2026-03-28T11:20:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1020',
    productId: 'ly-tapo-p110m-plug',
    customerName: 'Phạm Thùy Dương',
    customerEmail: 'duong.pt@gmail.com',
    rating: 5,
    title: 'Ổ cắm Matter đo điện chính xác, hẹn giờ reset modem ban đêm quá tiện',
    comment:
      'Mua 4 chiếc cắm tủ mạng và lọc không khí văn phòng, theo dõi số điện từng ngày trên điện thoại rất trực quan.',
    createdAt: '2026-03-29T16:05:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  }
];

export const getStoredReviews = (): ProductReview[] => {
  try {
    const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCT_REVIEWS));
    return INITIAL_PRODUCT_REVIEWS;
  } catch {
    return INITIAL_PRODUCT_REVIEWS;
  }
};

export const saveStoredReviews = (reviews: ProductReview[]): void => {
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    window.dispatchEvent(new CustomEvent('3l-tech-reviews-updated'));
  } catch (e) {
    console.error('Không thể lưu danh sách đánh giá:', e);
  }
};

export const recalculateSingleProductRating = (
  product: PlantProduct,
  reviews: ProductReview[]
): PlantProduct => {
  const approved = reviews.filter(
    (r) => r.productId === product.id && r.status === 'approved'
  );
  if (approved.length === 0) {
    return product;
  }
  const sum = approved.reduce((acc, r) => acc + r.rating, 0);
  const avg = Math.round((sum / approved.length) * 10) / 10;
  return {
    ...product,
    rating: Math.min(5, Math.max(1, avg)),
    reviewCount: Math.max(product.reviewCount, approved.length)
  };
};
