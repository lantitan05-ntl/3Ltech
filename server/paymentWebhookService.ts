import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export type PaymentGateway = 'vnpay' | 'vietqr' | 'momo';

export interface RegisteredPaymentIntent {
  orderId: string;
  transferCode: string;
  expectedAmount: number;
  gateway: PaymentGateway | 'card' | 'cod';
  paymentStatus: 'pending' | 'paid' | 'failed';
  transactionId?: string;
  paidGateway?: PaymentGateway;
  verifiedAt?: string;
  sandbox?: boolean;
  createdAt: string;
}

export interface WebhookEventRecord {
  id: string;
  gateway: PaymentGateway;
  orderId: string;
  transferCode?: string;
  transactionId?: string;
  amount: number;
  status: 'paid' | 'failed' | 'rejected';
  signatureValid: boolean;
  sandbox: boolean;
  responseCode: string;
  message: string;
  receivedAt: string;
}

export interface WebhookServiceResult {
  statusCode: number;
  body: Record<string, unknown>;
}

interface PersistedWebhookStore {
  intents: Record<string, RegisteredPaymentIntent>;
  events: WebhookEventRecord[];
}

const STORE_FILE = path.join('/tmp', '3ltech-payment-webhooks.json');
const MAX_EVENTS = 100;

// Ephemeral per-process secret used ONLY for sandbox webhook testing when external gateway secrets are not yet configured
const EPHEMERAL_SANDBOX_KEY = crypto.randomBytes(32).toString('hex');

const memoryStore: PersistedWebhookStore = loadInitialStore();

function loadInitialStore(): PersistedWebhookStore {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          intents: parsed.intents && typeof parsed.intents === 'object' ? parsed.intents : {},
          events: Array.isArray(parsed.events) ? parsed.events.slice(0, MAX_EVENTS) : []
        };
      }
    }
  } catch (err) {
    console.warn('[WebhookStore] Could not load persisted /tmp store, starting fresh:', err);
  }
  return { intents: {}, events: [] };
}

function persistStore(): void {
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(memoryStore), 'utf8');
  } catch {
    // Non-fatal in read-only environments
  }
}

function safeTimingEqualHex(expectedHex: string, actualHex: string): boolean {
  const normExpected = expectedHex.trim().toLowerCase();
  const normActual = actualHex.trim().toLowerCase();
  if (!normExpected || !normActual || normExpected.length !== normActual.length) {
    return false;
  }
  try {
    return crypto.timingSafeEqual(
      Buffer.from(normExpected, 'utf8'),
      Buffer.from(normActual, 'utf8')
    );
  } catch {
    return false;
  }
}

function safeTimingEqualString(expected: string, actual: string): boolean {
  if (!expected || !actual || expected.length !== actual.length) {
    return false;
  }
  try {
    return crypto.timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(actual, 'utf8'));
  } catch {
    return false;
  }
}

function recordWebhookEvent(event: WebhookEventRecord): void {
  memoryStore.events = [event, ...memoryStore.events].slice(0, MAX_EVENTS);
  persistStore();
}

function findIntent(orderId?: string, transferCode?: string): RegisteredPaymentIntent | undefined {
  if (orderId && memoryStore.intents[orderId]) {
    return memoryStore.intents[orderId];
  }
  const cleanCode = (transferCode || '').trim().toUpperCase();
  if (!cleanCode) return undefined;
  return Object.values(memoryStore.intents).find(
    (item) =>
      item.transferCode.toUpperCase() === cleanCode ||
      cleanCode.includes(item.transferCode.toUpperCase()) ||
      cleanCode.includes(item.orderId.toUpperCase())
  );
}

function extractOrderReference(text: string): { orderId?: string; transferCode?: string } {
  const upper = text.toUpperCase();
  const orderMatch = upper.match(/\b3L-[0-9]{4,10}\b/);
  const transferMatch = upper.match(/\b3LTECH[0-9]{4,10}\b/);
  return {
    orderId: orderMatch?.[0],
    transferCode: transferMatch?.[0]
  };
}

