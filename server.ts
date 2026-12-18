import express, { type Request, type Response, type NextFunction } from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { getHealthPayload, handleAiChatRequest } from './server/chatService.ts';
import {
  getPaymentIntentStatus,
  getWebhookDashboardPayload,
  handleMomoWebhook,
  handleVietqrWebhook,
  handleVnpayWebhook,
  registerPaymentIntent,
  triggerSignedWebhookSimulation
} from './server/paymentWebhookService.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
  app.use(
    express.json({
      limit: '1mb',
      verify: (req: any, _res, buf) => {
        req.rawBody = buf.toString('utf8');
      }
    })
  );

  // Return structured JSON on malformed JSON payloads instead of HTML 400 error page
  app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err && req.path.startsWith('/api/')) {
      console.warn(`[API 400] ${req.method} ${req.originalUrl} -> BAD_JSON`);
      res.status(400).json({
        statusCode: 400,
        errorCode: 'BAD_JSON',
        retryable: false,
        message: 'Dữ liệu JSON gửi lên không đúng định dạng (HTTP 400).',
      });
      return;
    }
    next(err);
  });

  // AI Chat endpoint delegating to shared chatService
  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    const result = await handleAiChatRequest(req.body, req.originalUrl);
    res.status(result.statusCode).json(result.body);
  });

  app.all('/api/ai/chat', (req: Request, res: Response) => {
    console.warn(`[API 405] ${req.method} ${req.originalUrl}`);
    res.status(405).json({
      statusCode: 405,
      errorCode: 'METHOD_NOT_ALLOWED',
      retryable: false,
      message: `Phương thức ${req.method} không được hỗ trợ cho ${req.originalUrl}. Vui lòng sử dụng POST (HTTP 405).`,
    });
  });

  // Health check endpoint
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json(getHealthPayload());
  });

  // Payment Intent registration & webhook polling status
  app.post('/api/payments/register', (req: Request, res: Response) => {
    const result = registerPaymentIntent(req.body);
    res.status(result.statusCode).json(result.body);
  });

  app.get('/api/payments/status', (req: Request, res: Response) => {
    const orderId = typeof req.query.orderId === 'string' ? req.query.orderId : undefined;
    const transferCode = typeof req.query.transferCode === 'string' ? req.query.transferCode : undefined;
    const result = getPaymentIntentStatus(orderId, transferCode);
    res.status(result.statusCode).json(result.body);
  });

  // Payment Gateway Webhooks: VNPay, VietQR, MoMo
  app.all('/api/webhooks/vnpay', (req: Request, res: Response) => {
    if (req.method !== 'GET' && req.method !== 'POST') {
      res.status(405).json({ RspCode: '99', Message: `Method ${req.method} not allowed` });
      return;
    }
    const params: Record<string, unknown> = {
      ...(req.query as Record<string, unknown>),
      ...(req.method === 'POST' && req.body && typeof req.body === 'object' ? req.body : {})
    };
    const result = handleVnpayWebhook(params);
    res.status(result.statusCode).json(result.body);
  });

  app.post('/api/webhooks/vietqr', (req: Request, res: Response) => {
    const rawBodyString = typeof (req as any).rawBody === 'string' ? (req as any).rawBody : undefined;
    const result = handleVietqrWebhook(req.body, req.headers, { rawBodyString });
    res.status(result.statusCode).json(result.body);
  });

  app.post('/api/webhooks/momo', (req: Request, res: Response) => {
    const result = handleMomoWebhook(req.body);
    res.status(result.statusCode).json(result.body);
  });

  app.get('/api/webhooks/events', (_req: Request, res: Response) => {
    const result = getWebhookDashboardPayload();
    res.status(result.statusCode).json(result.body);
  });

  app.post('/api/webhooks/simulate', (req: Request, res: Response) => {
    const result = triggerSignedWebhookSimulation(req.body);
    res.status(result.statusCode).json(result.body);
  });

  // Catch unmatched /api/* routes with structured JSON 404 instead of falling through to Vite/SPA HTML
  app.use('/api', (req: Request, res: Response) => {
    console.warn(`[API 404] ${req.method} ${req.originalUrl}`);
    res.status(404).json({
      statusCode: 404,
      errorCode: 'ROUTE_NOT_FOUND',
      retryable: false,
      message: `Không tìm thấy API route ${req.method} ${req.originalUrl} trên máy chủ (HTTP 404).`,
    });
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
