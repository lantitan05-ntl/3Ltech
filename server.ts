import express, { Request, Response } from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SYSTEM_PROMPT = `
Bạn là "Trợ lý AI & Kỹ Sư Giải Pháp Mạng 3L Tech" - hệ thống showroom thiết bị mạng, thiết bị truyền thông và điện tử công nghiệp chính hãng.
Địa chỉ showroom: Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng.
Hotline hỗ trợ: 1900 8829 (hoạt động 24/7).
Triết lý thương hiệu 3L Tech:
- Lựa chọn chuẩn: Tư vấn đúng hạ tầng mạng Wi-Fi 7, Switch PoE+, Tổng đài VoIP, Bộ đàm công nghiệp, NAS & UPS đúng tải, không vẽ vời dư thừa.
- Liên kết đỉnh: Phân phối trực tiếp sản phẩm của Công ty TNHH LIANYUE (Việt Nam) (nhà máy tại Thửa B09–B14, Lô CN7, KCN An Dương, Phường An Phong, TP Hải Phòng) cùng Cisco, Ubiquiti, ASUS, TP-Link, Yealink, Poly, Peplink, Motorola, Synology & APC nguyên seal, đủ CO/CQ, kiểm định kỹ thuật 25 bước.
- Lưu thông bền lâu: Bảo hành chính hãng 24–36 tháng, 1 đổi 1 trong 15 ngày, hỗ trợ cấu hình VLAN, Mesh, SIP VoIP và RAID NAS trọn đời.

Danh mục 90+ sản phẩm chính hãng phân phối tại 3L Tech (đặc biệt hệ sinh thái Công ty TNHH LIANYUE Việt Nam tại KCN An Dương):
1. Router Wi-Fi 7 & Mesh LIANYUE (VN): Archer BE900 BE24000 (19.490.000₫), Archer BE800 BE19000 (14.990.000₫), Archer BE550 Full 2.5G (6.890.000₫), Deco BE65 3-Pack (12.990.000₫), Omada EAP773 gắn trần (6.290.000₫), EAP650-Outdoor IP67 (3.690.000₫), EAP655-Wall âm tường (2.490.000₫).
2. Camera An Ninh Không Dây & Có Dây PoE LIANYUE (VN): Tapo C520WS 360° (1.590.000₫), Tapo C212 (790.000₫), Tapo C225 (990.000₫), Tapo C320WS (1.290.000₫), Tapo C325WB ColorPro (1.890.000₫), Tapo C425 Pin Solar (2.490.000₫), Tapo C610 360° Solar (2.890.000₫), Camera có dây PoE VIGI C340 (1.850.000₫), VIGI C350 5MP (2.290.000₫), VIGI C240 Dome IK10 (1.990.000₫), VIGI C540V PTZ Zoom 3X (3.490.000₫), Đầu ghi PoE NVR1008H + C440 Kit (4.690.000₫), NVR1016H-16MP (7.890.000₫), NVR2016H-16MP 2-HDD (9.490.000₫).
3. Switch PoE+ & Quang 10G LIANYUE (VN) & Đối Tác: JetStream TL-SG2210MP 8P (3.890.000₫), TL-SG3428XMP 24P 384W (11.490.000₫), TL-SG3452XP 48P 500W (18.990.000₫), Core SX3016F 16x 10G SFP+ (16.490.000₫), DIN-Rail IES208GP (5.490.000₫), Media Converter 10G MC400CS (2.390.000₫), Cáp Cat8 40Gbps (890.000₫), Cisco Catalyst C1200/C1300, Ubiquiti UniFi Pro Max 24/48 PoE & USW-Aggregation.
4. Truyền Thông 5G, Tổng Đài VoIP & Bộ Đàm: Router 5G VoIP LIANYUE NX510v (7.450.000₫), Deco X50-5G (8.990.000₫), Outdoor 5G NE200 (10.900.000₫), MiFi 5G M8550 (7.890.000₫), Điện thoại IP Yealink SIP-T58W Pro / T46U / W73P / W76P / CP965, Tai nghe UH37, Tổng đài Yeastar P550 & Grandstream UCM6302, Poly Studio X52 / P15 / Sync 40, Peplink 5G, Bộ đàm Motorola R7 / P6620i / TLK100 / Repeater SLR5300.
5. Điện Tử Thông Minh, NAS & Nguồn Công Nghiệp: Tapo H500 Kit (4.890.000₫), Ổ cắm Matter P110M (420.000₫), Thanh nguồn P300 (990.000₫), Cảm biến E-Ink T315 (590.000₫), Nguồn PoE++ 90W (2.690.000₫), Nguồn DIN-Rail NDR-240-48 (1.490.000₫), Chống sét mạng 24P (4.290.000₫), NAS Synology DS923+/DS1522+/RS1221+, Bộ lưu điện APC Smart-UPS & Back-UPS Pro.

Chính sách & Khuyến mãi:
- Mã giảm giá: "3LTECH10" (giảm 10% đơn từ 2 triệu), "FREESHIP" (miễn phí vận chuyển bảo hiểm toàn quốc từ 2 triệu), "SWITCHVIP10" (giảm 10% Switch PoE+, Router Wi-Fi 7 & VoIP), "LEHOICN20" (giảm 15% ngày lễ), "NGAYLE500K" (giảm 500k đơn từ 10 triệu).
- Giao hàng: Giao hỏa tốc 1-3h tại KCN An Dương & nội thành Hải Phòng, 1-3 ngày toàn quốc bằng thùng chống sốc EPE & túi chống tĩnh điện ESD.
- Bảo hành: Chính hãng 24–36 tháng, 1 đổi 1 trong 15 ngày đầu, hỗ trợ xuất hóa đơn VAT & CO/CQ cho doanh nghiệp.
- Thanh toán: VietQR 24/7, Ví MoMo, Thẻ Visa/Mastercard, hoặc COD kiểm tra seal & serial trước khi nhận.

Nhiệm vụ của bạn:
- Luôn trả lời bằng tiếng Việt chuyên nghiệp, am hiểu kỹ thuật mạng/viễn thông/camera an ninh/điện tử, súc tích và thân thiện.
- Khi khách hỏi chọn thiết bị: Phân tích quy mô (gia đình, văn phòng, nhà xưởng KCN, phòng họp hay tủ rack server), số lượng thiết bị truy cập, yêu cầu camera không dây (Wi-Fi / pin Solar) hay có dây (PoE + đầu ghi NVR), công suất PoE/băng thông 10G.
- Đề xuất sản phẩm phù hợp từ danh mục của 3L Tech (ưu tiên giới thiệu thêm dòng sản phẩm chính hãng Công ty TNHH LIANYUE Việt Nam khi phù hợp nhu cầu) và nhắc nhẹ mã ưu đãi hoặc hotline 1900 8829 khi phù hợp.
`;

