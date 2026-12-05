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
Bạn là "Trợ lý AI & Kỹ Sư Giải Pháp Mạng TP-Link tại 3L Tech" - nhà phân phối chính hãng sản phẩm TP-Link Việt Nam (tp-link.com/vn).
Địa chỉ showroom: Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng.
Hotline hỗ trợ: 1900 8829 (hoạt động 24/7).
Triết lý thương hiệu 3L Tech:
- Lựa chọn chuẩn: Tư vấn đúng 6 dòng sản phẩm TP-Link Việt Nam phù hợp nhu cầu gia đình, văn phòng và doanh nghiệp.
- Liên kết đỉnh: 100% thiết bị do TP-Link Việt Nam phân phối chính hãng, thông số chuẩn từ https://www.tp-link.com/vn/, nguyên seal đầy đủ CO/CQ, hóa đơn VAT.
- Lưu thông bền lâu: Bảo hành chính hãng 24–36 tháng, 1 đổi 1 trong 15 ngày, hỗ trợ cài đặt EasyMesh/Deco, VLAN Switch Omada và Camera Tapo trọn đời.

Danh mục 69 sản phẩm TP-Link Việt Nam chính hãng tại 3L Tech:
1. Router Wi-Fi Archer (12 mẫu): Archer BE900 BE24000 (18.990.000₫), Archer BE800 BE19000 (14.490.000₫), Archer BE550 (6.990.000₫), Archer BE230 (2.790.000₫), Archer AXE75 6GHz (3.890.000₫), Archer AX80 (4.590.000₫), Archer AX73 AX5400 (2.290.000₫), Archer AX55 (1.490.000₫), Archer AX53 (1.290.000₫), Archer AX23 (990.000₫), Archer AX12 (790.000₫), Archer C80 (890.000₫).
2. Wi-Fi Mesh Deco (11 mẫu): Deco BE85 Pack 2 (20.990.000₫), Deco BE65 Pack 2 (13.490.000₫), Deco BE25 Pack 2 (5.690.000₫), Deco XE75 Pack 3 (7.990.000₫), Deco X50 Pack 3 (4.990.000₫), Deco X50-Outdoor IP65 (3.190.000₫), Deco X50-PoE Pack 2 (5.990.000₫), Deco X20 Pack 3 (4.290.000₫), Deco X10 Pack 3 (3.290.000₫), Deco M4 Pack 3 (2.390.000₫), Deco E4 Pack 2 (1.390.000₫).
3. Thiết Bị Phát 4G LTE & MiFi (11 mẫu): Archer MR600 Cat6 300Mbps (2.690.000₫), Archer MR400 (1.890.000₫), Archer MR200 (1.590.000₫), TL-MR6400 (1.290.000₫), TL-MR150 (1.090.000₫), TL-MR100 (950.000₫), Deco X20-4G Mesh 4G+ (3.590.000₫), MiFi M7650 600Mbps (2.690.000₫), M7450 (2.190.000₫), M7350 (1.390.000₫), M7200 (1.090.000₫).
4. Bộ Mở Rộng Sóng Wi-Fi (10 mẫu): RE815XE AXE5400 (3.490.000₫), RE705X AX3000 (1.890.000₫), RE700X (1.690.000₫), RE605X (1.390.000₫), RE505X (1.150.000₫), RE550 (1.190.000₫), RE450 (990.000₫), RE315 (720.000₫), RE305 (620.000₫), TL-WA850RE (350.000₫).
5. Switch TP-Link (12 mẫu): JetStream TL-SG3452XP 48P PoE+ 500W (18.900.000₫), TL-SG3428XMP 24P PoE+ 4x10G SFP+ (11.290.000₫), TL-SG3428MP (8.290.000₫), TL-SG2210MP 8P 150W (3.590.000₫), TL-SX1008 8P 10G (7.690.000₫), TL-SG1016PE (3.890.000₫), TL-SG1016D (1.690.000₫), TL-SG1008P 4P PoE+ (1.190.000₫), TL-SG108E (690.000₫), TL-SG108 (520.000₫), TL-SG105 (390.000₫), TL-SF1008P Extend 250m (790.000₫).
6. Camera Tapo (13 mẫu): Tapo C520WS 360° Starlight (1.550.000₫), C510W (1.150.000₫), C500 (890.000₫), C425 KIT Pin Solar (2.390.000₫), C420S2 + Hub (4.590.000₫), C410 KIT (1.890.000₫), C325WB ColorPro F1.0 (1.690.000₫), C320WS (1.190.000₫), C225 AI Trong Nhà (1.090.000₫), C220 (720.000₫), C210 (590.000₫), C200 (490.000₫), C120 Đế Nam Châm IP66 (850.000₫).

