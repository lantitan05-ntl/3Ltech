import { getPaymentIntentStatus } from '../../server/paymentWebhookService.ts';
import { sendJson } from '../../server/httpHelpers.ts';

export default function handler(req: any, res: any) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, {
      ok: false,
      errorCode: 'METHOD_NOT_ALLOWED',
      message: 'Chỉ hỗ trợ phương thức GET cho /api/payments/status.'
    });
    return;
  }

  const orderId = typeof req.query?.orderId === 'string' ? req.query.orderId : undefined;
  const transferCode = typeof req.query?.transferCode === 'string' ? req.query.transferCode : undefined;
  const result = getPaymentIntentStatus(orderId, transferCode);
  sendJson(res, result.statusCode, result.body);
}
