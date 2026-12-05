import { PlantProduct, ProductReview } from '../types';

export const REVIEWS_STORAGE_KEY = '3l_tech_tplink_reviews_v2';

export const INITIAL_PRODUCT_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1001',
    productId: 'tp-archer-be900',
    customerName: 'Nguyễn Minh Tuấn',
    customerEmail: 'tuan.nguyen@gmail.com',
    rating: 5,
    title: 'TP-Link Archer BE900 chạy Wi-Fi 7 thực tế cực ổn định, màn hình cảm ứng rất tiện',
    comment:
      'Mình lấy Router TP-Link Archer BE900 tại showroom Lô CN7 KCN An Dương giao trong buổi sáng rất nhanh. Cổng 10G SFP+ nối vào mạng nội bộ truyền file cực mượt, kỹ thuật hỗ trợ chỉnh sẵn băng tần 6GHz.',
    createdAt: '2026-02-18T09:15:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Tech trân trọng cảm ơn anh Tuấn! Đội ngũ kỹ sư luôn sẵn sàng hỗ trợ tối ưu kênh phát sóng và cập nhật firmware TP-Link mới nhất cho văn phòng mình ạ.',
    adminReplyAt: '2026-02-18T11:30:00.000Z',
    replies: [
      {
        id: 'rep-1001-1',
        authorName: 'Hoàng Văn Nam',
        authorEmail: 'nam.it@gmail.com',
        authorRole: 'customer',
        comment:
          'Anh Tuấn cho mình hỏi con BE900 chạy cổng 10G SFP+ kéo khoảng 40 máy văn phòng có bị nóng nhiều không ạ?',
        createdAt: '2026-02-19T08:20:00.000Z'
      },
      {
        id: 'rep-1001-2',
        authorName: 'Nguyễn Minh Tuấn',
        authorEmail: 'tuan.nguyen@gmail.com',
        authorRole: 'customer',
        comment:
          'Chạy mát lắm bạn ơi, quạt tản nhiệt gần như không nghe tiếng, tải 45 thiết bị cùng lúc vẫn ổn định 24/7 nhé.',
        createdAt: '2026-02-19T10:05:00.000Z'
      }
    ]
  },
  {
    id: 'rev-1002',
    productId: 'tp-archer-ax73',
    customerName: 'Trần Hoàng Long',
    customerEmail: 'long.th@outlook.com',
    rating: 5,
    title: 'Archer AX73 xuyên 2 lớp tường bê tông vẫn bắt 5GHz căng vạch',
    comment:
      'Nhà 3 tầng mình đặt Archer AX73 ở tầng 2 là tầng 1 và tầng 3 đều bắt full sóng làm việc mượt. Giá hợp lý mà chạy mát cả ngày.',
    createdAt: '2026-02-22T14:40:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    replies: [
      {
        id: 'rep-1002-1',
        authorName: 'Phạm Quốc Bảo',
        authorEmail: 'bao.pham@gmail.com',
        authorRole: 'customer',
        comment:
          'Mình cũng đang dùng AX73 ghép thêm RE705X bật EasyMesh đi cả nhà 1 tên Wi-Fi cực tiện luôn bác.',
        createdAt: '2026-02-23T09:10:00.000Z'
      }
    ]
  },
  {
    id: 'rev-1003',
    productId: 'tp-deco-be85',
    customerName: 'Đặng Kiều Oanh',
    customerEmail: 'oanh.dk@gmail.com',
    rating: 5,
    title: 'Bộ 2 Node Deco BE85 phủ trọn biệt thự 4 tầng không rớt mạng giây nào',
    comment:
      'Đi từ tầng 1 lên sân thượng gọi video call không khựng một nhịp. Cắm dây mạng Cat6A qua cổng 10G giữa 2 Node đạt gần full tốc độ gói cáp quang.',
    createdAt: '2026-02-25T16:10:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Cảm ơn chị Oanh đã tin tưởng giải pháp Wi-Fi 7 Mesh chính hãng TP-Link tại 3L Tech! Cần bổ sung thêm Node Deco ngoài trời chị cứ gọi 1900 8829 ạ.',
    adminReplyAt: '2026-02-25T17:05:00.000Z'
  },
  {
    id: 'rev-1004',
    productId: 'tp-deco-x50',
    customerName: 'Phạm Quốc Bảo',
    customerEmail: 'bao.pham@gmail.com',
    rating: 5,
    title: 'Deco X50 Pack 3 cài qua app tiếng Việt đúng 5 phút là xong toàn nhà',
    comment:
      'Mỗi cục có 3 cổng Gigabit rất tiện để cắm dây cho Smart TV và máy tính để bàn. Thiết kế trụ trắng đặt phòng khách gọn đẹp.',
    createdAt: '2026-03-01T10:20:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1005',
    productId: 'tp-archer-mr600',
    customerName: 'Vũ Đức Thịnh',
    customerEmail: 'thinh.vu@gmail.com',
    rating: 5,
    title: 'Archer MR600 4G+ Cat6 kéo đường truyền công trường KCN cực khỏe',
    comment:
      'Lắp SIM 4G vào là 15 anh em kỹ sư vừa họp Zoom vừa gửi bản vẽ mượt mà. Có chế độ dự phòng khi đứt cáp quang rất yên tâm.',
    createdAt: '2026-03-05T15:30:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Tech cảm ơn anh Thịnh! Dòng TP-Link Archer MR600 4G+ Cat6 rất được các đội thi công KCN tại Hải Phòng tin dùng nhờ độ ổn định cao ạ.',
    adminReplyAt: '2026-03-05T16:20:00.000Z'
  },
  {
    id: 'rev-1006',
    productId: 'tp-m7350',
    customerName: 'Bùi Thanh Hằng',
    customerEmail: 'hang.bui@gmail.com',
    rating: 5,
    title: 'MiFi M7350 nhỏ gọn, màn hình xem ngay mật khẩu & dung lượng data cực tiện',
    comment:
      'Mang đi công tác cả tuần pin trụ tốt gần hết ngày làm việc, chia sẻ 5GHz cho cả laptop và điện thoại không lo Wi-Fi khách sạn chập chờn.',
    createdAt: '2026-03-08T19:00:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1007',
    productId: 'tp-re705x',
    customerName: 'Hoàng Văn Nam',
    customerEmail: 'nam.it@gmail.com',
    rating: 5,
    title: 'RE705X bắt sóng EasyMesh cùng Archer AX73 dùng chung 1 tên Wi-Fi rất sướng',
    comment:
      'Phòng ngủ cuối hành lang trước kia chỉ còn 1 vạch sóng, cắm RE705X vào tốc độ vọt lên hơn 600Mbps. Hàng nguyên seal TP-Link Việt Nam.',
    createdAt: '2026-03-10T07:45:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Rất vui khi anh Nam hài lòng với combo TP-Link EasyMesh từ 3L Tech! Cần tư vấn thêm thiết bị mạng anh cứ nhắn hotline 1900 8829 ạ.',
    adminReplyAt: '2026-03-10T09:15:00.000Z'
  },
  {
    id: 'rev-1008',
    productId: 'tp-tl-sg3428xmp',
    customerName: 'Lê Thảo Vy',
    customerEmail: 'thaovy.le@gmail.com',
    rating: 5,
    title: 'Switch TP-Link TL-SG3428XMP cấp nguồn PoE+ 384W mát mẻ, quản lý Omada tiện lợi',
    comment:
      'Công ty mình đặt 2 chiếc TL-SG3428XMP tại showroom KCN An Dương, xuất đủ VAT và CO/CQ TP-Link chính hãng, giao tận cổng nhà máy trong 1 tiếng.',
    createdAt: '2026-03-14T11:25:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Cảm ơn chị Thảo Vy và quý công ty đã tin tưởng 3L Tech! Đội kỹ thuật luôn hỗ trợ chia VLAN và bảo trì hệ thống Omada miễn phí.',
    adminReplyAt: '2026-03-14T13:00:00.000Z'
  },
  {
    id: 'rev-1009',
    productId: 'tp-tl-sg1008p',
    customerName: 'Trần Quang Minh',
    customerEmail: 'minh.tq@haiphongtech.vn',
    rating: 5,
    title: 'TL-SG1008P vỏ thép không quạt chạy im re 0dB trong văn phòng',
    comment:
      'Cấp nguồn cùng lúc cho 2 bộ phát gắn trần Deco X50-PoE và 2 camera mà thiết bị chỉ hơi ấm nhẹ. Cắm phát lên ngay không phải cấu hình gì.',
    createdAt: '2026-03-18T14:20:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1010',
    productId: 'tp-tapo-c520ws',
    customerName: 'Phạm Thị Lan Anh',
    customerEmail: 'lananh.hp@gmail.com',
    rating: 5,
    title: 'Camera Tapo C520WS xoay 360° ban đêm Starlight có màu cực sắc nét',
    comment:
      'Mình lắp 2 chiếc Tapo C520WS ngoài cổng ở Hải Phòng, Wi-Fi 2 ăng-ten bắt xuyên tường rất khỏe. Trời mưa bão vẫn quay rõ mặt và tự bám theo chuyển động.',
    createdAt: '2026-03-22T18:10:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Tech cảm ơn chị Lan Anh đã chọn mua Camera TP-Link Tapo C520WS chính hãng tại showroom ạ!'
  },
  {
    id: 'rev-1011',
    productId: 'tp-tapo-c425-kit',
    customerName: 'Đoàn Mạnh Hùng',
    customerEmail: 'hung.dm@kcnanduong.vn',
    rating: 5,
    title: 'Tapo C425 KIT pin + tấm Solar gắn cổng kho bãi 5 phút xong không cần kéo dây',
    comment:
      'Đặt ở góc hàng rào không có điện lưới, tấm pin mặt trời sạc đều mỗi ngày pin lúc nào cũng trên 95%. Hình ảnh 2K góc siêu rộng 150 độ.',
    createdAt: '2026-03-24T09:45:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1012',
    productId: 'tp-tapo-c200',
    customerName: 'Phạm Thùy Dương',
    customerEmail: 'duong.pt@gmail.com',
    rating: 5,
    title: 'Tapo C200 giá tốt mà quay quét êm ru, đàm thoại rõ tiếng',
    comment:
      'Mua 3 chiếc gắn phòng khách và phòng em bé, app Tapo dễ sử dụng, xem lại lịch sử thẻ nhớ rất mượt không giật.',
    createdAt: '2026-03-27T16:05:00.000Z',
    status: 'pending',
    verifiedPurchase: true
  },
  {
    id: 'rev-1013',
    productId: 'tp-archer-be900',
    customerName: 'Khách Vãng Lai',
    customerEmail: 'spam.test@example.com',
    rating: 2,
    title: 'Cần kiểm tra lại nội dung',
    comment: 'Bình luận thử nghiệm không rõ thông tin đơn hàng.',
    createdAt: '2026-03-28T08:00:00.000Z',
    status: 'hidden',
    verifiedPurchase: false
  }
];

