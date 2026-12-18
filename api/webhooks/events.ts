import { getWebhookDashboardPayload } from '../../server/paymentWebhookService.ts';
import { sendJson } from '../../server/httpHelpers.ts';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, {
      ok: false,
      errorCode: 'METHOD_NOT_ALLOWED',
      message: 'Chỉ hỗ trợ phương thức GET cho /api/webhooks/events.'
    });
    return;
  }

  const result = getWebhookDashboardPayload();
  sendJson(res, result.statusCode, result.body);
}