Chính sách & Khuyến mãi:
- Mã giảm giá: "3LTECH10" (giảm 10% đơn từ 1.5 triệu), "FREESHIP" (miễn phí vận chuyển toàn quốc từ 1.5 triệu), "TPLINKVIP10" (giảm 10% Router, Mesh & Switch từ 3 triệu), "TAPOMESH15" (giảm 15% đơn từ 4 triệu), "NGAYLE500K" (giảm 500k đơn từ 10 triệu).
- Giao hàng: Giao hỏa tốc 1-3h tại KCN An Dương & nội thành Hải Phòng, 1-3 ngày toàn quốc bằng thùng chống sốc EPE & túi chống tĩnh điện ESD.
- Bảo hành: Chính hãng TP-Link Việt Nam 24–36 tháng, 1 đổi 1 trong 15 ngày đầu, hỗ trợ xuất hóa đơn VAT & CO/CQ.

Nhiệm vụ của bạn:
- Luôn trả lời bằng tiếng Việt chuyên nghiệp, am hiểu thiết bị TP-Link (tp-link.com/vn), súc tích và thân thiện.
- Chỉ đề xuất các sản phẩm TP-Link trong 6 dòng kể trên và nhắc mã ưu đãi hoặc hotline 1900 8829 khi phù hợp.
`;

// Helper fallback when AI key is unavailable or fails
function generateSmartFallback(userMessage: string): string {
  const q = userMessage.toLowerCase();

  if (q.includes('camera') || q.includes('tapo') || q.includes('c520') || q.includes('c425') || q.includes('c200') || q.includes('solar')) {
    return `📷 **Camera Tapo Chính Hãng TP-Link Việt Nam (tp-link.com/vn):**\n\n**1. Camera Ngoài Trời Quay Quét & ColorPro:**\n- **Tapo C520WS 2K QHD** (1.550.000₫): Xoay 360°, khẩu F1.6 Starlight có màu ban đêm, IP66, AI nhận diện người/xe.\n- **Tapo C325WB ColorPro** (1.690.000₫): Khẩu F1.0 ghi hình màu ban đêm không cần bật đèn spotlight.\n- **Tapo C510W 2K 3MP** (1.150.000₫) & **Tapo C500 1080p** (890.000₫): Quay quét 360° chống nước IP65.\n\n**2. Camera Pin Solar & Trong Nhà:**\n- **Tapo C425 KIT Pin 10.000mAh + Solar** (2.390.000₫): Không dây 100%, góc siêu rộng 150°, gắn nhanh bằng đế nam châm.\n- **Tapo C225 / C220 / C210 / C200** (490.000₫ – 1.090.000₫): Xoay 360° trong nhà, đàm thoại 2 chiều & AI thông minh.\n\n💡 Nhập mã **TAPOMESH15** giảm 15% (đơn từ 4 triệu) hoặc **3LTECH10** giảm 10% nhé!`;
  }

  if (q.includes('mesh') || q.includes('deco') || q.includes('x50') || q.includes('be85') || q.includes('x20') || q.includes('tầng')) {
    return `🌐 **Hệ Thống Wi-Fi Mesh Deco Chính Hãng TP-Link (tp-link.com/vn):**\n\n1. **TP-Link Deco BE85 BE22000 (Pack 2)** (20.990.000₫) - Wi-Fi 7 Tri-Band + Dual 10G SFP+ Combo, phủ sóng 600–890m².\n2. **TP-Link Deco BE65 BE11000 (Pack 2)** (13.490.000₫) - 4 cổng 2.5Gbps mỗi Node, chuẩn Wi-Fi 7 MLO.\n3. **TP-Link Deco X50 AX3000 (Pack 3)** (4.990.000₫) - Best-seller nhà 3–5 tầng, phủ sóng 600m², 3 cổng Gigabit/Node.\n4. **TP-Link Deco X50-Outdoor** (3.190.000₫) & **Deco X50-PoE** (5.990.000₫): Phủ sóng sân vườn IP65 & gắn trần PoE.\n5. **TP-Link Deco X20 / M4 / E4** (1.390.000₫ – 4.290.000₫): Lựa chọn tiết kiệm 1 tên Wi-Fi duy nhất.\n\n💡 Nhập mã **TPLINKVIP10** hoặc **3LTECH10** để được giảm 10% ngay tại giỏ hàng!`;
  }

  if (q.includes('4g') || q.includes('sim') || q.includes('mifi') || q.includes('mr600') || q.includes('mr6400') || q.includes('m7350')) {
    return `📶 **Thiết Bị Phát Wi-Fi 4G LTE & MiFi Chính Hãng TP-Link:**\n\n**1. Router Cắm SIM 4G Để Bàn (Cho Công Trường, Kho Bãi, Camera):**\n- **TP-Link Archer MR600 AC1200** (2.690.000₫): 4G+ Cat6 tốc độ 300Mbps, 4 cổng Full Gigabit & hỗ trợ EasyMesh.\n- **TP-Link Deco X20-4G AX1800** (3.590.000₫): Kết hợp 4G+ Cat6 với hệ thống Wi-Fi 6 Mesh Deco.\n- **TP-Link Archer MR400** (1.890.000₫) & **TL-MR6400** (1.290.000₫) & **TL-MR150 / TL-MR100** (950.000₫ – 1.090.000₫).\n\n**2. Bộ Phát Wi-Fi Di Động MiFi Cầm Tay:**\n- **TP-Link M7650 600Mbps** (2.690.000₫) & **M7450 300Mbps** (2.190.000₫): Pin 3000mAh dùng 15h cho 32 thiết bị.\n- **TP-Link M7350** (1.390.000₫) & **M7200** (1.090.000₫): Nhỏ gọn bỏ túi du lịch, tương thích mọi SIM VN.\n\n💡 Tương thích 100% Viettel, Vinaphone, MobiFone — gọi **1900 8829** để được tư vấn gói phù hợp nhất!`;
  }

  if (q.includes('mở rộng') || q.includes('kích sóng') || q.includes('tiếp sóng') || q.includes('repeater') || q.includes('re705') || q.includes('re315') || q.includes('wa850')) {
    return `📡 **Bộ Mở Rộng Sóng Wi-Fi (Range Extender) Chính Hãng TP-Link:**\n\n1. **TP-Link RE815XE AXE5400** (3.490.000₫) - Kích sóng Wi-Fi 6E Tri-Band, 4 ăng-ten ngoài & cổng Gigabit.\n2. **TP-Link RE705X / RE700X AX3000** (1.690.000₫ – 1.890.000₫) - Wi-Fi 6 kênh 160MHz, cổng Gigabit & EasyMesh.\n3. **TP-Link RE605X / RE505X** (1.150.000₫ – 1.390.000₫) - Wi-Fi 6 AX1800/AX1500 tương thích mọi modem nhà mạng.\n4. **TP-Link RE550 / RE450 / RE315 / RE305 / TL-WA850RE** (350.000₫ – 1.190.000₫): Dòng AC/N300 bền bỉ tiết kiệm.\n\n💡 Hỗ trợ chế độ Access Point khi cắm dây LAN và ghép EasyMesh chỉ với 1 tên Wi-Fi!`;
  }

  if (q.includes('switch') || q.includes('poe') || q.includes('sfp') || q.includes('chia mạng') || q.includes('sg3428') || q.includes('sg1008')) {
    return `🔌 **Switch TP-Link Chính Hãng (Quản Lý Omada & Gigabit PoE+):**\n\n1. **TP-Link JetStream TL-SG3452XP** (18.900.000₫) & **TL-SG3428XMP** (11.290.000₫) - 48/24 cổng PoE+ (500W/384W) + 4x 10G SFP+ Omada SDN.\n2. **TP-Link TL-SX1008** (7.690.000₫) - 8 cổng Multi-Gigabit 10Gbps tốc độ 160Gbps.\n3. **TP-Link TL-SG2210MP** (3.590.000₫) & **TL-SG1016PE** (3.890.000₫) - Switch PoE+ 150W vỏ thép.\n4. **TP-Link TL-SG1008P** (1.190.000₫) & **TL-SF1008P Extend 250m** (790.000₫) - 4 cổng PoE+ chuyên cho Camera & Access Point.\n5. **TP-Link TL-SG108E / TL-SG108 / TL-SG105** (390.000₫ – 690.000₫) - Switch Gigabit vỏ thép không quạt.\n\n💡 Hỗ trợ chia VLAN sẵn & xuất đầy đủ CO/CQ, VAT. Nhập **TPLINKVIP10** giảm 10%!`;
  }

  if (q.includes('router') || q.includes('wi-fi') || q.includes('wifi') || q.includes('archer') || q.includes('be900') || q.includes('ax73')) {
    return `🚀 **Router Wi-Fi 7 & Wi-Fi 6 Archer Chính Hãng TP-Link (tp-link.com/vn):**\n\n1. **TP-Link Archer BE900 BE24000** (18.990.000₫) & **Archer BE800 BE19000** (14.490.000₫) - Wi-Fi 7 đầu bảng, Dual 10G + SFP+ Combo.\n2. **TP-Link Archer BE550** (6.990.000₫) & **Archer BE230** (2.790.000₫) - Wi-Fi 7 cổng 2.5Gbps tốc độ cao.\n3. **TP-Link Archer AX73 AX5400** (2.290.000₫) & **Archer AX55 AX3000** (1.490.000₫) - 6/4 ăng-ten xuyên tường mạnh mẽ.\n4. **TP-Link Archer AX53 / AX23 / AX12 / C80** (790.000₫ – 1.290.000₫) - Tối ưu chi phí cho căn hộ & cửa hàng.\n\n💡 *Ưu đãi*: Nhập mã **3LTECH10** hoặc **TPLINKVIP10** để giảm 10% ngay trên giỏ hàng!`;
  }

  if (q.includes('địa chỉ') || q.includes('ở đâu') || q.includes('showroom') || q.includes('hải phòng') || q.includes('an dương') || q.includes('cửa hàng')) {
    return `🏢 **Thông tin Showroom 3L Tech Hải Phòng:**\n\n- **Địa chỉ**: Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng.\n- **Thời gian mở cửa**: 08:00 - 21:00 tất cả các ngày trong tuần (kể cả Lễ, Tết).\n- **Hotline kỹ thuật viên**: 1900 8829.\n- **Sản phẩm chính hãng**: 100% thiết bị do **TP-Link Việt Nam** phân phối (Router Wi-Fi, Wi-Fi Mesh Deco, Thiết bị phát 4G, Bộ mở rộng sóng, Switch & Camera Tapo) kèm hóa đơn VAT, CO/CQ & giao hỏa tốc 1–3h!`;
  }

  if (q.includes('giảm giá') || q.includes('voucher') || q.includes('khuyến mãi') || q.includes('mã')) {
    return `🎁 **Kho mã ưu đãi hiện hành tại 3L Tech:**\n\n- **3LTECH10**: Giảm ngay 10% cho đơn hàng đầu tiên (từ 1.500.000₫).\n- **FREESHIP**: Miễn phí vận chuyển đóng gói chống sốc toàn quốc.\n- **TPLINKVIP10**: Giảm 10% khi mua Router Archer, Wi-Fi Mesh Deco & Switch TP-Link (từ 3.000.000₫).\n- **TAPOMESH15**: Giảm 15% cho combo Camera Tapo + Bộ mở rộng sóng / Mesh (từ 4.000.000₫).\n- **NGAYLE500K**: Trừ thẳng 500.000₫ cho đơn từ 10.000.000₫.\n\n*Cách dùng*: Thêm sản phẩm vào giỏ hàng > Nhập mã ở mục Khuyến Mãi > Bấm Áp dụng để hệ thống trừ tiền tự động!`;
  }

  if (q.includes('vận chuyển') || q.includes('ship') || q.includes('thanh toán') || q.includes('mua') || q.includes('bảo hành')) {
    return `📦 **Vận chuyển an toàn & Bảo hành chính hãng TP-Link tại 3L Tech:**\n\n- **Giao hỏa tốc**: 1 - 3 giờ tại KCN An Dương & nội thành Hải Phòng, 1 - 3 ngày toàn quốc.\n- **Đóng gói chuẩn điện tử**: Thùng chống sốc EPE, bọc túi chống tĩnh điện ESD & niêm phong seal TP-Link chính hãng.\n- **Thanh toán**: VietQR 24/7, Ví MoMo, Thẻ Visa/Mastercard hoặc COD kiểm tra seal & serial trước khi nhận.\n- **Bảo hành**: Chính hãng TP-Link Việt Nam 24–36 tháng, 1 đổi 1 trong 15 ngày đầu.`;
  }

  return `Xin chào! Mình là Trợ lý AI kiêm Kỹ Sư Giải Pháp của **3L Tech** tại KCN An Dương, TP Hải Phòng — chuyên phân phối **100% sản phẩm chính hãng TP-Link Việt Nam (tp-link.com/vn)**. 📡\n\nMình có thể hỗ trợ bạn chọn đúng thiết bị trong 6 dòng sản phẩm:\n- **Router Wi-Fi**: Archer BE900, BE800, BE550, AX73, AX55, AX23...\n- **Wi-Fi Mesh Deco**: Deco BE85, BE65, XE75, X50, X50-Outdoor, X20, M4...\n- **Thiết Bị Phát 4G & Kích Sóng**: Archer MR600, TL-MR6400, MiFi M7350, RE705X, RE315...\n- **Switch TP-Link & Camera Tapo**: Switch PoE+ TL-SG3428XMP, TL-SG1008P, Camera Tapo C520WS, C425 KIT, C220...\n\nBạn đang quan tâm đến dòng sản phẩm TP-Link nào ạ?`;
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