export const getStoredReviews = (): ProductReview[] => {
  try {
    const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (saved) {
      const parsed: ProductReview[] = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        const seedRepliesMap = new Map(
          INITIAL_PRODUCT_REVIEWS.filter((r) => r.replies && r.replies.length > 0).map((r) => [
            r.id,
            r.replies!
          ])
        );
        let changed = false;
        const hydrated = parsed.map((r) => {
          if (r.replies === undefined && seedRepliesMap.has(r.id)) {
            changed = true;
            return { ...r, replies: seedRepliesMap.get(r.id) };
          }
          return r;
        });
        if (changed) {
          localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(hydrated));
        }
        return hydrated;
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
  reviews: ProductReview[],
  baselineProduct?: PlantProduct
): PlantProduct => {
  const approved = reviews.filter(
    (r) => r.productId === product.id && r.status === 'approved'
  );
  const initialApprovedCount = INITIAL_PRODUCT_REVIEWS.filter(
    (r) => r.productId === product.id && r.status === 'approved'
  ).length;
  const baseCount = baselineProduct ? baselineProduct.reviewCount : product.reviewCount;
  const dynamicCount = Math.max(
    approved.length,
    baseCount + (approved.length - initialApprovedCount)
  );

  if (approved.length === 0) {
    return baselineProduct
      ? { ...product, rating: baselineProduct.rating, reviewCount: Math.max(0, dynamicCount) }
      : product;
  }
  const sum = approved.reduce((acc, r) => acc + r.rating, 0);
  const avg = Math.round((sum / approved.length) * 10) / 10;
  return {
    ...product,
    rating: Math.min(5, Math.max(1, avg)),
    reviewCount: dynamicCount
  };
};

