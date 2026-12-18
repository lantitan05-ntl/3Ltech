import { triggerSignedWebhookSimulation } from '../../server/paymentWebhookService.ts';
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
      message: 'Chỉ hỗ trợ phương thức POST cho /api/webhooks/simulate.'
    });
    return;
  }

  const parsed = await parseJsonBodyWithRaw(req);
  if (!parsed.ok) {
    sendJson(res, 400, { ok: false, errorCode: 'BAD_JSON', message: 'Invalid JSON payload' });
    return;
  }

  const result = triggerSignedWebhookSimulation(parsed.data);
  sendJson(res, result.statusCode, result.body);
}
