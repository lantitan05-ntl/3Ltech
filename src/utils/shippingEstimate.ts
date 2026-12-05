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

  const checkIsEnterpriseHardware = (p: PlantProduct) =>
    p.category === 'switch_enterprise' ||
    p.category === 'electronics_power' ||
    p.price >= 22000000;

  const hasEnterpriseHardware = params.product
    ? checkIsEnterpriseHardware(params.product)
    : Boolean(params.items?.some((item) => checkIsEnterpriseHardware(item.product)));

  const hasProvidedDetailAddress = addressRaw.length >= 5;

  let zoneLabel = 'Tuyến Toàn Quốc';
  let minDays = 2;
  let maxDays = 4;
  let sameDay = false;
  let minHours = 48;
  let maxHours = 96;
  let methodLabel = 'Chuyển phát nhanh bảo hiểm niêm phong chống tĩnh điện ESD & xốp EPE';

  // Detect Hải Phòng hub (An Dương / An Phong & inner HP districts) vs outer HP
  if (
    fullText.includes('hải phòng') ||
    fullText.includes('hai phong') ||
    fullText.includes('an dương') ||
    fullText.includes('an phong') ||
    fullText.includes('cn7') ||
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
      fullText.includes('dương kinh');

    sameDay = true;
    if (isOuterHP) {
      zoneLabel = 'Ngoại thành TP. Hải Phòng';
      minHours = hasEnterpriseHardware ? 3 : 2;
      maxHours = hasEnterpriseHardware ? 6 : 5;
      methodLabel = 'Kỹ thuật viên 3L Tech giao tận nơi & hỗ trợ cấu hình trong ngày';
    } else {
      zoneLabel = 'An Dương (P. An Phong) & Nội thành Hải Phòng';
      minHours = hasEnterpriseHardware ? 2 : 1;
      maxHours = hasEnterpriseHardware ? 4 : 3;
      methodLabel = 'Giao hỏa tốc trực tiếp từ Showroom KCN An Dương, P. An Phong';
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
    minDays = 1;
    maxDays = 2;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Xe chuyển phát nhanh hỏa tốc Miền Bắc (hộp chống sốc ESD & bảo hiểm 100%)';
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
    minDays = 2;
    maxDays = 3;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Chuyển phát hàng không bảo hiểm thiết bị mạng & viễn thông';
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
    minDays = 2;
    maxDays = hasEnterpriseHardware ? 4 : 3;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Vận tải hàng không hỏa tốc Hải Phòng – TP.HCM có bảo hiểm giá trị cao';
  } else {
    zoneLabel = cityRaw && cityRaw !== 'Tỉnh khác' ? cityRaw : 'Các tỉnh / thành khác';
    minDays = hasEnterpriseHardware ? 3 : 2;
    maxDays = 4;
    minHours = minDays * 24;
    maxHours = maxDays * 24;
    methodLabel = 'Vận chuyển nhanh toàn quốc niêm phong seal & chống tĩnh điện ESD';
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
    ? hasEnterpriseHardware
      ? 'Kỹ thuật viên showroom KCN An Dương kiểm định 25 bước, niêm phong seal và hỗ trợ test cổng PoE/tốc độ mạng trực tiếp khi giao (đã gồm thời gian chuẩn bị).'
      : 'Giao nguyên hộp chính hãng bọc chống tĩnh điện ESD, kiểm tra số serial & tem bảo hành trước khi nhận.'
    : hasEnterpriseHardware
    ? 'Bao gồm thùng chống sốc xốp EPE 3 lớp + túi chống tĩnh điện ESD, niêm phong chống va đập & bảo hiểm 100% giá trị thiết bị.'
    : 'Bọc xốp chống sốc đa lớp, túi chống tĩnh điện ESD và tem niêm phong kiểm định suốt hành trình.';

  return {
    zoneLabel,
    durationLabel,
    estimatedDateRange,
    methodLabel,
    packagingNote,
    hasBonsaiOrLarge: hasEnterpriseHardware,
    hasProvidedDetailAddress,
    minHours,
    maxHours
  };
}
