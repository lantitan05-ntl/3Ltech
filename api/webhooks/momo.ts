import { handleMomoWebhook } from '../../server/paymentWebhookService.ts';
import { parseJsonBodyWithRaw, sendJson } from '../../server/httpHelpers.ts';

export default async function handler(req: any, res: any) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, {
      resultCode: 1001,
      message: 'MoMo IPN chỉ hỗ trợ phương thức POST.'
    });
    return;
  }

  const parsed = await parseJsonBodyWithRaw(req);
  if (!parsed.ok) {
    sendJson(res, 400, { resultCode: 1001, message: 'Invalid JSON payload' });
    return;
  }

  const result = handleMomoWebhook(parsed.data);
  sendJson(res, result.statusCode, result.body);
}
