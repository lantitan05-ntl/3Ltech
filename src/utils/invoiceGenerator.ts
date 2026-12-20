import { Order } from '../types';
import { formatDate, formatVND, numberToVietnameseWords } from './format';

export const SELLER_INVOICE_INFO = {
  companyName: 'CÔNG TY TNHH CÔNG NGHỆ 3L TECH',
  taxCode: '0201988829',
  address: 'Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng',
  hotline: '1900 8829',
  email: 'cskh@3ltech.vn',
  bankInfo: 'Ví MoMo · Ngân hàng Agribank (QR Pay / Napas 247)',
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
      methodLabel = 'Ví điện tử MoMo (Quét QR)';
      break;
    case 'agribank':
      methodLabel = 'Ngân hàng Agribank (Thẻ / QR Pay)';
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
    statusLabel = 'Đã thanh toán';
  } else if (
    order.paymentMethod === 'vnpay' ||
    order.paymentMethod === 'vietqr' ||
    order.paymentMethod === 'momo' ||
    order.paymentMethod === 'agribank'
  ) {
    statusLabel = 'Chờ xác nhận chuyển khoản';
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
          <td class="center muted">${idx + 1}</td>
          <td>
            <div class="item-name">${escapeHtml(item.product.name)}</div>
            ${variantLine}
            <div class="sub">Chính hãng · Bảo hành ${warranty}</div>
          </td>
          <td class="center muted">Chiếc/Bộ</td>
          <td class="center mono">${item.quantity}</td>
          <td class="right mono">${formatVND(unitPrice)}</td>
          <td class="right mono bold">${formatVND(lineTotal)}</td>
        </tr>`;
    })
    .join('');

  const companyVatHtml =
    order.customer.wantVatInvoice && (order.customer.companyName || order.customer.taxCode)
      ? `
        <div class="vat-block">
          ${order.customer.companyName ? `<div><span>Đơn vị VAT:</span> <strong>${escapeHtml(order.customer.companyName)}</strong></div>` : ''}
          ${order.customer.taxCode ? `<div><span>MST:</span> <strong class="mono">${escapeHtml(order.customer.taxCode)}</strong></div>` : ''}
          ${order.customer.companyAddress ? `<div><span>ĐC hóa đơn:</span> ${escapeHtml(order.customer.companyAddress)}</div>` : ''}
        </div>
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
      background: #F1F5F9;
      margin: 0;
      padding: 28px 16px;
      line-height: 1.5;
    }
    .print-bar { max-width: 790px; margin: 0 auto 14px; text-align: right; }
    .print-btn {
      padding: 9px 18px;
      background: #0B1F3A;
      color: #fff;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
    }
    .sheet {
      max-width: 790px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #CBD5E1;
      border-top: 5px solid #0B1F3A;
      border-radius: 8px;
      padding: 36px 40px;
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
      padding-bottom: 20px;
      border-bottom: 1px solid #E2E8F0;
      margin-bottom: 22px;
    }
    .brand-mark {
      font-size: 20px;
      font-weight: 700;
      color: #0B1F3A;
      letter-spacing: -0.3px;
      margin: 0 0 6px;
    }
    .brand-mark em { color: #1D4ED8; font-weight: 400; }
    .company-name { font-size: 13px; font-weight: 700; color: #0F172A; margin-bottom: 3px; }
    .meta { font-size: 12.5px; color: #475569; line-height: 1.55; }
    .invoice-box { text-align: right; min-width: 220px; }
    .invoice-title {
      font-size: 19px;
      font-weight: 700;
      color: #0B1F3A;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      margin: 0;
    }
    .invoice-sub { font-size: 11.5px; color: #64748B; margin: 2px 0 10px; }
    .invoice-meta { font-size: 12.5px; color: #334155; line-height: 1.6; }
    .info-grid {
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 24px;
      padding-bottom: 20px;
      border-bottom: 1px solid #E2E8F0;
      margin-bottom: 22px;
      font-size: 12.5px;
    }
    .info-col h4 {
      margin: 0 0 8px;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #1D4ED8;
    }
    .info-row { margin-bottom: 3px; color: #334155; }
    .info-row span { color: #64748B; }
    .vat-block {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px dashed #CBD5E1;
      color: #0F172A;
    }
    .status-text {
      color: ${order.paymentStatus === 'paid' ? '#047857' : '#1D4ED8'};
      font-weight: 700;
    }
    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 12.5px; }
    th {
      background: #F8FAFC;
      color: #0B1F3A;
      padding: 10px;
      text-align: left;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-top: 1.5px solid #0B1F3A;
      border-bottom: 1px solid #CBD5E1;
    }
    td { border-bottom: 1px solid #E2E8F0; padding: 11px 10px; vertical-align: top; }
    .center { text-align: center; }
    .right { text-align: right; }
    .muted { color: #64748B; }
    .mono { font-variant-numeric: tabular-nums; }
    .bold { font-weight: 700; }
    .item-name { font-weight: 700; color: #0F172A; }
    .sub { font-size: 11px; color: #64748B; margin-top: 2px; }
    .bottom-grid {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      margin-bottom: 16px;
    }
    .note-box { max-width: 310px; font-size: 11.5px; color: #64748B; line-height: 1.55; }
    .note-box strong { color: #0F172A; }
    .summary { width: 320px; font-size: 12.5px; }
    .summary-row { display: flex; justify-content: space-between; padding: 3px 0; color: #475569; }
    .summary-divider { border-top: 1px dashed #CBD5E1; margin: 6px 0; }
    .summary-total {
      display: flex;
      justify-content: space-between;
      border-top: 2px solid #0B1F3A;
      margin-top: 6px;
      padding-top: 8px;
      font-size: 15px;
      font-weight: 700;
      color: #0B1F3A;
    }
    .words {
      padding: 10px 14px;
      background: #F8FAFC;
      border-left: 3px solid #1D4ED8;
      font-size: 12.5px;
      color: #334155;
      margin-bottom: 24px;
    }
    .signatures {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      padding-top: 18px;
      border-top: 1px solid #E2E8F0;
      text-align: center;
      font-size: 12.5px;
    }
    .stamp {
      display: inline-block;
      margin-top: 10px;
      padding: 7px 14px;
      border: 1.5px solid #1D4ED8;
      border-radius: 6px;
      color: #1D4ED8;
      font-weight: 700;
      font-size: 11px;
      letter-spacing: 0.4px;
      background: #EFF6FF;
    }
    .footer-line {
      margin-top: 24px;
      text-align: center;
      font-size: 11px;
      color: #94A3B8;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { border: none; border-top: 4px solid #0B1F3A; border-radius: 0; box-shadow: none; padding: 18px 20px; }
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
        <div class="brand-mark">3L <em>Tech</em></div>
        <div class="company-name">${escapeHtml(SELLER_INVOICE_INFO.companyName)}</div>
        <div class="meta">MST: <strong class="mono">${SELLER_INVOICE_INFO.taxCode}</strong></div>
        <div class="meta">${escapeHtml(SELLER_INVOICE_INFO.address)}</div>
        <div class="meta">Hotline: ${SELLER_INVOICE_INFO.hotline} · ${SELLER_INVOICE_INFO.email}</div>
      </div>
      <div class="invoice-box">
        <h1 class="invoice-title">Hóa Đơn Bán Hàng</h1>
        <div class="invoice-sub">Hóa đơn điện tử · Kiêm phiếu bảo hành</div>
        <div class="invoice-meta">
          <div>Số HĐ: <strong class="mono">${escapeHtml(invoiceNo)}</strong> · Ký hiệu: <strong class="mono">${SELLER_INVOICE_INFO.serialPrefix}</strong></div>
          <div>Mã đơn: <strong class="mono">${escapeHtml(order.id)}</strong></div>
          <div>Ngày lập: ${escapeHtml(formatDate(order.createdAt))}</div>
        </div>
      </div>
    </div>

    <div class="info-grid">
      <div class="info-col">
        <h4>Thông tin người mua</h4>
        <div class="info-row"><span>Khách hàng:</span> <strong>${escapeHtml(order.customer.fullName)}</strong></div>
        <div class="info-row"><span>Điện thoại:</span> <span class="mono">${escapeHtml(order.customer.phone)}</span></div>
        ${order.customer.email ? `<div class="info-row"><span>Email:</span> ${escapeHtml(order.customer.email)}</div>` : ''}
        <div class="info-row"><span>Địa chỉ:</span> ${escapeHtml(buyerAddress)}</div>
        ${companyVatHtml}
      </div>
      <div class="info-col">
        <h4>Thông tin thanh toán</h4>
        <div class="info-row"><span>Phương thức:</span> <strong>${escapeHtml(methodLabel)}</strong></div>
        <div class="info-row"><span>Trạng thái:</span> <span class="status-text">${escapeHtml(statusLabel)}</span></div>
        ${
          order.gatewayTransactionId
            ? `<div class="info-row"><span>Mã tham chiếu:</span> <strong class="mono">${escapeHtml(order.gatewayTransactionId)}</strong></div>`
            : ''
        }
        <div class="info-row"><span>Đơn vị tiền:</span> VNĐ (Đã gồm VAT 10%)</div>
        ${order.customer.note ? `<div class="info-row"><span>Ghi chú:</span> <em>${escapeHtml(order.customer.note)}</em></div>` : ''}
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th class="center" style="width:42px;">STT</th>
          <th>Tên hàng hóa, dịch vụ</th>
          <th class="center" style="width:78px;">ĐVT</th>
          <th class="center" style="width:48px;">SL</th>
          <th class="right" style="width:118px;">Đơn giá</th>
          <th class="right" style="width:128px;">Thành tiền</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="bottom-grid">
      <div class="note-box">
        <strong>Chứng nhận bảo hành điện tử</strong><br/>
        Hóa đơn có giá trị làm phiếu bảo hành theo số Serial thiết bị chính hãng.<br/>
        Hỗ trợ đối soát &amp; kỹ thuật: <strong>${SELLER_INVOICE_INFO.hotline}</strong>
      </div>
      <div class="summary">
        <div class="summary-row"><span>Tạm tính tiền hàng</span><span class="mono">${formatVND(order.subtotal)}</span></div>
        ${
          order.discount > 0
            ? `<div class="summary-row"><span>Chiết khấu (${escapeHtml(order.appliedCoupon || 'Voucher')})</span><span class="mono">-${formatVND(order.discount)}</span></div>`
            : ''
        }
        <div class="summary-row"><span>Phí vận chuyển &amp; ESD</span><span class="mono">${order.shippingFee === 0 ? 'Miễn phí' : formatVND(order.shippingFee)}</span></div>
        <div class="summary-divider"></div>
        <div class="summary-row muted"><span>Trước thuế (tham khảo)</span><span class="mono">${formatVND(preTax)}</span></div>
        <div class="summary-row muted"><span>Thuế GTGT 10% (đã gồm)</span><span class="mono">${formatVND(vatAmount)}</span></div>
        <div class="summary-total"><span>Tổng thanh toán</span><span class="mono">${formatVND(order.total)}</span></div>
      </div>
    </div>

    <div class="words">
      <strong>Bằng chữ:</strong> <em>${escapeHtml(totalInWords)}</em>
    </div>

    <div class="signatures">
      <div>
        <strong>Người mua hàng</strong>
        <div class="sub">(Xác nhận đơn hàng trực tuyến)</div>
        <div style="margin-top:26px; font-weight:700; color:#0B1F3A;">${escapeHtml(order.customer.fullName)}</div>
      </div>
      <div>
        <strong>Đơn vị phát hành hóa đơn</strong>
        <div class="sub">(Ký điện tử bởi 3L Tech)</div>
        <div class="stamp">ĐÃ XÁC NHẬN ĐIỆN TỬ<br/>${escapeHtml(SELLER_INVOICE_INFO.companyName)}<br/>MST: ${SELLER_INVOICE_INFO.taxCode}</div>
      </div>
    </div>

    <div class="footer-line">
      Cảm ơn quý khách đã tin chọn 3L Tech · ${escapeHtml(SELLER_INVOICE_INFO.address)}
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
