import { GoogleGenAI, ThinkingLevel, type ContentListUnion } from '@google/genai';

// Danh sách model hợp lệ theo thứ tự ưu tiên: model chính -> model dự phòng
export const MODELS = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;

let cachedAiClient: GoogleGenAI | null = null;
let cachedKeySignature = '';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  if (!cachedAiClient || cachedKeySignature !== apiKey) {
    cachedKeySignature = apiKey;
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedAiClient;
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface ClassifiedGeminiError {
  statusCode: 400 | 401 | 403 | 429 | 500 | 503 | 504;
  errorCode:
    | 'BAD_REQUEST'
    | 'API_KEY_INVALID'
    | 'UNAUTHORIZED'
    | 'PERMISSION_DENIED'
    | 'RATE_LIMITED'
    | 'INTERNAL_ERROR'
    | 'SERVICE_UNAVAILABLE'
    | 'TIMEOUT';
  message: string;
  retryable: boolean;
}

export function classifyGeminiError(err: any): ClassifiedGeminiError {
  const rawStatus = Number(err?.status ?? err?.code ?? err?.error?.code ?? 0);
  const statusText = String(err?.statusText ?? err?.error?.status ?? '').toUpperCase();
  const msg = String(err?.message ?? '');
  const upperMsg = msg.toUpperCase();

  if (err?.name === 'GeminiTimeoutError' || upperMsg.includes('TIMEOUT') || rawStatus === 504) {
    return {
      statusCode: 504,
      errorCode: 'TIMEOUT',
      message: 'Yêu cầu tới Gemini AI vượt quá thời gian chờ phản hồi (HTTP 504).',
      retryable: true,
    };
  }

  if (
    rawStatus === 401 ||
    statusText === 'UNAUTHENTICATED' ||
    upperMsg.includes('UNAUTHENTICATED') ||
    upperMsg.includes('API KEY IS NOT CONFIGURED')
  ) {
    return {
      statusCode: 401,
      errorCode: 'UNAUTHORIZED',
      message: 'Chưa xác thực được Gemini API Key (HTTP 401). Vui lòng kiểm tra Settings > Secrets.',
      retryable: false,
    };
  }

  if (
    rawStatus === 403 ||
    statusText === 'PERMISSION_DENIED' ||
    upperMsg.includes('PERMISSION_DENIED')
  ) {
    return {
      statusCode: 403,
      errorCode: 'PERMISSION_DENIED',
      message: 'API Key không đủ quyền truy cập model Gemini (HTTP 403). Vui lòng kiểm tra Settings > Secrets.',
      retryable: false,
    };
  }

  if (upperMsg.includes('API_KEY_INVALID') || upperMsg.includes('API KEY NOT VALID')) {
    return {
      statusCode: 400,
      errorCode: 'API_KEY_INVALID',
      message: 'Gemini API Key không hợp lệ (HTTP 400). Vui lòng cập nhật lại trong Settings > Secrets.',
      retryable: false,
    };
  }

  if (rawStatus === 400 || statusText === 'INVALID_ARGUMENT') {
    return {
      statusCode: 400,
      errorCode: 'BAD_REQUEST',
      message: 'Dữ liệu gửi lên Gemini API không hợp lệ (HTTP 400).',
      retryable: false,
    };
  }

  if (
    rawStatus === 429 ||
    statusText === 'RESOURCE_EXHAUSTED' ||
    upperMsg.includes('RESOURCE_EXHAUSTED') ||
    upperMsg.includes('QUOTA')
  ) {
    return {
      statusCode: 429,
      errorCode: 'RATE_LIMITED',
      message: 'Gemini API đang đạt giới hạn lượt gọi / hạn mức quota (HTTP 429).',
      retryable: true,
    };
  }

  if (
    rawStatus === 503 ||
    statusText === 'UNAVAILABLE' ||
    upperMsg.includes('UNAVAILABLE') ||
    upperMsg.includes('HIGH DEMAND') ||
    upperMsg.includes('"CODE":503')
  ) {
    return {
      statusCode: 503,
      errorCode: 'SERVICE_UNAVAILABLE',
      message: 'Máy chủ Gemini AI hiện đang quá tải tạm thời (HTTP 503).',
      retryable: true,
    };
  }

  return {
    statusCode: 500,
    errorCode: 'INTERNAL_ERROR',
    message: 'Lỗi xử lý phản hồi từ dịch vụ AI (HTTP 500).',
    retryable: true,
  };
}

function isRetryableError(err: any): boolean {
  const classified = classifyGeminiError(err);
  // 429 is retried once or handled by switching model; 503/500/504 are transient
  return classified.retryable;
}

async function generateWithTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const timeoutErr = new Error(`Gemini request timeout after ${timeoutMs}ms (${label})`);
      timeoutErr.name = 'GeminiTimeoutError';
      reject(timeoutErr);
    }, timeoutMs);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export interface GeminiFallbackOptions {
  models?: readonly string[];
  maxRetriesPerModel?: number;
  baseDelayMs?: number;
  perAttemptTimeoutMs?: number;
  totalBudgetMs?: number;
  systemInstruction?: string;
}

