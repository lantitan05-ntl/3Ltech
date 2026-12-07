import { handleAiChatRequest } from '../../server/chatService.ts';

function sendJson(res: any, statusCode: number, payload: unknown) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function parseRequestBody(req: any): Promise<{ ok: true; data: unknown } | { ok: false }> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (!req.body.trim()) return { ok: true, data: {} };
      try {
        return { ok: true, data: JSON.parse(req.body) };
      } catch {
        return { ok: false };
      }
    }
    if (Buffer.isBuffer(req.body)) {
      const text = req.body.toString('utf8').trim();
      if (!text) return { ok: true, data: {} };
      try {
        return { ok: true, data: JSON.parse(text) };
      } catch {
        return { ok: false };
      }
    }
    return { ok: true, data: req.body };
  }

  // Fallback: read raw stream if runtime did not pre-populate req.body
  if (typeof req.on === 'function' && !req.readableEnded) {
    const raw = await new Promise<string>((resolve) => {
      let chunks = '';
      req.on('data', (chunk: Buffer | string) => {
        chunks += chunk.toString();
      });
      req.on('end', () => resolve(chunks));
      req.on('error', () => resolve(''));
    });

    if (!raw.trim()) return { ok: true, data: {} };
    try {
      return { ok: true, data: JSON.parse(raw) };
    } catch {
      return { ok: false };
    }
  }

  return { ok: true, data: {} };
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    console.warn(`[Vercel API 405] ${req.method} /api/ai/chat`);
    sendJson(res, 405, {
      statusCode: 405,
      errorCode: 'METHOD_NOT_ALLOWED',
      retryable: false,
      message: `Phương thức ${req.method} không được hỗ trợ cho /api/ai/chat. Vui lòng sử dụng POST (HTTP 405).`,
    });
    return;
  }

  const parsed = await parseRequestBody(req);
  if (!parsed.ok) {
    console.warn('[Vercel API 400] POST /api/ai/chat -> BAD_JSON');
    sendJson(res, 400, {
      statusCode: 400,
      errorCode: 'BAD_JSON',
      retryable: false,
      message: 'Dữ liệu JSON gửi lên không đúng định dạng (HTTP 400).',
    });
    return;
  }

  const result = await handleAiChatRequest(parsed.data, '/api/ai/chat');
  sendJson(res, result.statusCode, result.body);
}
