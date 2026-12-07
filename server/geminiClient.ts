import { GoogleGenAI, type ContentListUnion } from '@google/genai';

// Danh sách model hợp lệ theo thứ tự ưu tiên: model chính -> model dự phòng
export const MODELS = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;

let cachedAiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  if (!cachedAiClient) {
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

function isRetryableError(err: any): boolean {
  const status = err?.status ?? err?.code ?? err?.error?.code;
  const statusText = String(err?.statusText ?? err?.error?.status ?? '').toUpperCase();
  const message = String(err?.message ?? '').toUpperCase();
  return (
    status === 503 ||
    status === 429 ||
    status === 500 ||
    statusText === 'UNAVAILABLE' ||
    statusText === 'RESOURCE_EXHAUSTED' ||
    statusText === 'INTERNAL' ||
    message.includes('UNAVAILABLE') ||
    message.includes('RESOURCE_EXHAUSTED') ||
    message.includes('"CODE":503') ||
    message.includes('"CODE":429') ||
    message.includes('"CODE":500')
  );
}

export interface GeminiFallbackOptions {
  models?: readonly string[];
  maxRetriesPerModel?: number;
  baseDelayMs?: number;
  systemInstruction?: string;
}

export interface GeminiFallbackResult {
  text: string;
  model: string;
}

/**
 * Hàm gọi Gemini có retry (exponential backoff + jitter) và fallback model.
 * Trả về text & model nếu thành công, hoặc ném lỗi để tầng gọi chuyển sang expert knowledge base.
 */
export async function callGeminiWithFallback(
  prompt: ContentListUnion,
  options: GeminiFallbackOptions = {}
): Promise<GeminiFallbackResult> {
  const ai = getAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured');
  }

  const {
    models = MODELS,
    maxRetriesPerModel = 2, // Mỗi model thử lại tối đa 2 lần (tổng 3 lượt/model)
    baseDelayMs = 1000,
    systemInstruction,
  } = options;

  let lastError: unknown = null;

  for (const model of models) {
    for (let attempt = 0; attempt <= maxRetriesPerModel; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: systemInstruction ? { systemInstruction } : undefined,
        });

        const text = response?.text?.trim();
        if (text) {
          return { text, model };
        }
        throw new Error(`Empty response from model ${model}`);
      } catch (err) {
        lastError = err;

        // Nếu không phải lỗi tạm thời (ví dụ sai API key, lỗi 400 bad request, 404) -> đổi model ngay
        if (!isRetryableError(err)) {
          break;
        }

        // Nếu đã hết số lần retry của model hiện tại -> chuyển sang model dự phòng kế tiếp
        if (attempt === maxRetriesPerModel) {
          console.warn(
            `[Gemini] Model "${model}" thất bại sau ${maxRetriesPerModel + 1} lần thử, chuyển model dự phòng...`
          );
          break;
        }

        // Chờ tăng dần + jitter ngẫu nhiên để tránh nghẽn đồng loạt
        const jitter = Math.floor(Math.random() * 300);
        const delay = baseDelayMs * Math.pow(2, attempt) + jitter;
        console.warn(
          `[Gemini] Model "${model}" gặp lỗi tạm thời (lần ${attempt + 1}), thử lại sau ${delay}ms...`
        );
        await sleep(delay);
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error('All Gemini models failed');
}
