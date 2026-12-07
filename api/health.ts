import { getHealthPayload } from '../server/chatService.ts';

export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify({
        statusCode: 405,
        errorCode: 'METHOD_NOT_ALLOWED',
        message: 'Vui lòng sử dụng phương thức GET cho /api/health.',
      })
    );
    return;
  }

  const payload = getHealthPayload();
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(200).json(payload);
    return;
  }
  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}