export function getGatewayConfigStatus() {
  return {
    vnpayConfigured: Boolean(process.env.VNPAY_HASH_SECRET?.trim()),
    vietqrConfigured: Boolean(process.env.VIETQR_WEBHOOK_SECRET?.trim()),
    momoConfigured: Boolean(process.env.MOMO_SECRET_KEY?.trim())
  };
}

/**
 * VNPay canonical query string encoder (RFC 3986 with spaces as '+')
 */
function buildVnpaySignData(params: Record<string, string>): string {
  const sortedKeys = Object.keys(params)
    .filter((k) => k !== 'vnp_SecureHash' && k !== 'vnp_SecureHashType' && params[k] !== undefined && params[k] !== '')
    .sort();

  return sortedKeys
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key]).replace(/%20/g, '+')}`)
    .join('&');
}

export function computeVnpayHmac(params: Record<string, string>, secret: string): string {
  const signData = buildVnpaySignData(params);
  return crypto.createHmac('sha512', secret).update(Buffer.from(signData, 'utf-8')).digest('hex');
}

export function computeMomoHmac(
  payload: {
    accessKey: string;
    amount: string | number;
    extraData: string;
    message: string;
    orderId: string;
    orderInfo: string;
    orderType: string;
    partnerCode: string;
    payType: string;
    requestId: string;
    responseTime: string | number;
    resultCode: string | number;
    transId: string | number;
  },
  secretKey: string
): string {
  const rawSignature =
    `accessKey=${payload.accessKey}` +
    `&amount=${payload.amount}` +
    `&extraData=${payload.extraData}` +
    `&message=${payload.message}` +
    `&orderId=${payload.orderId}` +
    `&orderInfo=${payload.orderInfo}` +
    `&orderType=${payload.orderType}` +
    `&partnerCode=${payload.partnerCode}` +
    `&payType=${payload.payType}` +
    `&requestId=${payload.requestId}` +
    `&responseTime=${payload.responseTime}` +
    `&resultCode=${payload.resultCode}` +
    `&transId=${payload.transId}`;

  return crypto.createHmac('sha256', secretKey).update(rawSignature).digest('hex');
}

export function computeVietqrHmac(rawPayload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(rawPayload, 'utf8').digest('hex');
}

export function registerPaymentIntent(rawBody: unknown): WebhookServiceResult {
  const body = (rawBody ?? {}) as Record<string, unknown>;
  const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
  const transferCode = typeof body.transferCode === 'string' ? body.transferCode.trim().toUpperCase() : '';
  const expectedAmount = Number(body.expectedAmount);
  const gatewayRaw = typeof body.gateway === 'string' ? body.gateway.trim().toLowerCase() : 'vietqr';
  const gateway = (['vnpay', 'vietqr', 'momo', 'card', 'cod'].includes(gatewayRaw)
    ? gatewayRaw
    : 'vietqr') as RegisteredPaymentIntent['gateway'];

  if (!orderId || orderId.length > 64 || !Number.isFinite(expectedAmount) || expectedAmount <= 0) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        errorCode: 'INVALID_PAYMENT_INTENT',
        message: 'orderId và expectedAmount (> 0) là bắt buộc để khởi tạo giao dịch.'
      }
    };
  }

  const existing = memoryStore.intents[orderId];
  const record: RegisteredPaymentIntent = {
    orderId,
    transferCode: transferCode || existing?.transferCode || `3LTECH${orderId.replace(/\D/g, '')}`,
    expectedAmount: Math.round(expectedAmount),
    gateway,
    paymentStatus: existing?.paymentStatus === 'paid' ? 'paid' : 'pending',
    transactionId: existing?.transactionId,
    paidGateway: existing?.paidGateway,
    verifiedAt: existing?.verifiedAt,
    sandbox: existing?.sandbox,
    createdAt: existing?.createdAt || new Date().toISOString()
  };

  memoryStore.intents[orderId] = record;
  persistStore();

  return {
    statusCode: 200,
    body: {
      ok: true,
      intent: record
    }
  };
}

export function getPaymentIntentStatus(orderId?: string, transferCode?: string): WebhookServiceResult {
  const cleanOrderId = typeof orderId === 'string' ? orderId.trim() : '';
  const cleanTransferCode = typeof transferCode === 'string' ? transferCode.trim() : '';

  if (!cleanOrderId && !cleanTransferCode) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        errorCode: 'MISSING_IDENTIFIER',
        message: 'Vui lòng cung cấp orderId hoặc transferCode.'
      }
    };
  }

  const intent = findIntent(cleanOrderId, cleanTransferCode);
  if (!intent) {
    return {
      statusCode: 200,
      body: {
        ok: true,
        found: false,
        paymentStatus: 'pending'
      }
    };
  }

  return {
    statusCode: 200,
    body: {
      ok: true,
      found: true,
      paymentStatus: intent.paymentStatus,
      orderId: intent.orderId,
      transferCode: intent.transferCode,
      expectedAmount: intent.expectedAmount,
      transactionId: intent.transactionId,
      paidGateway: intent.paidGateway,
      verifiedAt: intent.verifiedAt,
      sandbox: Boolean(intent.sandbox)
    }
  };
}

export function getWebhookDashboardPayload(): WebhookServiceResult {
  return {
    statusCode: 200,
    body: {
      ok: true,
      config: getGatewayConfigStatus(),
      events: memoryStore.events.slice(0, 50)
    }
  };
}

/**
 * Official VNPay IPN Handler (GET query or POST body)
 */
export function handleVnpayWebhook(
  rawParams: Record<string, unknown>,
  options: { allowSandboxEphemeral?: boolean } = {}
): WebhookServiceResult {
  const params: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawParams || {})) {
    if (v !== undefined && v !== null) {
      params[k] = String(v);
    }
  }

  const secureHash = params.vnp_SecureHash || '';
  const orderId = (params.vnp_TxnRef || '').trim();
  const vnpAmountRaw = Number(params.vnp_Amount);
  const amountVnd = Number.isFinite(vnpAmountRaw) ? Math.round(vnpAmountRaw / 100) : 0;
  const responseCode = params.vnp_ResponseCode || '';
  const transactionStatus = params.vnp_TransactionStatus || responseCode;
  const transactionNo = params.vnp_TransactionNo || `VNP${Date.now().toString().slice(-8)}`;

  if (!orderId || !secureHash) {
    recordWebhookEvent({
      id: `wh-vnp-${Date.now()}`,
      gateway: 'vnpay',
      orderId: orderId || 'UNKNOWN',
      transactionId: transactionNo,
      amount: amountVnd,
      status: 'rejected',
      signatureValid: false,
      sandbox: Boolean(options.allowSandboxEphemeral),
      responseCode: '99',
      message: 'Thiếu tham số vnp_TxnRef hoặc vnp_SecureHash',
      receivedAt: new Date().toISOString()
    });
    return { statusCode: 200, body: { RspCode: '99', Message: 'Invalid parameters' } };
  }

  const configuredSecret = process.env.VNPAY_HASH_SECRET?.trim() || '';
  if (!configuredSecret && !options.allowSandboxEphemeral) {
    console.warn('[Webhook VNPay] Rejected: VNPAY_HASH_SECRET is not configured');
    return {
      statusCode: 503,
      body: { RspCode: '99', Message: 'VNPAY_HASH_SECRET not configured on server' }
    };
  }

  const secret = configuredSecret || EPHEMERAL_SANDBOX_KEY;
  const isSandbox = !configuredSecret && Boolean(options.allowSandboxEphemeral);
  const expectedHash = computeVnpayHmac(params, secret);

  if (!safeTimingEqualHex(expectedHash, secureHash)) {
    recordWebhookEvent({
      id: `wh-vnp-${Date.now()}`,
      gateway: 'vnpay',
      orderId,
      transactionId: transactionNo,
      amount: amountVnd,
      status: 'rejected',
      signatureValid: false,
      sandbox: isSandbox,
      responseCode: '97',
      message: 'Sai chữ ký bảo mật HMAC-SHA512 (RspCode 97)',
      receivedAt: new Date().toISOString()
    });
    return { statusCode: 200, body: { RspCode: '97', Message: 'Invalid Checksum' } };
  }

  const intent = findIntent(orderId, params.vnp_OrderInfo);
  if (intent) {
    if (intent.expectedAmount !== amountVnd) {
      recordWebhookEvent({
        id: `wh-vnp-${Date.now()}`,
        gateway: 'vnpay',
        orderId: intent.orderId,
        transactionId: transactionNo,
        amount: amountVnd,
        status: 'rejected',
        signatureValid: true,
        sandbox: isSandbox,
        responseCode: '04',
        message: `Số tiền không khớp (${amountVnd}₫ != ${intent.expectedAmount}₫)`,
        receivedAt: new Date().toISOString()
      });
      return { statusCode: 200, body: { RspCode: '04', Message: 'Invalid Amount' } };
    }
    if (intent.paymentStatus === 'paid') {
      return { statusCode: 200, body: { RspCode: '02', Message: 'Order already confirmed' } };
    }
  }

  const isSuccess = responseCode === '00' && transactionStatus === '00';
  const now = new Date().toISOString();

  if (intent && isSuccess) {
    intent.paymentStatus = 'paid';
    intent.transactionId = transactionNo;
    intent.paidGateway = 'vnpay';
    intent.verifiedAt = now;
    intent.sandbox = isSandbox;
    persistStore();
  }

  recordWebhookEvent({
    id: `wh-vnp-${Date.now()}`,
    gateway: 'vnpay',
    orderId: intent?.orderId || orderId,
    transactionId: transactionNo,
    amount: amountVnd,
    status: isSuccess ? 'paid' : 'failed',
    signatureValid: true,
    sandbox: isSandbox,
    responseCode: responseCode || '00',
    message: isSuccess
      ? `VNPay xác nhận thanh toán thành công (${transactionNo})`
      : `VNPay báo giao dịch không thành công (Mã ${responseCode})`,
    receivedAt: now
  });

  return { statusCode: 200, body: { RspCode: '00', Message: 'Confirm Success' } };
}

/**
 * Official MoMo IPN v2 Handler (POST)
 */
export function handleMomoWebhook(
  rawBody: unknown,
  options: { allowSandboxEphemeral?: boolean } = {}
): WebhookServiceResult {
  const body = (rawBody ?? {}) as Record<string, unknown>;
  const partnerCode = String(body.partnerCode ?? process.env.MOMO_PARTNER_CODE ?? 'MOMO_3LTECH');
  const orderId = String(body.orderId ?? '').trim();
  const requestId = String(body.requestId ?? orderId);
  const amount = Number(body.amount ?? 0);
  const orderInfo = String(body.orderInfo ?? '');
  const orderType = String(body.orderType ?? 'momo_wallet');
  const transId = String(body.transId ?? `MOMO${Date.now().toString().slice(-8)}`);
  const resultCode = Number(body.resultCode ?? -1);
  const message = String(body.message ?? '');
  const payType = String(body.payType ?? 'qr');
  const responseTime = String(body.responseTime ?? Date.now());
  const extraData = String(body.extraData ?? '');
  const signature = String(body.signature ?? '');

  if (!orderId || !signature || !Number.isFinite(amount) || amount <= 0) {
    recordWebhookEvent({
      id: `wh-momo-${Date.now()}`,
      gateway: 'momo',
      orderId: orderId || 'UNKNOWN',
      transactionId: transId,
      amount: Number.isFinite(amount) ? amount : 0,
      status: 'rejected',
      signatureValid: false,
      sandbox: Boolean(options.allowSandboxEphemeral),
      responseCode: '400',
      message: 'Thiếu orderId, amount hoặc signature từ MoMo IPN',
      receivedAt: new Date().toISOString()
    });
    return { statusCode: 400, body: { resultCode: 1001, message: 'Invalid MoMo IPN payload' } };
  }

  const configuredSecret = process.env.MOMO_SECRET_KEY?.trim() || '';
  const configuredAccessKey = process.env.MOMO_ACCESS_KEY?.trim() || '';
  if (!configuredSecret && !options.allowSandboxEphemeral) {
    console.warn('[Webhook MoMo] Rejected: MOMO_SECRET_KEY is not configured');
    return {
      statusCode: 503,
      body: { resultCode: 99, message: 'MOMO_SECRET_KEY not configured on server' }
    };
  }

  const secretKey = configuredSecret || EPHEMERAL_SANDBOX_KEY;
  const accessKey = configuredAccessKey || 'SANDBOX_ACCESS_KEY';
  const isSandbox = !configuredSecret && Boolean(options.allowSandboxEphemeral);

  const expectedSignature = computeMomoHmac(
    {
      accessKey,
      amount,
      extraData,
      message,
      orderId,
      orderInfo,
      orderType,
      partnerCode,
      payType,
      requestId,
      responseTime,
      resultCode,
      transId
    },
    secretKey
  );

  if (!safeTimingEqualHex(expectedSignature, signature)) {
    recordWebhookEvent({
      id: `wh-momo-${Date.now()}`,
      gateway: 'momo',
      orderId,
      transactionId: transId,
      amount,
      status: 'rejected',
      signatureValid: false,
      sandbox: isSandbox,
      responseCode: '401',
      message: 'Sai chữ ký bảo mật HMAC-SHA256 từ MoMo IPN',
      receivedAt: new Date().toISOString()
    });
    return { statusCode: 401, body: { resultCode: 1005, message: 'Invalid signature' } };
  }

  const intent = findIntent(orderId, orderInfo);
  if (intent && intent.expectedAmount !== Math.round(amount)) {
    recordWebhookEvent({
      id: `wh-momo-${Date.now()}`,
      gateway: 'momo',
      orderId: intent.orderId,
      transactionId: transId,
      amount,
      status: 'rejected',
      signatureValid: true,
      sandbox: isSandbox,
      responseCode: '400',
      message: `Số tiền MoMo không khớp (${amount}₫ != ${intent.expectedAmount}₫)`,
      receivedAt: new Date().toISOString()
    });
    return { statusCode: 400, body: { resultCode: 1002, message: 'Invalid amount' } };
  }

  const isSuccess = resultCode === 0;
  const now = new Date().toISOString();

  if (intent && isSuccess && intent.paymentStatus !== 'paid') {
    intent.paymentStatus = 'paid';
    intent.transactionId = transId;
    intent.paidGateway = 'momo';
    intent.verifiedAt = now;
    intent.sandbox = isSandbox;
    persistStore();
  }

  recordWebhookEvent({
    id: `wh-momo-${Date.now()}`,
    gateway: 'momo',
    orderId: intent?.orderId || orderId,
    transactionId: transId,
    amount: Math.round(amount),
    status: isSuccess ? 'paid' : 'failed',
    signatureValid: true,
    sandbox: isSandbox,
    responseCode: String(resultCode),
    message: isSuccess
      ? `MoMo xác nhận thanh toán thành công (Mã GD: ${transId})`
      : `MoMo báo giao dịch thất bại: ${message || resultCode}`,
    receivedAt: now
  });

  return { statusCode: 200, body: { resultCode: 0, message: 'Confirm Success' } };
}

/**
 * VietQR Bank Transfer Webhook Handler (supports Bearer/Apikey header or HMAC-SHA256 x-webhook-signature)
 */
export function handleVietqrWebhook(
  rawBody: unknown,
  headers: Record<string, string | string[] | undefined>,
  options: { allowSandboxEphemeral?: boolean; rawBodyString?: string } = {}
): WebhookServiceResult {
  const body = (rawBody ?? {}) as Record<string, unknown>;
  const rawPayloadStr = options.rawBodyString || JSON.stringify(body);

  const normalizedHeaders: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers || {})) {
    if (v !== undefined) {
      normalizedHeaders[k.toLowerCase()] = Array.isArray(v) ? v[0] || '' : String(v);
    }
  }

  const configuredSecret = process.env.VIETQR_WEBHOOK_SECRET?.trim() || '';
  if (!configuredSecret && !options.allowSandboxEphemeral) {
    console.warn('[Webhook VietQR] Rejected: VIETQR_WEBHOOK_SECRET is not configured');
    return {
      statusCode: 503,
      body: {
        ok: false,
        errorCode: 'WEBHOOK_SECRET_NOT_CONFIGURED',
        message: 'VIETQR_WEBHOOK_SECRET chưa được cấu hình trên máy chủ.'
      }
    };
  }

  const secret = configuredSecret || EPHEMERAL_SANDBOX_KEY;
  const isSandbox = !configuredSecret && Boolean(options.allowSandboxEphemeral);

  // Verify either HMAC signature header (x-webhook-signature / x-vietqr-signature) OR Authorization Bearer/Apikey secret
  const sigHeader =
    normalizedHeaders['x-webhook-signature'] ||
    normalizedHeaders['x-vietqr-signature'] ||
    '';
  const authHeader = normalizedHeaders['authorization'] || normalizedHeaders['x-api-key'] || '';
  const bearerToken = authHeader
    .replace(/^Bearer\s+/i, '')
    .replace(/^Apikey\s+/i, '')
    .trim();

  const hmacValid = sigHeader ? safeTimingEqualHex(computeVietqrHmac(rawPayloadStr, secret), sigHeader) : false;
  const tokenValid = bearerToken ? safeTimingEqualString(secret, bearerToken) : false;

  if (!hmacValid && !tokenValid) {
    recordWebhookEvent({
      id: `wh-vqr-${Date.now()}`,
      gateway: 'vietqr',
      orderId: String(body.orderId || body.orderCode || 'UNKNOWN'),
      transactionId: String(body.transactionId || body.referenceCode || ''),
      amount: Number(body.amount ?? body.transferAmount ?? 0) || 0,
      status: 'rejected',
      signatureValid: false,
      sandbox: isSandbox,
      responseCode: '401',
      message: 'Sai chữ ký x-webhook-signature hoặc Bearer token VietQR',
      receivedAt: new Date().toISOString()
    });
    return {
      statusCode: 401,
      body: { ok: false, errorCode: 'INVALID_WEBHOOK_SIGNATURE', message: 'Invalid VietQR signature/token' }
    };
  }

  const descriptionText = String(body.description ?? body.content ?? body.addInfo ?? '');
  const extracted = extractOrderReference(descriptionText);
  const orderIdInput = String(body.orderId ?? body.orderCode ?? extracted.orderId ?? '').trim();
  const transferCodeInput = String(body.transferCode ?? extracted.transferCode ?? '').trim();
  const amount = Math.round(Number(body.amount ?? body.transferAmount ?? 0));
  const transactionId = String(
    body.transactionId ?? body.referenceCode ?? `VQR${Date.now().toString().slice(-8)}`
  );
  const statusStr = String(body.status ?? 'SUCCESS').toUpperCase();
  const isSuccess = statusStr === 'SUCCESS' || statusStr === 'PAID' || statusStr === '00';

  if ((!orderIdInput && !transferCodeInput) || !Number.isFinite(amount) || amount <= 0) {
    return {
      statusCode: 400,
      body: {
        ok: false,
        errorCode: 'INVALID_VIETQR_PAYLOAD',
        message: 'Thiếu mã đơn hàng / mã nội dung chuyển khoản hoặc số tiền hợp lệ.'
      }
    };
  }

  const intent = findIntent(orderIdInput, transferCodeInput || descriptionText);
  if (intent && amount < intent.expectedAmount) {
    recordWebhookEvent({
      id: `wh-vqr-${Date.now()}`,
      gateway: 'vietqr',
      orderId: intent.orderId,
      transferCode: intent.transferCode,
      transactionId,
      amount,
      status: 'rejected',
      signatureValid: true,
      sandbox: isSandbox,
      responseCode: '400',
      message: `Số tiền chuyển khoản thiếu (${amount}₫ < ${intent.expectedAmount}₫)`,
      receivedAt: new Date().toISOString()
    });
    return {
      statusCode: 400,
      body: { ok: false, errorCode: 'AMOUNT_UNDERPAID', message: 'Số tiền chuyển khoản chưa đủ.' }
    };
  }

  const now = new Date().toISOString();
  if (intent && isSuccess && intent.paymentStatus !== 'paid') {
    intent.paymentStatus = 'paid';
    intent.transactionId = transactionId;
    intent.paidGateway = 'vietqr';
    intent.verifiedAt = now;
    intent.sandbox = isSandbox;
    persistStore();
  }

  recordWebhookEvent({
    id: `wh-vqr-${Date.now()}`,
    gateway: 'vietqr',
    orderId: intent?.orderId || orderIdInput || transferCodeInput,
    transferCode: intent?.transferCode || transferCodeInput,
    transactionId,
    amount,
    status: isSuccess ? 'paid' : 'failed',
    signatureValid: true,
    sandbox: isSandbox,
    responseCode: isSuccess ? '00' : '99',
    message: isSuccess
      ? `VietQR đối soát nhận tiền thành công (${transactionId})`
      : `VietQR ghi nhận giao dịch trạng thái ${statusStr}`,
    receivedAt: now
  });

  return {
    statusCode: 200,
    body: {
      ok: true,
      orderId: intent?.orderId || orderIdInput,
      transactionId,
      paymentStatus: isSuccess ? 'paid' : 'failed',
      message: 'VietQR webhook processed successfully'
    }
  };
}

/**
 * Generates an authentic signed webhook payload for the chosen gateway and executes the real handler.
 * Automatically disabled (403) once the live gateway secret is configured on the server so unauthenticated
 * callers cannot mark real orders as paid in production.
 */
export function triggerSignedWebhookSimulation(rawBody: unknown): WebhookServiceResult {
  const body = (rawBody ?? {}) as Record<string, unknown>;
  const gatewayRaw = String(body.gateway ?? '').toLowerCase();
  if (gatewayRaw !== 'vnpay' && gatewayRaw !== 'vietqr' && gatewayRaw !== 'momo') {
    return {
      statusCode: 400,
      body: {
        ok: false,
        errorCode: 'INVALID_GATEWAY',
        message: 'Cổng thanh toán kiểm thử phải là vnpay, vietqr hoặc momo.'
      }
    };
  }

  const liveSecretByGateway: Record<PaymentGateway, string> = {
    vnpay: process.env.VNPAY_HASH_SECRET?.trim() || '',
    vietqr: process.env.VIETQR_WEBHOOK_SECRET?.trim() || '',
    momo: process.env.MOMO_SECRET_KEY?.trim() || ''
  };

  if (liveSecretByGateway[gatewayRaw]) {
    return {
      statusCode: 403,
      body: {
        ok: false,
        errorCode: 'SANDBOX_DISABLED',
        message: `Cổng ${gatewayRaw.toUpperCase()} đang chạy khóa sản xuất trên máy chủ; chế độ mô phỏng Sandbox đã tự động vô hiệu hóa để bảo mật.`
      }
    };
  }

  const orderId = String(body.orderId ?? '').trim() || `3L-${Math.floor(10000 + Math.random() * 90000)}`;
  const transferCode = String(body.transferCode ?? '').trim().toUpperCase() || `3LTECH${orderId.replace(/\D/g, '')}`;
  const amount = Math.round(Number(body.amount ?? 0));

  if (!Number.isFinite(amount) || amount <= 0) {
    return {
      statusCode: 400,
      body: { ok: false, errorCode: 'INVALID_AMOUNT', message: 'Số tiền kiểm thử phải lớn hơn 0.' }
    };
  }

  // Ensure payment intent exists so amount & status checks run cleanly
  registerPaymentIntent({
    orderId,
    transferCode,
    expectedAmount: amount,
    gateway: gatewayRaw
  });

  if (gatewayRaw === 'vnpay') {
    const params: Record<string, string> = {
      vnp_TmnCode: process.env.VNPAY_TMN_CODE?.trim() || '3LTECH01',
      vnp_Amount: String(amount * 100),
      vnp_BankCode: 'VNBANK',
      vnp_BankTranNo: `VNP${Date.now().toString().slice(-8)}`,
      vnp_CardType: 'ATM',
      vnp_OrderInfo: `Thanh toan don hang ${orderId}`,
      vnp_PayDate: new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14),
      vnp_ResponseCode: '00',
      vnp_TransactionNo: `VNP${Date.now().toString().slice(-8)}`,
      vnp_TransactionStatus: '00',
      vnp_TxnRef: orderId
    };
    params.vnp_SecureHash = computeVnpayHmac(params, EPHEMERAL_SANDBOX_KEY);
    const webhookRes = handleVnpayWebhook(params, { allowSandboxEphemeral: true });
    const intent = findIntent(orderId, transferCode);
    return {
      statusCode: webhookRes.statusCode,
      body: {
        ok: webhookRes.body.RspCode === '00',
        gateway: 'vnpay',
        webhookResponse: webhookRes.body,
        paymentStatus: intent?.paymentStatus || 'paid',
        transactionId: intent?.transactionId || params.vnp_TransactionNo,
        verifiedAt: intent?.verifiedAt || new Date().toISOString(),
        sandbox: intent?.sandbox ?? true
      }
    };
  }

  if (gatewayRaw === 'momo') {
    const accessKey = process.env.MOMO_ACCESS_KEY?.trim() || 'SANDBOX_ACCESS_KEY';
    const partnerCode = process.env.MOMO_PARTNER_CODE?.trim() || 'MOMO_3LTECH';
    const transId = `MOMO${Date.now().toString().slice(-8)}`;
    const payload = {
      partnerCode,
      orderId,
      requestId: `REQ-${orderId}`,
      amount,
      orderInfo: `Thanh toan don hang 3L Tech ${orderId}`,
      orderType: 'momo_wallet',
      transId,
      resultCode: 0,
      message: 'Successful.',
      payType: 'qr',
      responseTime: Date.now(),
      extraData: ''
    };
    const signature = computeMomoHmac({ ...payload, accessKey }, EPHEMERAL_SANDBOX_KEY);
    const webhookRes = handleMomoWebhook({ ...payload, signature }, { allowSandboxEphemeral: true });
    const intent = findIntent(orderId, transferCode);
    return {
      statusCode: webhookRes.statusCode,
      body: {
        ok: webhookRes.body.resultCode === 0,
        gateway: 'momo',
        webhookResponse: webhookRes.body,
        paymentStatus: intent?.paymentStatus || 'paid',
        transactionId: intent?.transactionId || transId,
        verifiedAt: intent?.verifiedAt || new Date().toISOString(),
        sandbox: intent?.sandbox ?? true
      }
    };
  }

  // VietQR signed payload
  const transactionId = `VQR${Date.now().toString().slice(-8)}`;
  const vietqrPayload = {
    orderId,
    transferCode,
    amount,
    description: `${transferCode} Thanh toan 3L Tech`,
    transactionId,
    bankCode: 'VCB',
    status: 'SUCCESS'
  };
  const rawString = JSON.stringify(vietqrPayload);
  const sig = computeVietqrHmac(rawString, EPHEMERAL_SANDBOX_KEY);
  const webhookRes = handleVietqrWebhook(
    vietqrPayload,
    { 'x-webhook-signature': sig },
    { allowSandboxEphemeral: true, rawBodyString: rawString }
  );
  const intent = findIntent(orderId, transferCode);
  return {
    statusCode: webhookRes.statusCode,
    body: {
      ok: Boolean(webhookRes.body.ok),
      gateway: 'vietqr',
      webhookResponse: webhookRes.body,
      paymentStatus: intent?.paymentStatus || 'paid',
      transactionId: intent?.transactionId || transactionId,
      verifiedAt: intent?.verifiedAt || new Date().toISOString(),
      sandbox: intent?.sandbox ?? true
    }
  };
}
