import { CartItem, PlantProduct } from '../types';

export interface ShippingEstimate {
  zoneLabel: string;
  durationLabel: string;
  estimatedDateRange: string;
  methodLabel: string;
  packagingNote: string;
  hasBonsaiOrLarge: boolean;
  hasProvidedDetailAddress: boolean;
  minHours: number;
  maxHours: number;
}

const formatShortDate = (date: Date) => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}/${month}`;
};

export function calculateShippingEstimate(params: {
  city: string;
  district?: string;
  address?: string;
  items?: CartItem[];
  product?: PlantProduct;
}): ShippingEstimate {
  const cityRaw = (params.city || '').trim();
  const districtRaw = (params.district || '').trim();
  const addressRaw = (params.address || '').trim();
  const fullText = `${cityRaw} ${districtRaw} ${addressRaw}`.toLowerCase();

  const checkIsBonsaiOrLarge = (p: PlantProduct) =>
    p.category === 'bonsai' ||
    p.price >= 2000000 ||
    /110cm|120cm|130cm/i.test(p.height || '');

  const hasBonsaiOrLarge = params.product
    ? checkIsBonsaiOrLarge(params.product)
    : Boolean(params.items?.some((item) => checkIsBonsaiOrLarge(item.product)));

  const hasProvidedDetailAddress = addressRaw.length >= 5;

  let zoneLabel = 'Tuyến Toàn Quốc';
  let minDays = 3;
  let maxDays = 4;
  let sameDay = false;
  let minHours = 72;
  let maxHours = 96;
  let methodLabel = 'Xe chuyên chở bọc khung gỗ & bầu giữ ẩm';

  // Detect Hải Phòng inner vs outer districts
  if (
    fullText.includes('hải phòng') ||
    fullText.includes('hai phong') ||
    fullText.includes('lưu kiếm') ||
    fullText.includes('thủy nguyên') ||
    fullText.includes('hồng bàng') ||
    fullText.includes('ngô quyền') ||
    fullText.includes('lê chân') ||
    fullText.includes('hải an') ||
    fullText.includes('kiến an')
  ) {
    const isOuterHP =
      fullText.includes('đồ sơn') ||
      fullText.includes('cát hải') ||
      fullText.includes('cát bà') ||
      fullText.includes('vĩnh bảo') ||
      fullText.includes('tiên lãng') ||
      fullText.includes('an lão') ||
      fullText.includes('kiến thụy') ||
      fullText.includes('an dương') ||
      fullText.includes('dương kinh');

    sameDay = true;
    if (isOuterHP) {
      zoneLabel = 'Ngoại thành TP. Hải Phòng';
      minHours = hasBonsaiOrLarge ? 4 : 3;
      maxHours = hasBonsaiOrLarge ? 7 : 6;
      methodLabel = 'Xe giao cây chuyên dụng 3L Garden trong ngày';
    } else {
      zoneLabel = 'Nội thành & Lưu Kiếm, Hải Phòng';
      minHours = hasBonsaiOrLarge ? 3 : 2;
      maxHours = hasBonsaiOrLarge ? 5 : 4;
      methodLabel = 'Giao hoả tốc trực tiếp từ Vườn ươm 3L Garden';
    }
  } else if (
    fullText.includes('quảng ninh') ||
    fullText.includes('hạ long') ||
    fullText.includes('hải dương') ||
    fullText.includes('thái bình') ||
    fullText.includes('hưng yên') ||
    fullText.includes('nam định') ||
    fullText.includes('bắc ninh') ||
    fullText.includes('hà nội') ||
    fullText.includes('ha noi') ||
    fullText.includes('ninh bình') ||
    fullText.includes('vĩnh phúc') ||
    fullText.includes('bắc giang') ||
    fullText.includes('lào cai') ||
    fullText.includes('thái nguyên')
  ) {
    zoneLabel =
      fullText.includes('hà nội') || fullText.includes('ha noi')
        ? 'TP. Hà Nội & Lân Cận'
        : 'Tuyến Miền Bắc';
    minDays = hasBonsaiOrLarge ? 2 : 1;
    maxDays = hasBonsaiOrLarge ? 3 : 2;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Xe tải bảo ôn chuyên tuyến Miền Bắc (bọc khung gỗ)';
  } else if (
    fullText.includes('đà nẵng') ||
    fullText.includes('da nang') ||
    fullText.includes('huế') ||
    fullText.includes('thanh hóa') ||
    fullText.includes('nghệ an') ||
    fullText.includes('hà tĩnh') ||
    fullText.includes('quảng bình') ||
    fullText.includes('quảng nam') ||
    fullText.includes('nha trang') ||
    fullText.includes('khánh hòa') ||
    fullText.includes('quy nhơn') ||
    fullText.includes('đà lạt')
  ) {
    zoneLabel =
      fullText.includes('đà nẵng') || fullText.includes('da nang')
        ? 'TP. Đà Nẵng'
        : 'Tuyến Miền Trung';
    minDays = hasBonsaiOrLarge ? 3 : 2;
    maxDays = hasBonsaiOrLarge ? 4 : 3;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Vận chuyển nhanh liên tỉnh bọc khung gỗ & gel ẩm';
  } else if (
    fullText.includes('hồ chí minh') ||
    fullText.includes('ho chi minh') ||
    fullText.includes('sài gòn') ||
    fullText.includes('thủ đức') ||
    fullText.includes('bình dương') ||
    fullText.includes('đồng nai') ||
    fullText.includes('cần thơ') ||
    fullText.includes('vũng tàu') ||
    fullText.includes('long an')
  ) {
    zoneLabel =
      fullText.includes('hồ chí minh') || fullText.includes('sài gòn')
        ? 'TP. Hồ Chí Minh'
        : 'Tuyến Miền Nam';
    minDays = hasBonsaiOrLarge ? 4 : 3;
    maxDays = hasBonsaiOrLarge ? 5 : 4;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Vận tải hoả tốc Nam – Bắc có điều hoà & bầu dưỡng ẩm';
  } else {
    zoneLabel = cityRaw && cityRaw !== 'Tỉnh khác' ? cityRaw : 'Các tỉnh / thành khác';
    minDays = hasBonsaiOrLarge ? 4 : 3;
    maxDays = hasBonsaiOrLarge ? 5 : 4;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Vận chuyển chuyên biệt toàn quốc bọc khung gỗ';
  }

  let durationLabel = '';
  let estimatedDateRange = '';
  const now = new Date();

  if (sameDay) {
    durationLabel = `${minHours} – ${maxHours} giờ`;
    const startEta = new Date(now.getTime() + minHours * 3600 * 1000);
    const endEta = new Date(now.getTime() + maxHours * 3600 * 1000);
    const fmtTime = (d: Date) =>
      `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const isTomorrow = endEta.getDate() !== now.getDate();
    estimatedDateRange = isTomorrow
      ? `Dự kiến nhận: Sáng mai (${formatShortDate(endEta)})`
      : `Dự kiến nhận hôm nay: ${fmtTime(startEta)} – ${fmtTime(endEta)}`;
  } else {
    durationLabel = `${minDays} – ${maxDays} ngày`;
    const startDate = new Date(now);
    startDate.setDate(now.getDate() + minDays);
    const endDate = new Date(now);
    endDate.setDate(now.getDate() + maxDays);
    estimatedDateRange = `Dự kiến nhận hàng: ${formatShortDate(startDate)} – ${formatShortDate(endDate)}`;
  }

  const packagingNote = sameDay
    ? hasBonsaiOrLarge
      ? 'Đội ngũ vườn chằng dây cố định chậu gốm & bọc lưới bảo vệ tán bonsai (đã gồm thời gian chuẩn bị).'
      : 'Giao nguyên chậu kèm túi dưỡng ẩm bầu đất, kiểm tra cây tươi khỏe trước khi nhận.'
    : hasBonsaiOrLarge
    ? 'Bao gồm +1 ngày nghệ nhân đóng khung gỗ thông cố định thân/tán Bonsai & bổ sung gel dưỡng ẩm rễ 5 ngày.'
    : 'Bọc xốp hơi đa lớp + khung nẹp chống gãy lá và túi cấp ẩm tự động suốt hành trình.';

  return {
    zoneLabel,
    durationLabel,
    estimatedDateRange,
    methodLabel,
    packagingNote,
    hasBonsaiOrLarge,
    hasProvidedDetailAddress,
    minHours,
    maxHours
  };
}
