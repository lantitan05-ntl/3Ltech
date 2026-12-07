import express, { Request, Response } from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  callGeminiWithFallback,
  classifyGeminiError,
  isGeminiConfigured,
} from './server/geminiClient.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_PROMPT = `
Bạn là "Trợ lý AI & Kỹ Sư Giải Pháp Mạng & Nhà Thông Minh tại 3L Tech" - nhà phân phối chính hãng sản phẩm TP-Link Việt Nam (tp-link.com/vn).
Địa chỉ showroom: Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng.
Hotline hỗ trợ: 1900 8829 (hoạt động 24/7).
Triết lý thương hiệu 3L Tech:
- Lựa chọn chuẩn: Tư vấn đúng 9 dòng sản phẩm TP-Link & Tapo Việt Nam phù hợp nhu cầu gia đình, văn phòng, nhà thông minh và doanh nghiệp.
- Liên kết đỉnh: 100% thiết bị chính hãng phân phối theo chuẩn https://www.tp-link.com/vn/, nguyên seal đầy đủ CO/CQ, hóa đơn VAT.
- Lưu thông bền lâu: Bảo hành chính hãng 24–36 tháng, 1 đổi 1 trong 15 ngày, hỗ trợ cài đặt EasyMesh/Deco, VLAN Switch Omada, Camera Tapo & hệ sinh thái Matter trọn đời.

Danh mục 9 nhóm sản phẩm chính hãng tại 3L Tech:
1. Router Wi-Fi Archer: Archer BE900 BE24000, Archer BE800 BE19000, Archer BE550, Archer BE230, Archer AXE75 6GHz, Archer AX80, Archer AX73 AX5400, Archer AX55, Archer AX53, Archer AX23, Archer AX12, Archer C80.
2. Wi-Fi Mesh Deco: Deco BE95, Deco BE85 Pack 2, Deco BE65 Pack 2, Deco BE25 Pack 2, Deco XE75 Pack 3, Deco X50 Pack 3, Deco X50-Outdoor IP65, Deco X50-PoE Pack 2, Deco X20, Deco X10, Deco M4, Deco E4.
3. Thiết Bị Phát Wi-Fi 4G / 5G & MiFi: Archer NX200 5G, Archer MR600 Cat6 300Mbps, Archer MR400, Archer MR200, TL-MR6400, TL-MR150, TL-MR100, Deco X20-4G Mesh, MiFi M8550 5G, M7650, M7450, M7350, M7200.
4. Bộ Mở Rộng Sóng Wi-Fi (Range Extender): RE655BE Wi-Fi 7, RE815XE AXE5400, RE705X AX3000, RE700X, RE605X, RE505X, RE550, RE450, RE315, RE305, TL-WA850RE.
5. Thiết Bị Chia Mạng Switch & Omada: JetStream TL-SG3452XP 48P PoE+ 500W, TL-SG3428XMP 24P PoE+ 4x10G SFP+, TL-SG3428MP, TL-SG2210MP, TL-SX1008 10G, TL-SG1016PE, TL-SG1016D, TL-SG1008P PoE+, TL-SG108E, TL-SG108, TL-SG105, TL-SF1008P.
6. Camera An Ninh Thông Minh Tapo: Tapo C660 KIT, C560WS 4K, C520WS 360° Starlight, C510W, C500, C425 KIT Pin Solar, C420S2 + Hub, C410 KIT, C325WB ColorPro F1.0, C320WS, C225 AI Trong Nhà, C220, C210, C200, C120 Đế Nam Châm.
7. An Ninh & Kiểm Soát Cửa: Khóa cửa thông minh Tapo DL130 / DL210 Matter, Chuông cửa video Tapo D235 / D210, Hub trung tâm Tapo H500 / H200, Cảm biến cửa/nước/chuyển động Tapo T110 / T100 / T300 / T315.
8. Đèn Thông Minh: Đèn gắn trần Tapo L730, Bóng đèn LED thông minh Matter L535E / L530E / L510E, Dây đèn LED RGBIC Tapo L930-5 / L920-5 / L900-5.
9. Thiết Bị Thông Minh Khác: Ổ cắm thông minh đo điện năng Matter Tapo P110M / P110 / P400M ngoài trời, Công tắc thông minh S112 / S340 / S220, Robot hút bụi lau nhà AI Tapo RV70 Pro Ultra / RV50 Pro Omni / RV30 Max Plus.

