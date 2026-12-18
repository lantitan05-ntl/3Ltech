import { handleVnpayWebhook } from '../../server/paymentWebhookService.ts';
import { parseJsonBodyWithRaw, sendJson } from '../../server/httpHelpers.ts';

export default async function handler(req: any, res: any) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    sendJson(res, 405, {
      RspCode: '99',
      Message: `Method ${req.method} not allowed`
    });
    return;
  }

  let params: Record<string, unknown> = { ...(req.query || {}) };
  if (req.method === 'POST') {
    const parsed = await parseJsonBodyWithRaw(req);
    if (!parsed.ok) {
      sendJson(res, 400, { RspCode: '99', Message: 'Invalid JSON payload' });
      return;
    }
    if (parsed.data && typeof parsed.data === 'object') {
      params = { ...params, ...(parsed.data as Record<string, unknown>) };
    }
  }

  const result = handleVnpayWebhook(params);
  sendJson(res, result.statusCode, result.body);
}
