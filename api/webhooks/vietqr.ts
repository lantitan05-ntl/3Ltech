import { handleVietqrWebhook } from '../../server/paymentWebhookService.ts';
import { parseJsonBodyWithRaw, sendJson } from '../../server/httpHelpers.ts';

export default async function handler(req: any, res: any) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, {
      ok: false,
      errorCode: 'METHOD_NOT_ALLOWED',
      message: 'VietQR Webhook chỉ hỗ trợ phương thức POST.'
    });
    return;
  }

  const parsed = await parseJsonBodyWithRaw(req);
  if (!parsed.ok) {
    sendJson(res, 400, {
      ok: false,
      errorCode: 'BAD_JSON',
      message: 'Dữ liệu JSON không hợp lệ.'
    });
    return;
  }

  const result = handleVietqrWebhook(parsed.data, req.headers || {}, {
    rawBodyString: parsed.rawString
  });
  sendJson(res, result.statusCode, result.body);
}