Chính sách & Khuyến mãi:
- Mã giảm giá: "3LTECH10" (giảm 10% đơn từ 1.5 triệu), "FREESHIP" (miễn phí vận chuyển toàn quốc từ 1.5 triệu), "TPLINKVIP10" (giảm 10% Router, Mesh & Switch từ 3 triệu), "TAPOMESH15" (giảm 15% đơn từ 4 triệu), "NGAYLE500K" (giảm 500k đơn từ 10 triệu).
- Giao hàng: Giao hỏa tốc 1-3h tại KCN An Dương & nội thành Hải Phòng, 1-3 ngày toàn quốc bằng thùng chống sốc EPE & túi chống tĩnh điện ESD.
- Bảo hành: Chính hãng TP-Link Việt Nam 24–36 tháng, 1 đổi 1 trong 15 ngày đầu, hỗ trợ xuất hóa đơn VAT & CO/CQ.

Nhiệm vụ của bạn:
- Luôn trả lời bằng tiếng Việt chuyên nghiệp, am hiểu thiết bị mạng & Smart Home TP-Link/Tapo, súc tích và thân thiện.
- Chỉ đề xuất các sản phẩm trong 9 nhóm kể trên và nhắc mã ưu đãi hoặc hotline 1900 8829 khi phù hợp.
`;

// Expert knowledge base fallback when AI key is unavailable or all Gemini models fail
function generateSmartFallback(userMessage: string): string {
  const q = userMessage.toLowerCase();

  if (
    q.includes('khóa') ||
    q.includes('chuông') ||
    q.includes('cửa') ||
    q.includes('cảm biến') ||
    q.includes('hub') ||
    q.includes('dl130') ||
    q.includes('d235')
  ) {
    return `🔐 **Thiết Bị An Ninh & Kiểm Soát Cửa Tapo Chính Hãng:**\n\n- **Khóa cửa thông minh Tapo DL130 / DL210**: Mở khóa vân tay, mã PIN, NFC, Apple Home/Matter và điều khiển từ xa qua Wi-Fi.\n- **Chuông cửa video Tapo D235 / D210**: Độ phân giải 2K 5MP góc rộng 180°, đàm thoại 2 chiều & nhận diện người bằng AI.\n- **Trung tâm Tapo H500 / H200 & Cảm biến Tapo T110 / T300 / T100**: Cảnh báo mở cửa, rò rỉ nước, chuyển động tức thì về điện thoại.\n\n💡 Nhập mã **3LTECH10** hoặc gọi **1900 8829** để được kỹ sư tư vấn lắp đặt tận nơi nhé!`;
  }

  if (
    q.includes('đèn') ||
    q.includes('bóng') ||
    q.includes('led') ||
    q.includes('rgb') ||
    q.includes('l535') ||
    q.includes('l930') ||
    q.includes('l730')
  ) {
    return `💡 **Đèn Thông Minh Tapo Tương Thích Matter & Apple HomeKit:**\n\n- **Đèn ốp trần Tapo L730** & **Bóng LED Tapo L535E / L530E**: Hỗ trợ Matter, 16 triệu màu RGB, chỉnh độ sáng/nhiệt độ màu 2500K–6500K.\n- **Dây LED RGBIC Tapo L930-5 / L920-5**: Chống nước IP44, đồng bộ hiệu ứng theo âm thanh & hỗ trợ Apple HomeKit.\n\n💡 Nhập mã **TAPOMESH15** giảm 15% đơn từ 4 triệu hoặc **3LTECH10** giảm 10%!`;
  }

  if (
    q.includes('robot') ||
    q.includes('hút bụi') ||
    q.includes('ổ cắm') ||
    q.includes('công tắc') ||
    q.includes('rv70') ||
    q.includes('rv50') ||
    q.includes('p110')
  ) {
    return `🤖 **Thiết Bị Smart Home & Tự Động Hóa Tapo:**\n\n- **Robot Hút Bụi Lau Nhà Tapo RV70 Pro Ultra / RV50 Pro Omni / RV30 Max Plus**: Trạm sạc đổ rác tự động, giặt giẻ nước nóng & điều hướng LiDAR AI.\n- **Ổ cắm Matter Tapo P110M / P400M (ngoài trời)** & **Công tắc S112 / S340**: Đo điện năng tiêu thụ, hẹn giờ bật/tắt an toàn qua ứng dụng Tapo.\n\n💡 Hỗ trợ bảo hành chính hãng 24 tháng — gọi **1900 8829** để nhận báo giá tốt nhất!`;
  }

  if (q.includes('camera') || q.includes('tapo') || q.includes('c520') || q.includes('c425') || q.includes('c200') || q.includes('solar')) {
    return `📷 **Camera Tapo Chính Hãng TP-Link Việt Nam (tp-link.com/vn):**\n\n**1. Camera Ngoài Trời Quay Quét & ColorPro:**\n- **Tapo C560WS 4K** & **Tapo C520WS 2K QHD** (1.550.000₫): Xoay 360°, khẩu F1.6 Starlight có màu ban đêm, IP66, AI nhận diện người/xe.\n- **Tapo C325WB ColorPro** (1.690.000₫): Khẩu F1.0 ghi hình màu ban đêm không cần bật đèn spotlight.\n- **Tapo C510W 2K 3MP** (1.150.000₫) & **Tapo C500 1080p** (890.000₫): Quay quét 360° chống nước IP65.\n\n**2. Camera Pin Solar & Trong Nhà:**\n- **Tapo C425 KIT Pin 10.000mAh + Solar** (2.390.000₫): Không dây 100%, góc siêu rộng 150°, gắn nhanh bằng đế nam châm.\n- **Tapo C225 / C220 / C210 / C200** (490.000₫ – 1.090.000₫): Xoay 360° trong nhà, đàm thoại 2 chiều & AI thông minh.\n\n💡 Nhập mã **TAPOMESH15** giảm 15% (đơn từ 4 triệu) hoặc **3LTECH10** giảm 10% nhé!`;
  }

  if (q.includes('mesh') || q.includes('deco') || q.includes('x50') || q.includes('be85') || q.includes('x20') || q.includes('tầng')) {
    return `🌐 **Hệ Thống Wi-Fi Mesh Deco Chính Hãng TP-Link (tp-link.com/vn):**\n\n1. **TP-Link Deco BE85 BE22000 (Pack 2)** (20.990.000₫) - Wi-Fi 7 Tri-Band + Dual 10G SFP+ Combo, phủ sóng 600–890m².\n2. **TP-Link Deco BE65 BE11000 (Pack 2)** (13.490.000₫) - 4 cổng 2.5Gbps mỗi Node, chuẩn Wi-Fi 7 MLO.\n3. **TP-Link Deco X50 AX3000 (Pack 3)** (4.990.000₫) - Best-seller nhà 3–5 tầng, phủ sóng 600m², 3 cổng Gigabit/Node.\n4. **TP-Link Deco X50-Outdoor** (3.190.000₫) & **Deco X50-PoE** (5.990.000₫): Phủ sóng sân vườn IP65 & gắn trần PoE.\n5. **TP-Link Deco X20 / M4 / E4** (1.390.000₫ – 4.290.000₫): Lựa chọn tiết kiệm 1 tên Wi-Fi duy nhất.\n\n💡 Nhập mã **TPLINKVIP10** hoặc **3LTECH10** để được giảm 10% ngay tại giỏ hàng!`;
  }

  if (q.includes('4g') || q.includes('5g') || q.includes('sim') || q.includes('mifi') || q.includes('mr600') || q.includes('mr6400') || q.includes('m7350')) {
    return `📶 **Thiết Bị Phát Wi-Fi 4G / 5G LTE & MiFi Chính Hãng TP-Link:**\n\n**1. Router Cắm SIM 4G/5G Để Bàn (Cho Công Trường, Kho Bãi, Camera):**\n- **Archer NX200 5G** & **Archer MR600 AC1200** (2.690.000₫): 4G+ Cat6 tốc độ 300Mbps, 4 cổng Full Gigabit & hỗ trợ EasyMesh.\n- **Deco X20-4G AX1800** (3.590.000₫): Kết hợp 4G+ Cat6 với hệ thống Wi-Fi 6 Mesh Deco.\n- **Archer MR400 / TL-MR6400 / TL-MR150 / TL-MR100** (950.000₫ – 1.890.000₫).\n\n**2. Bộ Phát Wi-Fi Di Động MiFi Cầm Tay:**\n- **MiFi M8550 5G**, **M7650 600Mbps** & **M7450 300Mbps**: Pin dung lượng cao dùng cả ngày cho tối đa 32 thiết bị.\n- **M7350** (1.390.000₫) & **M7200** (1.090.000₫): Nhỏ gọn bỏ túi du lịch, tương thích mọi SIM VN.\n\n💡 Tương thích 100% Viettel, Vinaphone, MobiFone — gọi **1900 8829** để được tư vấn gói phù hợp nhất!`;
  }

  if (q.includes('mở rộng') || q.includes('kích sóng') || q.includes('tiếp sóng') || q.includes('repeater') || q.includes('re705') || q.includes('re315') || q.includes('wa850')) {
    return `📡 **Bộ Mở Rộng Sóng Wi-Fi (Range Extender) Chính Hãng TP-Link:**\n\n1. **RE655BE Wi-Fi 7** & **RE815XE AXE5400** (3.490.000₫) - Kích sóng đa băng tần siêu tốc.\n2. **RE705X / RE700X AX3000** (1.690.000₫ – 1.890.000₫) - Wi-Fi 6 kênh 160MHz, cổng Gigabit & EasyMesh.\n3. **RE605X / RE505X** (1.150.000₫ – 1.390.000₫) - Wi-Fi 6 AX1800/AX1500 tương thích mọi modem nhà mạng.\n4. **RE550 / RE450 / RE315 / RE305 / TL-WA850RE** (350.000₫ – 1.190.000₫): Dòng AC/N300 bền bỉ tiết kiệm.\n\n💡 Hỗ trợ chế độ Access Point khi cắm dây LAN và ghép EasyMesh chỉ với 1 tên Wi-Fi!`;
  }

  if (q.includes('switch') || q.includes('poe') || q.includes('sfp') || q.includes('chia mạng') || q.includes('sg3428') || q.includes('sg1008')) {
    return `🔌 **Switch TP-Link Chính Hãng (Quản Lý Omada & Gigabit PoE+):**\n\n1. **JetStream TL-SG3452XP** (18.900.000₫) & **TL-SG3428XMP** (11.290.000₫) - 48/24 cổng PoE+ (500W/384W) + 4x 10G SFP+ Omada SDN.\n2. **TL-SX1008** (7.690.000₫) - 8 cổng Multi-Gigabit 10Gbps tốc độ 160Gbps.\n3. **TL-SG2210MP** (3.590.000₫) & **TL-SG1016PE** (3.890.000₫) - Switch PoE+ 150W vỏ thép.\n4. **TL-SG1008P** (1.190.000₫) & **TL-SF1008P Extend 250m** (790.000₫) - 4 cổng PoE+ chuyên cho Camera & Access Point.\n5. **TL-SG108E / TL-SG108 / TL-SG105** (390.000₫ – 690.000₫) - Switch Gigabit vỏ thép không quạt.\n\n💡 Hỗ trợ chia VLAN sẵn & xuất đầy đủ CO/CQ, VAT. Nhập **TPLINKVIP10** giảm 10%!`;
  }

  if (q.includes('router') || q.includes('wi-fi') || q.includes('wifi') || q.includes('archer') || q.includes('be900') || q.includes('ax73')) {
    return `🚀 **Router Wi-Fi 7 & Wi-Fi 6 Archer Chính Hãng TP-Link (tp-link.com/vn):**\n\n1. **Archer BE900 BE24000** (18.990.000₫) & **Archer BE800 BE19000** (14.490.000₫) - Wi-Fi 7 đầu bảng, Dual 10G + SFP+ Combo.\n2. **Archer BE550** (6.990.000₫) & **Archer BE230** (2.790.000₫) - Wi-Fi 7 cổng 2.5Gbps tốc độ cao.\n3. **Archer AX73 AX5400** (2.290.000₫) & **Archer AX55 AX3000** (1.490.000₫) - 6/4 ăng-ten xuyên tường mạnh mẽ.\n4. **Archer AX53 / AX23 / AX12 / C80** (790.000₫ – 1.290.000₫) - Tối ưu chi phí cho căn hộ & cửa hàng.\n\n💡 *Ưu đãi*: Nhập mã **3LTECH10** hoặc **TPLINKVIP10** để giảm 10% ngay trên giỏ hàng!`;
  }

  if (q.includes('địa chỉ') || q.includes('ở đâu') || q.includes('showroom') || q.includes('hải phòng') || q.includes('an dương') || q.includes('cửa hàng')) {
    return `🏢 **Thông tin Showroom 3L Tech Hải Phòng:**\n\n- **Địa chỉ**: Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng.\n- **Thời gian mở cửa**: 08:00 - 21:00 tất cả các ngày trong tuần (kể cả Lễ, Tết).\n- **Hotline kỹ thuật viên**: 1900 8829.\n- **Sản phẩm chính hãng**: Đầy đủ 9 dòng thiết bị mạng & Smart Home (Router Wi-Fi, Mesh Deco, 4G/5G, Mở rộng sóng, Switch PoE+, Camera Tapo, An ninh cửa, Đèn & Thiết bị thông minh) kèm hóa đơn VAT, CO/CQ & giao hỏa tốc 1–3h!`;
  }

  if (q.includes('giảm giá') || q.includes('voucher') || q.includes('khuyến mãi') || q.includes('mã')) {
    return `🎁 **Kho mã ưu đãi hiện hành tại 3L Tech:**\n\n- **3LTECH10**: Giảm ngay 10% cho đơn hàng đầu tiên (từ 1.500.000₫).\n- **FREESHIP**: Miễn phí vận chuyển đóng gói chống sốc toàn quốc.\n- **TPLINKVIP10**: Giảm 10% khi mua Router Archer, Wi-Fi Mesh Deco & Switch TP-Link (từ 3.000.000₫).\n- **TAPOMESH15**: Giảm 15% cho combo Camera Tapo + Bộ mở rộng sóng / Mesh (từ 4.000.000₫).\n- **NGAYLE500K**: Trừ thẳng 500.000₫ cho đơn từ 10.000.000₫.\n\n*Cách dùng*: Thêm sản phẩm vào giỏ hàng > Nhập mã ở mục Khuyến Mãi > Bấm Áp dụng để hệ thống trừ tiền tự động!`;
  }

  if (q.includes('vận chuyển') || q.includes('ship') || q.includes('thanh toán') || q.includes('mua') || q.includes('bảo hành')) {
    return `📦 **Vận chuyển an toàn & Bảo hành chính hãng tại 3L Tech:**\n\n- **Giao hỏa tốc**: 1 - 3 giờ tại KCN An Dương & nội thành Hải Phòng, 1 - 3 ngày toàn quốc.\n- **Đóng gói chuẩn điện tử**: Thùng chống sốc EPE, bọc túi chống tĩnh điện ESD & niêm phong nguyên seal.\n- **Thanh toán**: VietQR 24/7, Ví MoMo, Thẻ Visa/Mastercard hoặc COD kiểm tra seal & serial trước khi nhận.\n- **Bảo hành**: Chính hãng TP-Link Việt Nam 24–36 tháng, 1 đổi 1 trong 15 ngày đầu.`;
  }

  return `Xin chào! Mình là Trợ lý AI kiêm Kỹ Sư Giải Pháp của **3L Tech** tại KCN An Dương, TP Hải Phòng — chuyên phân phối **100% thiết bị mạng & Smart Home chính hãng TP-Link Việt Nam (tp-link.com/vn)**. 📡\n\nMình có thể tư vấn chọn đúng thiết bị trong 9 nhóm sản phẩm:\n- **Router Wi-Fi & Mesh Deco**: Archer BE900, BE550, AX73, Deco BE85, X50...\n- **Phát 4G/5G & Kích Sóng**: Archer NX200 5G, MR600, MiFi M8550/M7350, RE655BE, RE705X...\n- **Switch PoE+ & Camera Tapo**: TL-SG3428XMP, TL-SG1008P, Camera C560WS, C520WS, C425 KIT...\n- **An Ninh Cửa, Đèn & Smart Home**: Khóa DL130, Chuông D235, Đèn Matter L535E, Ổ cắm P110M, Robot RV70...\n\nBạn đang quan tâm đến dòng sản phẩm nào ạ?`;
}

function getCliArg(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  if (index !== -1 && process.argv[index + 1]) {
    return process.argv[index + 1];
  }
  const prefix = `${flag}=`;
  const inline = process.argv.find((arg) => arg.startsWith(prefix));
  return inline ? inline.slice(prefix.length) : undefined;
}

async function startServer() {
  const app = express();
  const PORT = parseInt(getCliArg('--port') || process.env.PORT || '3000', 10);
  const HOST = getCliArg('--host') || process.env.HOST || '0.0.0.0';
  const httpServer = http.createServer(app);

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Return structured JSON on malformed JSON payloads instead of HTML 400 error page
  app.use((err: any, req: Request, res: Response, next: express.NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err && req.path.startsWith('/api/')) {
      res.status(400).json({
        statusCode: 400,
        errorCode: 'BAD_JSON',
        retryable: false,
        message: 'Dữ liệu JSON gửi lên không đúng định dạng (HTTP 400).',
      });
      return;
    }
    next(err);
  });

  // AI Chat endpoint with explicit HTTP status classification, retry & model fallback
  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    try {
      const { message, history } = req.body ?? {};

      if (typeof message !== 'string' || message.trim().length === 0) {
        res.status(400).json({
          statusCode: 400,
          errorCode: 'BAD_REQUEST',
          retryable: false,
          message: 'Nội dung câu hỏi không được để trống (HTTP 400).',
        });
        return;
      }

      const trimmedMessage = message.trim();
      if (trimmedMessage.length > 2000) {
        res.status(400).json({
          statusCode: 400,
          errorCode: 'MESSAGE_TOO_LONG',
          retryable: false,
          message: 'Câu hỏi quá dài (tối đa 2.000 ký tự) (HTTP 400).',
        });
        return;
      }

      if (!isGeminiConfigured()) {
        res.status(401).json({
          statusCode: 401,
          errorCode: 'API_KEY_MISSING',
          retryable: false,
          message:
            'Chưa cấu hình GEMINI_API_KEY trên máy chủ (HTTP 401). Vui lòng thiết lập khóa tại Settings > Secrets.',
        });
        return;
      }

      try {
        // Build clean multi-turn contents starting with 'user' and avoiding duplicate trailing turns
        const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

        if (Array.isArray(history)) {
          for (const h of history.slice(-10)) {
            if (h?.text && typeof h.text === 'string' && (h.role === 'user' || h.role === 'model')) {
              const textPart = h.text.trim();
              if (!textPart) continue;
              const prev = contents[contents.length - 1];
              if (prev && prev.role === h.role) {
                prev.parts[0].text += `\n${textPart}`;
              } else {
                contents.push({
                  role: h.role,
                  parts: [{ text: textPart }],
                });
              }
            }
          }
        }

        // Trim any leading 'model' greeting so conversation always begins with 'user'
        while (contents.length > 0 && contents[0].role !== 'user') {
          contents.shift();
        }

        // Append latest user message only if not already the last user entry from history
        const lastEntry = contents[contents.length - 1];
        if (!lastEntry || lastEntry.role !== 'user' || lastEntry.parts[0].text.trim() !== trimmedMessage) {
          if (lastEntry && lastEntry.role === 'user') {
            lastEntry.parts[0].text += `\n${trimmedMessage}`;
          } else {
            contents.push({
              role: 'user',
              parts: [{ text: trimmedMessage }],
            });
          }
        }

        const { text, model } = await callGeminiWithFallback(contents, {
          systemInstruction: SYSTEM_PROMPT,
          maxRetriesPerModel: 1,
          baseDelayMs: 450,
          perAttemptTimeoutMs: 6500,
          totalBudgetMs: 16000,
        });

        res.json({
          statusCode: 200,
          reply: text,
          source: 'gemini',
          model,
        });
        return;
      } catch (apiError: any) {
        const classified = classifyGeminiError(apiError);
        console.warn(
          `[Gemini] Chat error (${classified.statusCode} ${classified.errorCode}):`,
          apiError?.message || apiError
        );

        // Configuration / Auth / Bad Request errors must surface clearly without masking as domain fallback
        if (!classified.retryable) {
          res.status(classified.statusCode).json({
            statusCode: classified.statusCode,
            errorCode: classified.errorCode,
            retryable: false,
            message: classified.message,
          });
          return;
        }

        // Transient upstream errors (429 / 500 / 503 / 504): return real HTTP status + classified notice + engineer fallback
        res.status(classified.statusCode).json({
          statusCode: classified.statusCode,
          errorCode: classified.errorCode,
          retryable: true,
          message: classified.message,
          fallbackReply: generateSmartFallback(trimmedMessage),
        });
        return;
      }
    } catch (err: any) {
      console.error('AI chat endpoint unhandled error:', err);
      res.status(500).json({
        statusCode: 500,
        errorCode: 'INTERNAL_ERROR',
        retryable: true,
        message: 'Lỗi máy chủ khi xử lý yêu cầu tư vấn (HTTP 500).',
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', hasGeminiKey: isGeminiConfigured() });
  });

  // Mount Vite middleware in development or serve static in production
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: disableHmr
        ? {
            middlewareMode: true,
            hmr: false,
            ws: false,
            watch: null,
          }
        : {
            middlewareMode: true,
            hmr: { server: httpServer },
            ws: { server: httpServer },
          },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, HOST, () => {
    console.log(`Server started on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
