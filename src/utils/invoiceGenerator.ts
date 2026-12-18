import { Order } from '../types';
import { formatDate, formatVND, numberToVietnameseWords } from './format';

export const SELLER_INVOICE_INFO = {
  companyName: 'CÔNG TY TNHH CÔNG NGHỆ 3L TECH',
  taxCode: '0201988829',
  address: 'Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng',
  hotline: '1900 8829',
  email: 'cskh@3ltech.vn',
  bankInfo: 'Vietcombank (VCB) · STK: 1029384756 · CONG TY TNHH 3L TECH',
  serialPrefix: '1C26TLL'
};

export function resolveInvoiceNumber(order: Order): string {
  if (order.invoiceNumber) return order.invoiceNumber;
  const year = new Date(order.createdAt).getFullYear() || 2026;
  const numericPart = order.id.replace(/[^0-9]/g, '') || '10001';
  return `HD-${year}-${numericPart}`;
}

export function getInvoicePaymentStatusLabel(order: Order): {
  methodLabel: string;
  statusLabel: string;
} {
  let methodLabel = 'Thanh toán khi nhận hàng (COD)';
  switch (order.paymentMethod) {
    case 'vnpay':
      methodLabel = 'Cổng thanh toán VNPAY-QR';
      break;
    case 'vietqr':
      methodLabel = 'Chuyển khoản VietQR 24/7';
      break;
    case 'momo':
      methodLabel = 'Ví điện tử MoMo';
      break;
    case 'card':
      methodLabel = 'Thẻ Quốc tế Visa / MasterCard';
      break;
    case 'cod':
    default:
      methodLabel = 'Thanh toán khi nhận hàng (COD)';
      break;
  }

  let statusLabel = 'Thanh toán khi nhận hàng';
  if (order.paymentStatus === 'paid') {
    statusLabel = order.webhookVerified
      ? 'Đã thanh toán (Xác thực Webhook)'
      : 'Đã thanh toán';
  } else if (
    order.paymentMethod === 'vnpay' ||
    order.paymentMethod === 'vietqr' ||
    order.paymentMethod === 'momo'
  ) {
    statusLabel = 'Chờ Webhook xác nhận chuyển khoản';
  }

  return {
    methodLabel,
    statusLabel
  };
}

export function computeVatBreakdown(total: number) {
  const preTax = Math.round(total / 1.1);
  const vatAmount = Math.max(0, total - preTax);
  return { preTax, vatAmount };
}

