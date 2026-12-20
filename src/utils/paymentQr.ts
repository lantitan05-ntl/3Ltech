export const MERCHANT_INFO = {
  brand: '3L Tech',
  companyName: 'CÔNG TY TNHH CÔNG NGHỆ 3L TECH',
  merchantShortName: '3L TECH',
  taxCode: '0201988829',
  hotline: '1900 8829',
  email: 'cskh@3ltech.vn',
  address: 'Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng'
};

// Optional real receiver config via Vite env vars (leave blank to use safe structured payment QR)
const AGRIBANK_BIN = '970405';
const AGRIBANK_ACCOUNT_NO = (import.meta.env.VITE_AGRIBANK_ACCOUNT_NO || '').trim();
const AGRIBANK_ACCOUNT_NAME = (
  import.meta.env.VITE_AGRIBANK_ACCOUNT_NAME || MERCHANT_INFO.merchantShortName
).trim();
const MOMO_RECEIVER_PHONE = (import.meta.env.VITE_MOMO_RECEIVER_PHONE || '').trim();

function tlv(id: string, value: string): string {
  const len = String(value.length).padStart(2, '0');
  return `${id}${len}${value}`;
}

function crc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i += 1) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function buildVietQrPayload(params: {
  bankBin: string;
  accountNo: string;
  amount?: number;
  note: string;
}): string {
  const safeNote = params.note.replace(/[^A-Za-z0-9 ]/g, ' ').trim().slice(0, 25);
  const merchantAccount =
    tlv('00', 'A000000727') +
    tlv('01', tlv('00', params.bankBin) + tlv('01', params.accountNo)) +
    tlv('02', 'QRIBFTTA');

  const isDynamic = Boolean(params.amount && params.amount > 0);
  const base =
    tlv('00', '01') +
    tlv('01', isDynamic ? '12' : '11') +
    tlv('38', merchantAccount) +
    tlv('53', '704') +
    (isDynamic && params.amount ? tlv('54', String(Math.round(params.amount))) : '') +
    tlv('58', 'VN') +
    tlv('62', tlv('08', safeNote)) +
    '6304';

  return base + crc16Ccitt(base);
}

export function getMoMoQrMeta(options?: { orderId?: string; amount?: number }) {
  const orderId = options?.orderId || '3LTECH';
  const amount = options?.amount && options.amount > 0 ? Math.round(options.amount) : 0;
  const note = `3LTECH ${orderId}`;

  const value = MOMO_RECEIVER_PHONE
    ? `momo://pay?phone=${encodeURIComponent(MOMO_RECEIVER_PHONE)}${amount ? `&amount=${amount}` : ''}&note=${encodeURIComponent(note)}`
    : [
        'THANH TOAN MOMO - 3L TECH',
        `Don vi: ${MERCHANT_INFO.companyName}`,
        `Ma don: ${orderId}`,
        ...(amount > 0 ? [`So tien: ${amount.toLocaleString('vi-VN')} VND`] : []),
        `Noi dung: ${note}`,
        `Hotline: ${MERCHANT_INFO.hotline}`
      ].join('\n');

  return {
    value,
    receiverLabel: MOMO_RECEIVER_PHONE || 'Ví Doanh Nghiệp 3L Tech',
    isNativeGateway: Boolean(MOMO_RECEIVER_PHONE),
    note
  };
}

export function getAgribankQrMeta(options?: { orderId?: string; amount?: number }) {
  const orderId = options?.orderId || '3LTECH';
  const amount = options?.amount && options.amount > 0 ? Math.round(options.amount) : 0;
  const note = `3LTECH ${orderId}`;

  const value = AGRIBANK_ACCOUNT_NO
    ? buildVietQrPayload({
        bankBin: AGRIBANK_BIN,
        accountNo: AGRIBANK_ACCOUNT_NO,
        amount: amount || undefined,
        note
      })
    : [
        'THANH TOAN AGRIBANK - 3L TECH',
        `Don vi: ${MERCHANT_INFO.companyName}`,
        `MST: ${MERCHANT_INFO.taxCode}`,
        `Ngan hang: Agribank (NAPAS 970405)`,
        `Ma don: ${orderId}`,
        ...(amount > 0 ? [`So tien: ${amount.toLocaleString('vi-VN')} VND`] : []),
        `Noi dung: ${note}`,
        `Hotline: ${MERCHANT_INFO.hotline}`
      ].join('\n');

  return {
    value,
    accountLabel: AGRIBANK_ACCOUNT_NO || 'Đang cập nhật STK Agribank',
    accountName: AGRIBANK_ACCOUNT_NAME,
    isNativeGateway: Boolean(AGRIBANK_ACCOUNT_NO),
    note
  };
}
