export function sendJson(res: any, statusCode: number, payload: unknown): void {
  res.setHeader('Cache-Control', 'no-store');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export async function parseJsonBodyWithRaw(
  req: any
): Promise<{ ok: true; data: unknown; rawString: string } | { ok: false }> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      const trimmed = req.body.trim();
      if (!trimmed) return { ok: true, data: {}, rawString: '' };
      try {
        return { ok: true, data: JSON.parse(trimmed), rawString: req.body };
      } catch {
        return { ok: false };
      }
    }
    if (Buffer.isBuffer(req.body)) {
      const text = req.body.toString('utf8');
      if (!text.trim()) return { ok: true, data: {}, rawString: '' };
      try {
        return { ok: true, data: JSON.parse(text), rawString: text };
      } catch {
        return { ok: false };
      }
    }
    return { ok: true, data: req.body, rawString: JSON.stringify(req.body) };
  }

  if (typeof req.on === 'function' && !req.readableEnded) {
    const raw = await new Promise<string>((resolve) => {
      let chunks = '';
      req.on('data', (chunk: Buffer | string) => {
        chunks += chunk.toString();
      });
      req.on('end', () => resolve(chunks));
      req.on('error', () => resolve(''));
    });

    if (!raw.trim()) return { ok: true, data: {}, rawString: '' };
    try {
      return { ok: true, data: JSON.parse(raw), rawString: raw };
    } catch {
      return { ok: false };
    }
  }

  return { ok: true, data: {}, rawString: '' };
}
