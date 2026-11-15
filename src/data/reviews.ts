import { PlantProduct, ProductReview } from '../types';

export const REVIEWS_STORAGE_KEY = '3l_garden_product_reviews_v1';

export const INITIAL_PRODUCT_REVIEWS: ProductReview[] = [
  {
    id: 'rev-1001',
    productId: 'bonsai-tung-la-han',
    customerName: 'Nguyễn Minh Tuấn',
    customerEmail: 'tuan.nguyen@gmail.com',
    rating: 5,
    title: 'Thế cây cực kỳ uy nghi, đóng khung gỗ rất kỹ',
    comment:
      'Mình đặt Tùng La Hán Dáng Trực giao về Hải Phòng. Nhà vườn đóng khung gỗ chắc chắn, lá xanh mướt không rụng một lá nào. Đặt trước hiên nhà nhìn rất có khí chất.',
    createdAt: '2026-02-18T09:15:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Garden trân trọng cảm ơn anh Tuấn! Chúc tác phẩm Tùng La Hán luôn xanh tốt và mang lại vượng khí cho gia đình anh.',
    adminReplyAt: '2026-02-18T11:30:00.000Z'
  },
  {
    id: 'rev-1002',
    productId: 'bonsai-tung-la-han',
    customerName: 'Trần Hoàng Long',
    customerEmail: 'long.th@outlook.com',
    rating: 5,
    title: 'Chậu đá tự nhiên rất xứng tầm tác phẩm',
    comment:
      'Chọn nâng cấp chậu đá tự nhiên chạm khắc nhìn sang hơn hẳn. Nghệ nhân tư vấn rất tận tình cách tưới và giữ ẩm mùa nồm.',
    createdAt: '2026-02-22T14:40:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1003',
    productId: 'monstera-deliciosa-trau-ba-nam-my',
    customerName: 'Lê Thảo Vy',
    customerEmail: 'thaovy.le@gmail.com',
    rating: 5,
    title: 'Lá xẻ tự nhiên đẹp mê ly, phòng khách sáng bừng',
    comment:
      'Cây cao đúng mô tả, tán lá xẻ đều rất nghệ thuật. Mình chọn chậu gốm sứ Bắc Âu chân kim loại đặt cạnh sofa hợp vô cùng.',
    createdAt: '2026-02-25T16:10:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Cảm ơn chị Thảo Vy đã tin tưởng 3L Garden! Chị nhớ lau lá nhẹ bằng khăn ẩm mỗi tuần để lá luôn bóng mượt nhé.',
    adminReplyAt: '2026-02-25T17:05:00.000Z'
  },
  {
    id: 'rev-1004',
    productId: 'monstera-deliciosa-trau-ba-nam-my',
    customerName: 'Phạm Quốc Bảo',
    customerEmail: 'bao.pham@gmail.com',
    rating: 4,
    title: 'Cây khỏe, giao nhanh trong ngày',
    comment:
      'Cây khỏe mạnh, rễ phụ phát triển tốt. Tuy nhiên giao giờ cao điểm hơi trễ 30 phút so với hẹn nhưng shipper rất lịch sự.',
    createdAt: '2026-03-01T10:20:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1005',
    productId: 'bang-singapore-cao-cap',
    customerName: 'Đỗ Ngọc Hà',
    customerEmail: 'ngocha.design@gmail.com',
    rating: 5,
    title: 'Form thân gỗ thẳng tắp, chuẩn cây thiết kế nội thất',
    comment:
      'Studio của mình đặt 2 cây Bàng Singapore cho văn phòng mới. Cây đã thuần dưỡng tốt nên mang vào phòng máy lạnh không hề bị sốc nhiệt.',
    createdAt: '2026-03-03T08:50:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      '3L Garden cảm ơn Studio của chị Hà đã lựa chọn đồng hành. Đội ngũ kỹ thuật sẽ nhắc lịch chăm sóc định kỳ cho văn phòng mình ạ.',
    adminReplyAt: '2026-03-03T10:00:00.000Z'
  },
  {
    id: 'rev-1006',
    productId: 'kim-ngan-5-than-tai-loc',
    customerName: 'Vũ Đức Thịnh',
    customerEmail: 'thinh.vu@gmail.com',
    rating: 5,
    title: 'Quà tặng khai trương sang trọng và ý nghĩa',
    comment:
      'Đặt làm quà tặng khai trương công ty bạn. Gốc củ bím thắt rất chắc đẹp, shop có thiệp chúc mừng viết tay rất tinh tế.',
    createdAt: '2026-03-05T15:30:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1007',
    productId: 'luoi-ho-hoang-kim-thanh-loc',
    customerName: 'Nguyễn Thị Mai Anh',
    customerEmail: 'maianh@gmail.com',
    rating: 5,
    title: 'Dễ chăm, đặt phòng ngủ cực kỳ ưng',
    comment:
      'Mình bận rộn ít thời gian chăm cây mà em Lưỡi Hổ này vẫn xanh tươi mơn mởn. Viền lá vàng sắc nét rất đẹp.',
    createdAt: '2026-03-08T19:00:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1008',
    productId: 'bonsai-mai-chieu-thuy-nghe-thuat',
    customerName: 'Hoàng Văn Nam',
    customerEmail: 'nam.bonsai@gmail.com',
    rating: 5,
    title: 'Hoa trắng thơm dịu nhẹ mỗi buổi sáng',
    comment:
      'Cây đang độ ra nụ nhiều, sáng ra ban công uống trà ngửi hương Mai Chiếu Thủy rất thư thái. Đôn gỗ hương chạm khắc đi kèm quá đẹp.',
    createdAt: '2026-03-10T07:45:00.000Z',
    status: 'approved',
    verifiedPurchase: true,
    adminReply:
      'Rất vui khi anh Nam hài lòng với tác phẩm Mai Chiếu Thủy và đôn gỗ hương của vườn ạ!',
    adminReplyAt: '2026-03-10T09:15:00.000Z'
  },
  {
    id: 'rev-1009',
    productId: 'kim-tien-de-ban-van-phong',
    customerName: 'Bùi Thanh Hằng',
    customerEmail: 'hang.bui@gmail.com',
    rating: 4,
    title: 'Nhỏ gọn vừa vặn bàn làm việc',
    comment:
      'Cây xanh mướt, chậu gốm Bát Tràng mộc mạc rất hợp góc làm việc tối giản. Sẽ ủng hộ thêm chậu Lan Ý.',
    createdAt: '2026-03-12T11:25:00.000Z',
    status: 'approved',
    verifiedPurchase: true
  },
  {
    id: 'rev-1010',
    productId: 'lan-y-loc-khong-khi-van-phong',
    customerName: 'Đặng Kiều Oanh',
    customerEmail: 'oanh.dk@gmail.com',
    rating: 5,
    title: 'Hoa trắng muốt tinh khôi, rất bền bông',
    comment:
      'Đặt cạnh màn hình máy tính thấy dịu mắt hơn hẳn. Cây có kèm hướng dẫn tưới rất dễ hiểu.',
    createdAt: '2026-03-14T13:15:00.000Z',
    status: 'pending',
    verifiedPurchase: true
  },
  {
    id: 'rev-1011',
    productId: 'cay-hanh-phuc-3-tang-phong-thuy',
    customerName: 'Trương Gia Huy',
    customerEmail: 'huy.truong@gmail.com',
    rating: 5,
    title: 'Tán 3 tầng xum xuê, gia đình ai cũng thích',
    comment:
      'Mới chuyển về nhà mới đặt cây Hạnh Phúc ở phòng khách nhìn ấm cúng và tràn đầy sức sống.',
    createdAt: '2026-03-15T16:45:00.000Z',
    status: 'pending',
    verifiedPurchase: true
  },
  {
    id: 'rev-1012',
    productId: 'bo-3-chau-gom-sa-sanh-wabi-sabi',
    customerName: 'Khách Vãng Lai',
    customerEmail: 'spam.test@example.com',
    rating: 2,
    title: 'Cần kiểm tra lại nội dung',
    comment: 'Bình luận thử nghiệm không rõ nội dung mua hàng.',
    createdAt: '2026-03-16T08:00:00.000Z',
    status: 'hidden',
    verifiedPurchase: false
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
    window.dispatchEvent(new CustomEvent('3l-garden-reviews-updated'));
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