function escapeHtml(value: string | undefined): string {
  if (!value) return '';
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function downloadOrderInvoiceHtml(order: Order): void {
  const invoiceNo = resolveInvoiceNumber(order);
  const { methodLabel, statusLabel } = getInvoicePaymentStatusLabel(order);
  const { preTax, vatAmount } = computeVatBreakdown(order.total);
  const totalInWords = numberToVietnameseWords(order.total);
  const buyerAddress = [order.customer.address, order.customer.district, order.customer.city]
    .filter(Boolean)
    .join(', ');

  const rowsHtml = order.items
    .map((item, idx) => {
      const unitPrice = item.product.price + (item.selectedPotVariant?.extraPrice || 0);
      const lineTotal = unitPrice * item.quantity;
      const warranty = item.product.category === 'smartphone' ? '12–24 tháng' : '24–36 tháng';
      const variantLine = item.selectedPotVariant
        ? `<div class="sub">${escapeHtml(item.selectedPotVariant.name)}</div>`
        : '';
      return `
        <tr>
          <td class="center">${idx + 1}</td>
          <td>
            <div class="item-name">${escapeHtml(item.product.name)}</div>
            ${variantLine}
            <div class="sub">Bảo hành chính hãng: ${warranty}</div>
          </td>
          <td class="center">Chiếc/Bộ</td>
          <td class="center">${item.quantity}</td>
          <td class="right mono">${formatVND(unitPrice)}</td>
          <td class="right mono bold">${formatVND(lineTotal)}</td>
        </tr>`;
    })
    .join('');

  const companyVatHtml =
    order.customer.wantVatInvoice && (order.customer.companyName || order.customer.taxCode)
      ? `
        <div><strong>Đơn vị mua hàng:</strong> ${escapeHtml(order.customer.companyName)}</div>
        <div><strong>Mã số thuế (MST):</strong> ${escapeHtml(order.customer.taxCode)}</div>
        ${
          order.customer.companyAddress
            ? `<div><strong>Địa chỉ xuất hóa đơn:</strong> ${escapeHtml(order.customer.companyAddress)}</div>`
            : ''
        }
      `
      : '';

  const html = `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Hóa Đơn ${escapeHtml(invoiceNo)} - 3L Tech</title>
  <style>
    * { box-sizing: border-box; }
    body {
      font-family: "Times New Roman", Times, serif;
      color: #0F172A;
      background: #f1f5f9;
      margin: 0;
      padding: 24px;
      line-height: 1.45;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      padding: 32px 36px;
      box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
    }
    .header {
      display: flex;
      justify-content: space-between;
      gap: 20px;
      border-bottom: 2px solid #0B1F3A;
      padding-bottom: 16px;
      margin-bottom: 18px;
    }
    .seller-title { font-size: 18px; font-weight: 700; color: #0B1F3A; margin: 0 0 4px; }
    .meta { font-size: 13px; color: #334155; }
    .invoice-title-box { text-align: right; }
    .invoice-title { font-size: 20px; font-weight: 700; color: #1d4ed8; margin: 0; text-transform: uppercase; }
    .invoice-sub { font-size: 12px; color: #475569; margin-top: 2px; }
    .info-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 16px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      padding: 14px 16px;
      margin-bottom: 18px;
      font-size: 13px;
    }
    table { width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 13px; }
    th {
      background: #0B1F3A;
      color: #ffffff;
      padding: 9px 10px;
      text-align: left;
      font-size: 12px;
      text-transform: uppercase;
    }
    td { border-bottom: 1px solid #e2e8f0; padding: 9px 10px; vertical-align: top; }
    .center { text-align: center; }
    .right { text-align: right; }
    .mono { font-variant-numeric: tabular-nums; }
    .bold { font-weight: 700; }
    .item-name { font-weight: 700; color: #0F172A; }
    .sub { font-size: 11.5px; color: #64748b; margin-top: 2px; }
    .summary {
      margin-left: auto;
      width: 340px;
      font-size: 13px;
      border-top: 1px solid #cbd5e1;
      padding-top: 10px;
    }
    .summary-row { display: flex; justify-content: space-between; padding: 3px 0; }
    .summary-total {
      display: flex;
      justify-content: space-between;
      border-top: 2px solid #0B1F3A;
      margin-top: 6px;
      padding-top: 8px;
      font-size: 16px;
      font-weight: 700;
      color: #0B1F3A;
    }
    .words {
      margin: 12px 0 20px;
      padding: 10px 14px;
      background: #eff6ff;
      border: 1px solid #bfdbfe;
      font-size: 13px;
    }
    .signatures {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      margin-top: 28px;
      text-align: center;
      font-size: 13px;
    }
    .stamp {
      display: inline-block;
      margin-top: 12px;
      padding: 8px 14px;
      border: 2px solid #1d4ed8;
      color: #1d4ed8;
      font-weight: 700;
      font-size: 12px;
      letter-spacing: 0.4px;
      background: #eff6ff;
    }
    .print-bar { max-width: 820px; margin: 0 auto 14px; text-align: right; }
    .print-btn {
      padding: 8px 16px;
      background: #1d4ed8;
      color: #fff;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-family: inherit;
      font-weight: 700;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { border: none; box-shadow: none; padding: 12px; }
      .print-bar { display: none; }
    }
  </style>
</head>
<body>
  <div class="print-bar">
    <button class="print-btn" onclick="window.print()">In / Lưu PDF Hóa Đơn</button>
  </div>
  <div class="sheet">
    <div class="header">
      <div>
        <h1 class="seller-title">${escapeHtml(SELLER_INVOICE_INFO.companyName)}</h1>
        <div class="meta">Mã số thuế: <strong>${SELLER_INVOICE_INFO.taxCode}</strong></div>
        <div class="meta">Địa chỉ: ${escapeHtml(SELLER_INVOICE_INFO.address)}</div>
        <div class="meta">Hotline: ${SELLER_INVOICE_INFO.hotline} · Email: ${SELLER_INVOICE_INFO.email}</div>
      </div>
      <div class="invoice-title-box">
        <div class="invoice-title">Hóa Đơn Bán Hàng</div>
        <div class="invoice-sub">(Bản thể hiện hóa đơn điện tử · Kiêm phiếu bảo hành)</div>
        <div class="meta" style="margin-top:6px;">
          <div>Ký hiệu: <strong>${SELLER_INVOICE_INFO.serialPrefix}</strong> · Số: <strong>${escapeHtml(invoiceNo)}</strong></div>
          <div>Mã đơn hàng: <strong>${escapeHtml(order.id)}</strong></div>
          <div>Ngày lập: ${escapeHtml(formatDate(order.createdAt))}</div>
        </div>
      </div>
    </div>

    <div class="info-grid">
      <div>
        <div><strong>Khách hàng / Người nhận:</strong> ${escapeHtml(order.customer.fullName)}</div>
        <div><strong>Điện thoại:</strong> ${escapeHtml(order.customer.phone)}</div>
        ${order.customer.email ? `<div><strong>Email:</strong> ${escapeHtml(order.customer.email)}</div>` : ''}
        <div><strong>Địa chỉ giao hàng:</strong> ${escapeHtml(buyerAddress)}</div>
        ${companyVatHtml}
      </div>
      <div>
        <div><strong>Hình thức thanh toán:</strong> ${escapeHtml(methodLabel)}</div>
        <div><strong>Trạng thái thanh toán:</strong> ${escapeHtml(statusLabel)}</div>
        ${
          order.gatewayTransactionId
            ? `<div><strong>Mã giao dịch (Webhook):</strong> ${escapeHtml(order.gatewayTransactionId)}</div>`
            : ''
        }
        <div><strong>Đơn vị tiền tệ:</strong> VNĐ (Đã bao gồm VAT 10%)</div>
        ${order.customer.note ? `<div><strong>Ghi chú:</strong> ${escapeHtml(order.customer.note)}</div>` : ''}
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th class="center" style="width:44px;">STT</th>
          <th>Tên hàng hóa, dịch vụ</th>
          <th class="center" style="width:78px;">ĐVT</th>
          <th class="center" style="width:52px;">SL</th>
          <th class="right" style="width:120px;">Đơn giá</th>
          <th class="right" style="width:130px;">Thành tiền</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="summary">
      <div class="summary-row"><span>Tạm tính tiền hàng:</span><span class="mono">${formatVND(order.subtotal)}</span></div>
      ${
        order.discount > 0
          ? `<div class="summary-row"><span>Chiết khấu (${escapeHtml(order.appliedCoupon || 'Voucher')}):</span><span class="mono">-${formatVND(order.discount)}</span></div>`
          : ''
      }
      <div class="summary-row"><span>Phí vận chuyển & bảo hiểm ESD:</span><span class="mono">${order.shippingFee === 0 ? 'Miễn phí' : formatVND(order.shippingFee)}</span></div>
      <div class="summary-row"><span>Giá trị trước thuế (tham khảo):</span><span class="mono">${formatVND(preTax)}</span></div>
      <div class="summary-row"><span>Thuế GTGT 10% (đã bao gồm):</span><span class="mono">${formatVND(vatAmount)}</span></div>
      <div class="summary-total"><span>Tổng cộng thanh toán:</span><span class="mono">${formatVND(order.total)}</span></div>
    </div>

    <div class="words">
      <strong>Số tiền viết bằng chữ:</strong> <em>${escapeHtml(totalInWords)}</em>
    </div>

    <div class="signatures">
      <div>
        <strong>Người mua hàng</strong>
        <div class="sub">(Ký, ghi rõ họ tên hoặc xác nhận khi nhận hàng)</div>
        <div style="margin-top:26px; font-weight:700;">${escapeHtml(order.customer.fullName)}</div>
      </div>
      <div>
        <strong>Người bán hàng (Đơn vị phát hành)</strong>
        <div class="sub">(Ký điện tử bởi 3L Tech)</div>
        <div class="stamp">ĐÃ XÁC NHẬN ĐIỆN TỬ<br/>${escapeHtml(SELLER_INVOICE_INFO.companyName)}<br/>MST: ${SELLER_INVOICE_INFO.taxCode}</div>
      </div>
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Hoa-Don-${invoiceNo}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