export interface GeminiFallbackResult {
  text: string;
  model: string;
}

/**
 * Hàm gọi Gemini có giới hạn thời gian từng lượt + tổng ngân sách thời gian,
 * retry (exponential backoff + jitter) và fallback model để tránh treo kết nối proxy.
 */
export async function callGeminiWithFallback(
  prompt: ContentListUnion,
  options: GeminiFallbackOptions = {}
): Promise<GeminiFallbackResult> {
  const ai = getAiClient();
  if (!ai) {
    const authErr: any = new Error('GEMINI_API_KEY is not configured');
    authErr.status = 401;
    throw authErr;
  }

  const {
    models = MODELS,
    maxRetriesPerModel = 1, // Tối đa 2 lượt/model (khởi đầu + 1 retry) để đảm bảo phản hồi nhanh
    baseDelayMs = 400,
    perAttemptTimeoutMs = 5500,
    totalBudgetMs = 17500,
    systemInstruction,
  } = options;

  const startedAt = Date.now();
  let lastError: unknown = null;

  for (const model of models) {
    for (let attempt = 0; attempt <= maxRetriesPerModel; attempt++) {
      const remainingBudget = totalBudgetMs - (Date.now() - startedAt);
      if (remainingBudget <= 1000) {
        console.warn(`[Gemini] Hết ngân sách thời gian (${totalBudgetMs}ms), dừng thử thêm model.`);
        break;
      }

      const attemptTimeout = Math.min(perAttemptTimeoutMs, remainingBudget);

      try {
        const config: Record<string, unknown> = {};
        if (systemInstruction) {
          config.systemInstruction = systemInstruction;
        }
        if (model === 'gemini-4-hydrogen') {
          config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
        }

        const response = await generateWithTimeout(
          ai.models.generateContent({
            model,
            contents: prompt,
            config: Object.keys(config).length > 0 ? config : undefined,
          }),
          attemptTimeout,
          model
        );

        const text = response?.text?.trim();
        if (text) {
          return { text, model };
        }
        throw new Error(`Empty response from model ${model}`);
      } catch (err) {
        lastError = err;

        // Nếu là lỗi cấu hình / auth / bad request -> không retry, trả lỗi ngay nếu 401/403/400 key
        const classified = classifyGeminiError(err);
        if (classified.statusCode === 401 || classified.statusCode === 403 || classified.errorCode === 'API_KEY_INVALID') {
          throw err;
        }

        // Nếu lượt gọi vừa bị timeout -> chuyển ngay sang model dự phòng để kịp thời gian phản hồi
        if (classified.errorCode === 'TIMEOUT') {
          console.warn(`[Gemini] Model "${model}" vượt ${attemptTimeout}ms, chuyển sang model dự phòng...`);
          break;
        }

        if (!isRetryableError(err)) {
          break;
        }

        if (attempt === maxRetriesPerModel) {
          console.warn(
            `[Gemini] Model "${model}" thất bại (${classified.errorCode}) sau ${maxRetriesPerModel + 1} lượt thử, chuyển model dự phòng...`
          );
          break;
        }

        const jitter = Math.floor(Math.random() * 200);
        const delay = Math.min(baseDelayMs * Math.pow(2, attempt) + jitter, 1200);
        if (totalBudgetMs - (Date.now() - startedAt) <= delay + 1500) {
          break;
        }
        console.warn(
          `[Gemini] Model "${model}" gặp lỗi ${classified.errorCode} (lần ${attempt + 1}), thử lại sau ${delay}ms...`
        );
        await sleep(delay);
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error('All Gemini models failed');
}
