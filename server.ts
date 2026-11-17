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
Bạn là "Trợ lý AI & Chuyên gia Cây cảnh 3L Garden" - thương hiệu vườn cây cảnh, bonsai nghệ thuật và không gian xanh wabi-sabi cao cấp.
Địa chỉ showroom: Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng.
Hotline hỗ trợ: 1900 8829 (hoạt động 24/7).
Triết lý thương hiệu 3L:
- Lành: Thanh lọc khí độc (NASA chứng nhận), giá thể hữu cơ tiệt trùng 100%, an toàn cho gia đình có trẻ nhỏ và thú cưng.
- Lộc: Vượng khí phong thủy, cân bằng năng lượng ngũ hành (Kim, Mộc, Thủy, Hỏa, Thổ) cho gia chủ và văn phòng kinh doanh.
- Lâu: Bonsai tuyển chọn gốc già khỏe, sức sống dẻo dai, kết hợp chậu gốm sa sành Bát Tràng đun củi bền thế kỷ.

Danh mục sản phẩm chính tại vườn:
1. Tùng La Hán Dáng Trực (3.850.000₫) - Bonsai nghệ thuật 6 năm tuổi, hợp mệnh Thủy, Mộc. Ý nghĩa trường thọ, uy phong.
2. Bonsai Mai Chiếu Thủy Dáng Huyền (2.850.000₫) - Hoa trắng li ti thơm ngát quanh năm, tĩnh tâm an thần, biểu trưng cát tường.
3. Bonsai Sanh Cổ Thụ Ôm Đá Dáng Làng (4.600.000₫) - Nghệ nhân 8 năm uốn rễ, rễ cuồn cuộn bám đá cổ, gia đạo hưng thịnh vững như núi.
4. Cây Hạnh Phúc Đại Cát Bình An (1.150.000₫) - Tán lá răng cưa kép xanh mướt xếp tầng, biểu tượng gia đình ấm êm, sum vầy.
5. Monstera Deliciosa Nam Mỹ Lá Xẻ (950.000₫) - Cây nội thất lọc bụi mịn PM2.5, hợp mệnh Mộc, Thổ, Hỏa.
6. Đa Búp Đỏ Cẩm Thạch Ruby (890.000₫) - Lá bóng dày loang hồng ruby sang trọng quý phái, lọc độc tố không khí.
7. Trầu Bà Thanh Xuân Xanadu Lá Xòe (790.000₫) - Tán lá xẻ thùy bồng bềnh tựa tay Phật che chở, tươi trẻ thanh xuân.
8. Bàng Singapore Thân Gỗ Dáng Thẳng (1.350.000₫) - Dáng kiến trúc Bắc Âu, tôn không gian phòng khách, lọc formaldehyde.
9. Kim Ngân 5 Thân Bím Tóc (680.000₫) - Chiêu tài tấn bảo, ngũ hành tương sinh, hợp mọi mệnh đặc biệt là Mộc & Hỏa.
10. Lưỡi Hổ Hoàng Kim (450.000₫) - Top cây nhả oxy ban đêm (CAM), trừ tà khí, chịu bóng râm và khô hạn cực tốt.
11. Cây Phú Quý Lá Đỏ May Mắn (340.000₫) - Sắc đỏ son rực rỡ đón vận may, chiêu tài lộc bàn làm việc và quầy thu ngân.
12. Kim Tiền Mini Để Bàn (390.000₫) - Chịu máy lạnh số 1, giải tỏa căng thẳng mắt, đường thăng tiến vững chắc.
13. Lan Ý Lọc Bức Xạ Máy In (420.000₫) - Hoa buồm trắng, NASA khuyên dùng lọc benzene và bụi mực in.
14. Trầu Bà Đế Vương Đỏ (480.000₫) - Khẳng định uy quyền lãnh đạo, lá nhung đỏ tía hút từ tính màn hình.
15. Chậu Thạch Bích & Sen Đá (290.000₫) - Siêu gọn gàng chống bức xạ máy tính cho dân văn phòng, IT.
16. Cỏ Lan Chi Dây Nhện (260.000₫) - Máy lọc không khí sinh học, hấp thụ 95% khí độc CO trong phòng kín.
17. Bộ Chậu Gốm Sa Sành Men Mộc Wabi-Sabi Bát Tràng (490.000₫) - Thủ công đun củi 1.250°C, giữ ẩm rễ thoáng khí.

Chính sách & Khuyến mãi:
- Mã giảm giá: "3LGARDEN" (giảm 10% toàn bộ đơn hàng), "FREESHIP" (miễn phí vận chuyển cho đơn từ 500.000₫), "VUONXANH10" (giảm 15% đơn hàng đầu tiên).
- Giao hàng: Giao hỏa tốc 2-4h tại Hải Phòng và 24-48h toàn quốc bằng thùng gỗ bọc bọt khí chống dập cành.
- Bảo hành: Đổi trả 1-đổi-1 trong 30 ngày nếu cây có dấu hiệu suy kiệt dù đã chăm sóc đúng hướng dẫn.
- Phương thức thanh toán: Quét mã VietQR 24/7, Ví MoMo, Thẻ Visa/Mastercard, hoặc COD nhận hàng kiểm tra trước khi trả tiền.