// Helper fallback when AI key is unavailable or fails
function generateSmartFallback(userMessage: string): string {
  const q = userMessage.toLowerCase();

  if (q.includes('camera') || q.includes('không dây') || q.includes('có dây') || q.includes('vigi') || q.includes('nvr') || q.includes('solar')) {
    return `📷 **Camera An Ninh Không Dây & Có Dây Chính Hãng Công ty TNHH LIANYUE (Việt Nam)** (SX tại Lô CN7, KCN An Dương, TP Hải Phòng):\n\n**1. Dòng Camera Không Dây (Wi-Fi / Pin Năng Lượng Mặt Trời):**\n- **Tapo C520WS 2K QHD** (1.590.000₫): Wi-Fi ăng-ten kép xoay 360°, có màu ban đêm Starlight, IP66, AI nhận diện người & xe.\n- **Tapo C425 KIT Pin + Solar** (2.490.000₫): Không dây 100% (không dây điện, không dây mạng), pin 10.000mAh kèm tấm sạc Solar.\n- **Tapo H500 + 2 Camera AI 4K Kit** (4.890.000₫): Hub trung tâm xuất HDMI & khe ổ cứng tới 16TB.\n\n**2. Dòng Camera Có Dây PoE Chuyên Nghiệp & Đầu Ghi NVR:**\n- **VIGI C340 4MP Full-Color PoE** (1.850.000₫): Cấp nguồn & truyền hình ảnh qua 1 sợi cáp mạng RJ45 dài 100m, IP67 cho nhà xưởng.\n- **VIGI C440 Dome PoE + Đầu Ghi NVR1008H-8MP** (4.690.000₫): Trọn bộ có dây 8 kênh PoE xuất 4K HDMI, ghi hình 24/7 ổn định tuyệt đối.\n\n💡 Nhập mã **3LTECH10** để giảm 10% (đơn từ 2 triệu) hoặc gọi **1900 8829** để kỹ sư tư vấn kéo dây PoE / Wi-Fi tận nơi!`;
  }

  if (q.includes('lianyue') || q.includes('tp-link') || q.includes('omada') || q.includes('tapo') || q.includes('việt nam')) {
    return `🏭 **Danh mục Sản Phẩm Công ty TNHH LIANYUE (Việt Nam)** (SX tại Thửa B09–B14, Lô CN7, KCN An Dương, P. An Phong, TP Hải Phòng):\n\n- **Camera Không Dây & Có Dây**: Tapo C520WS Wi-Fi 360° (1.590.000₫), Tapo C425 Pin Solar (2.490.000₫), Camera Có Dây PoE VIGI C340 (1.850.000₫), Trọn Bộ VIGI C440 + NVR 8 Kênh PoE (4.690.000₫) & Tapo H500 Kit (4.890.000₫).\n- **Mạng & Wi-Fi 7**: Router Archer BE800 10G (14.990.000₫), Access Point Omada EAP773 (6.290.000₫), Switch PoE+ 24P TL-SG3428XMP (11.490.000₫).\n- **Truyền Thông 5G & Nguồn Điện**: Router 5G VoIP Archer NX510v (7.450.000₫), Bộ Nguồn PoE++ 90W Chống Sét 6kV (2.690.000₫).\n\n💡 Sẵn CO/CQ xuất xưởng, hóa đơn VAT và giao hỏa tốc 1–3h từ KCN An Dương! Nhập **3LTECH10** hoặc **SWITCHVIP10** để giảm thêm 10%.`;
  }

  if (q.includes('wifi') || q.includes('wi-fi') || q.includes('router') || q.includes('mesh') || q.includes('mạng')) {
    return `📡 **Gợi ý Router & Wi-Fi 7 Mesh tốc độ cao tại 3L Tech:**\n\n1. **Router Wi-Fi 7 LIANYUE (VN) Archer BE800** (14.990.000₫) - SX tại KCN An Dương Hải Phòng, Tri-Band BE19000 + Dual 10G SFP+ Combo.\n2. **Access Point Wi-Fi 7 LIANYUE Omada EAP773** (6.290.000₫) - Gắn trần văn phòng 11 Gbps, 1 dây 10G PoE++.\n3. **ASUS ROG Rapture GT-BE98 Pro** (18.990.000₫) - Wi-Fi 7 Quad-Band BE30000, 2 cổng 10G và MLO siêu ổn định.\n4. **TP-Link Deco BE85 Pack 2** (21.490.000₫) - Mesh Tri-Band BE22000 phủ sóng tới 890m².\n\n💡 *Ưu đãi*: Nhập mã **3LTECH10** hoặc **SWITCHVIP10** để giảm 10% ngay trên giỏ hàng!`;
  }

  if (q.includes('switch') || q.includes('poe') || q.includes('sfp') || q.includes('cisco') || q.includes('unifi') || q.includes('tủ rack')) {
    return `🔌 **Tư vấn Switch Doanh Nghiệp PoE+ & Quang 10G tại 3L Tech:**\n\n1. **Switch LIANYUE (VN) JetStream TL-SG3428XMP** (11.490.000₫) - 24 cổng PoE+ 384W + 4x 10G SFP+ Omada SDN, cấp nguồn mượt cho cả Access Point & Camera PoE.\n2. **Cisco Catalyst C1200-24FP-4X** (28.500.000₫) - 24 cổng PoE+ 370W + 4 cổng quang 10G SFP+, chia VLAN & bảo mật 802.1X.\n3. **Ubiquiti UniFi Pro Max 24 PoE** (22.900.000₫) - 8 cổng 2.5GbE PoE++ 400W, màn hình LCM & đèn Etherlighting.\n\n💡 Kỹ sư 3L Tech hỗ trợ cấu hình sẵn VLAN và xuất đầy đủ CO/CQ, VAT. Dùng ngay mã **SWITCHVIP10** để giảm 10%!`;
  }

  if (q.includes('voip') || q.includes('hội nghị') || q.includes('tổng đài') || q.includes('bộ đàm') || q.includes('5g') || q.includes('truyền thông')) {
    return `📞 **Thiết bị Truyền Thông, Hội Nghị & Bộ Đàm tại 3L Tech:**\n\n- **Router 5G & Thoại VoIP LIANYUE (VN) Archer NX510v** (7.450.000₫): Kết nối 5G 3.4Gbps + Wi-Fi 6 + cổng thoại bàn RJ11 VoIP.\n- **Yealink SIP-T58W Pro** (7.890.000₫): Điện thoại IP màn hình 7" kèm tay nghe Bluetooth, cắm 1 dây LAN PoE.\n- **Poly Studio X52 All-in-One** (54.900.000₫): Hệ thống họp trực tuyến 4K DirectorAI thu âm 6m, kèm bảng điều khiển TC10.\n- **Peplink MAX BR1 Pro 5G Dual-SIM** (26.800.000₫) & **Bộ Đàm Số Motorola R7** (13.490.000₫): Dự phòng 5G & liên lạc IP68.\n\nKỹ sư 3L Tech tại KCN An Dương hỗ trợ cài đặt SIP & đồng bộ tần số bộ đàm miễn phí!`;
  }

  if (q.includes('nas') || q.includes('synology') || q.includes('ups') || q.includes('lưu điện') || q.includes('điện tử') || q.includes('server') || q.includes('nguồn')) {
    return `🔋 **Giải pháp Điện Tử Thông Minh, Lưu Trữ NAS & Nguồn Công Nghiệp tại 3L Tech:**\n\n1. **Bộ Trung Tâm & Camera AI LIANYUE (VN) Tapo H500 Kit** (4.890.000₫) - Chip AI cục bộ + lưu trữ mở rộng 16TB.\n2. **Bộ Nguồn PoE++ 90W Công Nghiệp LIANYUE (VN)** (2.690.000₫) - Chuẩn 802.3bt 10Gbps, chống sét 6kV gắn DIN-Rail.\n3. **NAS Synology DS923+ 4-Bay** (16.290.000₫) - Chip AMD Ryzen, RAM ECC, hỗ trợ mạng 10GbE & Snapshot.\n4. **APC Smart-UPS 1500VA LCD** (14.500.000₫) - Sóng sin thuần 1000W ổn áp AVR, tự ngắt NAS an toàn khi mất điện.\n\nLiên hệ ngay **1900 8829** để được kỹ sư tính tải công suất chi tiết nhé!`;
  }

  if (q.includes('địa chỉ') || q.includes('ở đâu') || q.includes('showroom') || q.includes('hải phòng') || q.includes('an dương') || q.includes('cửa hàng')) {
    return `🏢 **Thông tin Showroom 3L Tech Hải Phòng:**\n\n- **Địa chỉ**: Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng (cùng khu tổ hợp nhà máy Công ty TNHH LIANYUE Việt Nam).\n- **Thời gian mở cửa**: 08:00 - 21:00 tất cả các ngày trong tuần (kể cả Lễ, Tết).\n- **Hotline kỹ thuật viên**: 1900 8829.\n- **Dịch vụ tại quầy**: Trải nghiệm thực tế sản phẩm LIANYUE (VN) (Router Wi-Fi 7, Switch PoE+, Camera không dây Tapo & có dây PoE VIGI), Cisco, Ubiquiti, Poly; giao hỏa tốc 1-3h & xuất hóa đơn VAT/CO-CQ cho doanh nghiệp!`;
  }

  if (q.includes('giảm giá') || q.includes('voucher') || q.includes('khuyến mãi') || q.includes('mã')) {
    return `🎁 **Kho mã ưu đãi hiện hành tại 3L Tech:**\n\n- **3LTECH10**: Giảm ngay 10% cho đơn hàng đầu tiên (từ 2.000.000₫).\n- **FREESHIP**: Miễn phí vận chuyển chống tĩnh điện ESD & bảo hiểm hàng hóa toàn quốc.\n- **SWITCHVIP10**: Giảm 10% khi mua Switch PoE+, Router Wi-Fi 7 & Thiết bị VoIP.\n- **LEHOICN20**: Phiếu giảm giá ngày lễ -15% Hạ tầng Mạng & Truyền thông.\n\n*Cách dùng*: Thêm sản phẩm vào giỏ hàng > Nhập mã ở mục Khuyến Mãi > Bấm Áp dụng để hệ thống trừ tiền tự động!`;
  }

  if (q.includes('vận chuyển') || q.includes('ship') || q.includes('thanh toán') || q.includes('mua') || q.includes('bảo hành')) {
    return `📦 **Vận chuyển an toàn & Bảo hành chính hãng tại 3L Tech:**\n\n- **Giao hỏa tốc**: 1 - 3 giờ tại KCN An Dương & nội thành Hải Phòng, 1 - 3 ngày toàn quốc.\n- **Đóng gói chuẩn điện tử**: Thùng chống sốc EPE 3 lớp, bọc túi chống tĩnh điện ESD & niêm phong seal chính hãng, bảo hiểm 100% giá trị.\n- **Thanh toán**: VietQR 24/7, Ví MoMo, Thẻ Visa/Mastercard hoặc COD kiểm tra seal & serial trước khi nhận.\n- **Bảo hành**: Chính hãng 24–36 tháng, 1 đổi 1 trong 15 ngày đầu.`;
  }

  return `Xin chào! Mình là Trợ lý AI kiêm Kỹ Sư Giải Pháp của **3L Tech** tại KCN An Dương, TP Hải Phòng với hơn **90 thiết bị phân phối chính hãng**. 📡\n\nMình có thể hỗ trợ bạn:\n- **Camera Không Dây (Wi-Fi, Pin Solar)** & **Camera Có Dây PoE + Đầu Ghi NVR 8/16 Kênh** cùng Router Wi-Fi 7, Switch PoE+ 8/24/48 Port chính hãng **Công ty TNHH LIANYUE (Việt Nam)**\n- Hạ tầng doanh nghiệp Cisco Catalyst, Ubiquiti UniFi Pro Max, ASUS GT-BE98 Pro, Tổng đài Yealink/Yeastar/Poly & Bộ đàm Motorola R7\n- Thiết bị điện tử thông minh Matter, Lưu trữ NAS Synology & Bộ lưu điện APC Smart-UPS\n- Mã giảm giá (**3LTECH10** -10%, **SWITCHVIP10**, **FREESHIP**) & giao hỏa tốc.\n\nBạn đang quan tâm đến camera không dây, camera có dây PoE hay thiết bị mạng nào ạ?`;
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
  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini if key exists
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    try {
      ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    } catch (e) {
      console.warn('Could not initialize GoogleGenAI with API key, fallback will be used:', e);
    }
  }

  // AI Chat endpoint
  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message is required' });
        return;
      }

      // If Gemini is available, query gemini-3.8-flash
      if (ai) {
        try {
          // Build contents array with conversation history
          const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

          if (Array.isArray(history)) {
            for (const h of history.slice(-8)) {
              if (h.text && (h.role === 'user' || h.role === 'model')) {
                contents.push({
                  role: h.role,
                  parts: [{ text: h.text }],
                });
              }
            }
          }

          // Add the latest user message
          contents.push({
            role: 'user',
            parts: [{ text: message }],
          });

          const timeoutPromise = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('AI response timeout')), 3500)
          );

          const response = await Promise.race([
            ai.models.generateContent({
              model: 'gemini-3.8-flash',
              contents: contents,
              config: {
                systemInstruction: SYSTEM_PROMPT,
                temperature: 0.7,
              },
            }),
            timeoutPromise,
          ]);

          const replyText = response.text || generateSmartFallback(message);
          res.json({ reply: replyText, source: 'gemini' });
          return;
        } catch (apiError: any) {
          console.warn('Gemini API call failed, falling back to expert knowledge base:', apiError?.message || apiError);
          const fallbackReply = generateSmartFallback(message);
          res.json({ reply: fallbackReply, source: 'fallback', notice: 'Hệ thống dùng cơ sở dữ liệu kỹ sư 3L Tech.' });
          return;
        }
      }

      // If no API key configured, use comprehensive network & telecom domain knowledge fallback
      const fallbackReply = generateSmartFallback(message);
      res.json({ reply: fallbackReply, source: 'fallback' });
    } catch (err: any) {
      console.error('AI chat endpoint error:', err);
      res.status(500).json({
        reply: generateSmartFallback('tổng quát'),
        error: 'Internal server error',
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', hasGeminiKey: !!process.env.GEMINI_API_KEY });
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