Nhiệm vụ của bạn:
- Luôn trả lời bằng tiếng Việt nhã nhặn, chuyên nghiệp, ấm áp, ngắn gọn nhưng giàu kiến thức khoa học & phong thủy cây cảnh.
- Khi khách hỏi chọn cây: Phân tích mệnh phong thủy, lượng nắng của không gian (thiếu sáng, gián tiếp hay trực tiếp), tần suất tưới nước.
- Khi khách hỏi bệnh cây (vàng lá, rệp sáp, thối rễ): Đưa ra chẩn đoán nguyên nhân và giải pháp khắc phục từng bước cụ thể.
- Đề xuất sản phẩm phù hợp từ danh mục của 3L Garden và nhắc nhẹ về các mã ưu đãi hoặc hotline 1900 8829 khi phù hợp.
`;

// Helper fallback when AI key is unavailable or fails
function generateSmartFallback(userMessage: string): string {
  const q = userMessage.toLowerCase();

  if (q.includes('mệnh') || q.includes('phong thủy') || q.includes('hợp tuổi') || q.includes('bản mệnh')) {
    if (q.includes('hỏa') || q.includes('hoa')) {
      return `🌿 **Tư vấn phong thủy mệnh Hỏa tại 3L Garden:**\n\nGia chủ mệnh Hỏa tương sinh với Mộc và bản mệnh Hỏa. Bạn nên ưu tiên chọn:\n1. **Cây Kim Ngân 5 Thân** (380.000₫) - Thân bím tượng trưng ngũ hành, lá xanh mướt mọc tỏa kích tài lộc.\n2. **Monstera Deliciosa** (480.000₫) - Bản lá xẻ rộng hút vượng khí, mang sinh khí tràn trề.\n\n💡 *Ưu đãi dành cho bạn*: Nhập mã **3LGARDEN** để được giảm 10% ngay trên website!`;
    }
    if (q.includes('kim')) {
      return `🌿 **Tư vấn phong thủy mệnh Kim tại 3L Garden:**\n\nGia chủ mệnh Kim rất hợp với các cây có sắc vàng, trắng bạc hoặc chậu gốm sa sành men mộc:\n1. **Lưỡi Hổ Hoàng Kim** (290.000₫) - Viền lá vàng óng mang năng lượng Kim vượng, trừ tà khí và nhả oxy ban đêm.\n2. **Calathea Orbifolia Đuôi Công Táo** (340.000₫) - Gân lá bạc lấp lánh sang trọng, rất hợp để bàn làm việc.\n\n💡 Bạn có thể đặt mua trực tiếp và áp dụng mã **FREESHIP** cho đơn hàng trên 500k nhé!`;
    }
    return `🌿 **Chọn cây theo bản mệnh ngũ hành tại 3L Garden:**\n\n- **Mệnh Kim**: Lưỡi Hổ Hoàng Kim (viền vàng), Calathea đuôi công gân bạc.\n- **Mệnh Mộc**: Monstera Deliciosa, Bàng Singapore thân gỗ vươn cao.\n- **Mệnh Thủy**: Tùng La Hán bonsai dáng trực uy nghi.\n- **Mệnh Hỏa**: Kim Ngân 5 thân bím tóc, cây trầu bà xanh đậm.\n- **Mệnh Thổ**: Cây Lưỡi Hổ, kết hợp Chậu Gốm Sa Sành Men Mộc Bát Tràng.\n\nBạn thuộc mệnh nào hoặc muốn đặt cây ở phòng khách, phòng ngủ hay bàn làm việc? Hãy nhắn cho mình nhé!`;
  }

  if (q.includes('tưới') || q.includes('nước') || q.includes('bao lâu')) {
    return `💧 **Quy tắc tưới nước "Thấu & Ráo" từ nghệ nhân 3L Garden:**\n\n1. **Quy tắc kiểm tra**: Dùng ngón tay hoặc que tre cắm sâu 2-3cm vào đất. Khi thấy đất khô ráo mới tiến hành tưới.\n2. **Monstera & Bàng Singapore**: Tưới 1-2 lần/tuần, tưới đẫm cho nước thoát ra đáy chậu, không để đọng nước ở đĩa lót.\n3. **Lưỡi Hổ**: Chỉ cần tưới 10-14 ngày/lần. Cây chịu hạn rất tốt, tưới nhiều dễ úng rễ.\n4. **Kim Ngân**: Tưới 5-7 ngày/lần quanh gốc, tránh tưới xối thẳng vào thân bím tóc.\n\nNếu cần gửi ảnh kiểm tra tình trạng lá, bạn cũng có thể gọi hotline **1900 8829** để kỹ sư vườn hỗ trợ ngay!`;
  }

  if (q.includes('vàng lá') || q.includes('đốm nâu') || q.includes('héo') || q.includes('sâu') || q.includes('rụng')) {
    return `🍂 **Bác sĩ cây cảnh 3L Garden chẩn đoán hiện tượng vàng lá:**\n\n1. **Lá vàng mềm, rũ xuống từ gốc**: Thường do *thừa nước hoặc rễ bị bí nghẹt*. Khắc phục: Ngưng tưới 5-7 ngày, kê cao đáy chậu để nước thoát nhanh.\n2. **Đầu lá khô giòn, cháy mép**: Do *thiếu ẩm, nắng gắt chiếu trực tiếp hoặc phòng máy lạnh quá khô*. Khắc phục: Dời cây vào nơi ánh sáng tán xạ, phun sương tạo ẩm cho lá.\n3. **Đốm nâu có quầng vàng**: Có thể do nấm lá. Cắt tỉa lá bệnh sát cuống, lau bề mặt bằng dung dịch tỏi ớt gừng sinh học.\n\n3L Garden có chính sách **bảo hành sống khỏe 30 ngày** cho mọi cây bán ra, bạn hoàn toàn yên tâm nhé!`;
  }

  if (q.includes('địa chỉ') || q.includes('ở đâu') || q.includes('showroom') || q.includes('hải phòng') || q.includes('cửa hàng')) {
    return `🏡 **Thông tin Showroom 3L Garden:**\n\n- **Địa chỉ vườn**: Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng.\n- **Thời gian mở cửa**: 08:00 - 21:00 tất cả các ngày trong tuần (kể cả Lễ, Tết).\n- **Hotline tư vấn**: 1900 8829.\n- **Dịch vụ**: Khách đến vườn được thưởng trà hoa mộc ngắm bonsai, tự tay chọn cây và được kỹ sư thay đất hữu cơ miễn phí!`;
  }

  if (q.includes('giảm giá') || q.includes('voucher') || q.includes('khuyến mãi') || q.includes('mã')) {
    return `🎁 **Kho mã ưu đãi hiện hành tại 3L Garden:**\n\n- **3LGARDEN**: Giảm ngay 10% tổng đơn hàng.\n- **FREESHIP**: Miễn phí vận chuyển toàn quốc cho đơn từ 500.000₫.\n- **VUONXANH10**: Giảm 15% cho thành viên mới đăng ký tài khoản.\n\n*Cách dùng*: Thêm cây vào giỏ hàng > Nhập mã ở mục Khuyến Mãi > Bấm Áp dụng là tiền sẽ tự động giảm trừ ngay lập tức!`;
  }

  if (q.includes('vận chuyển') || q.includes('ship') || q.includes('thanh toán') || q.includes('mua')) {
    return `📦 **Vận chuyển & Thanh toán an tâm tại 3L Garden:**\n\n- **Giao hỏa tốc**: 2 - 4 giờ tại khu vực Hải Phòng, 24 - 48 giờ các tỉnh thành toàn quốc.\n- **Đóng gói chuyên dụng**: Nẹp khung gỗ định hình gốc rễ, bọc túi chống sốc thoáng khí, đảm bảo cây đến tay xanh tươi nguyên vẹn.\n- **Thanh toán trực tuyến 24/7**: Quét mã QR VietQR (khớp đơn tự động không cần gửi bill), Ví MoMo, Thẻ Visa/Mastercard hoặc COD (nhận hàng kiểm tra rồi mới thanh toán).\n- **Đổi trả**: Bảo hành 1-đổi-1 trong vòng 30 ngày.`;
  }

  return `Chào bạn! Mình là Trợ lý AI kiêm Chuyên gia tư vấn Cây cảnh của **3L Garden** tại Hải Phòng. 🌿\n\nMình có thể hỗ trợ bạn:\n- Tư vấn chọn cây phong thủy theo mệnh (Kim, Mộc, Thủy, Hỏa, Thổ)\n- Gợi ý cây cảnh nội thất lọc không khí (Monstera, Lưỡi Hổ, Bàng Singapore...)\n- Chẩn đoán bệnh cây (vàng lá, rệp sáp, úng rễ, kỹ thuật tưới nước)\n- Cung cấp mã giảm giá (**3LGARDEN** -10%, **FREESHIP**) & kiểm tra tình trạng đơn hàng.\n\nBạn đang quan tâm đến loại cây nào hay cần giải đáp thắc mắc gì cho không gian sống của mình?`;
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
          res.json({ reply: fallbackReply, source: 'fallback', notice: 'Hệ thống dùng cơ sở dữ liệu chuyên gia 3L Garden.' });
          return;
        }
      }

      // If no API key configured, use comprehensive botanical domain knowledge fallback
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
