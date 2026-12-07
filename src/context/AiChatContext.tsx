import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  source?: 'gemini' | 'fallback' | 'error';
  errorCode?: string;
  errorStatus?: number;
  canRetry?: boolean;
  failedPrompt?: string;
}

interface AiChatContextType {
  isOpen: boolean;
  openChat: (prompt?: string) => void;
  closeChat: () => void;
  toggleChat: () => void;
  messages: ChatMessage[];
  sendMessage: (text: string, options?: { skipUserAppend?: boolean }) => Promise<void>;
  retryMessage: (promptText: string) => Promise<void>;
  isLoading: boolean;
  clearMessages: () => void;
}

const AI_CHAT_STORAGE_KEY = '3l_tech_tplink_ai_chat_v3';
const MAX_CLIENT_AUTO_RETRIES = 1;
const CLIENT_TIMEOUT_MS = 24000;
const API_BASE_URL = String(import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const AI_CHAT_ENDPOINT = `${API_BASE_URL}/api/ai/chat`;

const INITIAL_GREETING: ChatMessage = {
  id: 'greeting',
  role: 'model',
  text: `Xin chào! Mình là **Trợ lý AI & Kỹ Sư Giải Pháp Mạng & Smart Home tại 3L Tech** (Showroom KCN An Dương, TP Hải Phòng). 📡\n\nMình có thể tư vấn theo thông số chuẩn từ **tp-link.com/vn**:\n- 🌐 **Router Wi-Fi 7 / 6 & Wi-Fi Mesh Deco**: Archer BE900, BE550, AX73, Deco BE65, Deco X50...\n- 📶 **Phát Wi-Fi 4G/5G & Mở Rộng Sóng**: Archer NX200 5G, MR600, MiFi M8550, kích sóng RE655BE, RE705X...\n- 🔌 **Switch PoE+ & Camera An Ninh**: Switch Omada SG3428MP, TL-SG1008P, Camera C560WS 4K, C425 Solar, C225...\n- 🔐 **Khóa Cửa, Đèn & Smart Home**: Khóa Tapo DL130, Chuông cửa D235, Đèn Matter L535E/L930-5, Ổ cắm P110M & Robot hút bụi RV70 Pro Ultra...\n- 🎁 **Khuyến mãi hôm nay**: Mã giảm giá **3LTECH10** (-10%), **TPLINKVIP10** (-10%), **TAPOMESH15** (-15%) & **FREESHIP**.\n\nBạn đang tìm dòng thiết bị nào cho gia đình, văn phòng hay nhà xưởng ạ?`,
  timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
  source: 'gemini',
};

interface ApiChatPayload {
  statusCode?: number;
  reply?: string;
  fallbackReply?: string;
  source?: 'gemini' | 'fallback';
  model?: string;
  errorCode?: string;
  message?: string;
  retryable?: boolean;
}

function classifyHttpOrNetworkFailure(
  statusCode: number | null,
  payload: ApiChatPayload | null,
  err?: unknown
): {
  noticeText: string;
  errorCode: string;
  canRetry: boolean;
} {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      noticeText:
        '⚠️ **Mất kết nối Internet**: Thiết bị của bạn hiện đang ngoại tuyến. Vui lòng kiểm tra Wi-Fi hoặc 4G rồi bấm thử lại.',
      errorCode: 'NETWORK_OFFLINE',
      canRetry: true,
    };
  }

  if (err && (err as Error).name === 'AbortError') {
    return {
      noticeText:
        '⚠️ **Hết thời gian chờ phản hồi (HTTP 504)**: Máy chủ AI phản hồi chậm hơn bình thường.',
      errorCode: 'CLIENT_TIMEOUT',
      canRetry: true,
    };
  }

  const code = statusCode ?? payload?.statusCode ?? 0;
  const serverMsg = payload?.message;

  switch (code) {
    case 400:
      return {
        noticeText: `⚠️ **Yêu cầu không hợp lệ (HTTP 400)**: ${serverMsg || 'Nội dung gửi lên không đúng định dạng.'}`,
        errorCode: payload?.errorCode || 'BAD_REQUEST',
        canRetry: false,
      };
    case 401:
      return {
        noticeText: `🔒 **Chưa xác thực API Key (HTTP 401)**: ${serverMsg || 'Vui lòng kiểm tra cấu hình GEMINI_API_KEY trong Settings > Secrets.'}`,
        errorCode: payload?.errorCode || 'UNAUTHORIZED',
        canRetry: false,
      };
    case 403:
      return {
        noticeText: `🔒 **Không có quyền truy cập dịch vụ AI (HTTP 403)**: ${serverMsg || 'API Key hiện tại không đủ quyền gọi model.'}`,
        errorCode: payload?.errorCode || 'PERMISSION_DENIED',
        canRetry: false,
      };
    case 404:
      return {
        noticeText: `⚠️ **Không tìm thấy endpoint hoặc model tư vấn (HTTP 404)**: ${serverMsg || `Đường dẫn ${AI_CHAT_ENDPOINT} hoặc model Gemini chưa được cấu hình đúng.`}`,
        errorCode: payload?.errorCode || 'NOT_FOUND',
        canRetry: false,
      };
    case 429:
      return {
        noticeText: `⏳ **Quá nhiều yêu cầu / Chạm hạn mức (HTTP 429)**: ${serverMsg || 'Hệ thống AI đang giới hạn lượt truy vấn tạm thời.'}`,
        errorCode: payload?.errorCode || 'RATE_LIMITED',
        canRetry: true,
      };
    case 503:
      return {
        noticeText: `⚠️ **Dịch vụ Gemini AI đang quá tải tạm thời (HTTP 503)**: ${serverMsg || 'Máy chủ AI đang có nhiều truy cập cùng lúc.'}`,
        errorCode: payload?.errorCode || 'SERVICE_UNAVAILABLE',
        canRetry: true,
      };
    case 504:
      return {
        noticeText: `⚠️ **Hết thời gian chờ từ máy chủ AI (HTTP 504)**: ${serverMsg || 'Vui lòng thử kết nối lại sau ít giây.'}`,
        errorCode: payload?.errorCode || 'TIMEOUT',
        canRetry: true,
      };
    case 500:
      return {
        noticeText: `⚠️ **Lỗi xử lý phía máy chủ (HTTP 500)**: ${serverMsg || 'Đã xảy ra sự cố nội bộ khi xử lý câu hỏi.'}`,
        errorCode: payload?.errorCode || 'INTERNAL_ERROR',
        canRetry: true,
      };
    default:
      if (code >= 400) {
        return {
          noticeText: `⚠️ **Lỗi kết nối dịch vụ tư vấn (HTTP ${code})**: ${serverMsg || 'Không thể xử lý yêu cầu lúc này.'}`,
          errorCode: payload?.errorCode || `HTTP_${code}`,
          canRetry: code >= 500,
        };
      }
      return {
        noticeText:
          '⚠️ **Không thể kết nối tới máy chủ tư vấn (/api/ai/chat)**: Vui lòng kiểm tra kết nối mạng hoặc thử lại sau vài giây.',
        errorCode: 'CONNECTION_FAILED',
        canRetry: true,
      };
  }
}

const AiChatContext = createContext<AiChatContextType | undefined>(undefined);

export const AiChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(AI_CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return [INITIAL_GREETING];
  });
  const [isLoading, setIsLoading] = useState(false);

  const messagesRef = useRef<ChatMessage[]>(messages);
  useEffect(() => {
    messagesRef.current = messages;
    try {
      localStorage.setItem(AI_CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore storage quota errors
    }
  }, [messages]);

  const sendMessage = async (
    userText: string,
    options: { skipUserAppend?: boolean } = {}
  ) => {
    const trimmed = userText.trim();
    if (!trimmed || isLoading) return;

    const currentHistory = messagesRef.current;
    let workingHistory = currentHistory;

    if (!options.skipUserAppend) {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      };
      workingHistory = [...currentHistory, userMsg];
      messagesRef.current = workingHistory;
      setMessages(workingHistory);
    }

    setIsLoading(true);

    const historyPayload = workingHistory
      .filter((m) => m.id !== 'greeting' && m.source !== 'error')
      .slice(-10)
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    let lastStatusCode: number | null = null;
    let lastPayload: ApiChatPayload | null = null;
    let lastError: unknown = null;

    try {
      for (let attempt = 0; attempt <= MAX_CLIENT_AUTO_RETRIES; attempt++) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);

        try {
          const res = await fetch(AI_CHAT_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: trimmed,
              history: historyPayload,
            }),
            signal: controller.signal,
          });

          clearTimeout(timeoutId);
          lastStatusCode = res.status;

          const rawText = await res.text();
          let parsed: ApiChatPayload | null = null;
          if (rawText) {
            try {
              parsed = JSON.parse(rawText) as ApiChatPayload;
            } catch {
              parsed = null;
            }
          }
          lastPayload = parsed;

          if (!res.ok) {
            console.error('[3L Tech Chat] Request failed:', {
              url: res.url || AI_CHAT_ENDPOINT,
              status: res.status,
              errorCode: parsed?.errorCode || `HTTP_${res.status}`,
              detail: parsed?.message || rawText.slice(0, 250),
            });
          }

          if (res.ok && parsed?.reply) {
            const botMsg: ChatMessage = {
              id: `bot-${Date.now()}`,
              role: 'model',
              text: parsed.reply,
              timestamp: new Date().toLocaleTimeString('vi-VN', {
                hour: '2-digit',
                minute: '2-digit',
              }),
              source: parsed.source || 'gemini',
            };
            setMessages((prev) => [...prev, botMsg]);
            return;
          }

          if (res.ok && !parsed?.reply) {
            lastPayload = {
              statusCode: 500,
              errorCode: 'INVALID_RESPONSE',
              message: 'Phản hồi từ máy chủ không chứa nội dung câu trả lời.',
              retryable: true,
            };
          }

          // Retry once ONLY on retryable server errors (503/500/504) if budget remains
          const isRetryableHttp =
            res.status === 503 || res.status === 500 || res.status === 504;
          if (isRetryableHttp && attempt < MAX_CLIENT_AUTO_RETRIES) {
            await new Promise((r) => setTimeout(r, 700));
            continue;
          }

          break;
        } catch (fetchErr) {
          clearTimeout(timeoutId);
          lastError = fetchErr;
          if (attempt < MAX_CLIENT_AUTO_RETRIES && (!navigator || navigator.onLine !== false)) {
            await new Promise((r) => setTimeout(r, 700));
            continue;
          }
          break;
        }
      }

      const classified = classifyHttpOrNetworkFailure(lastStatusCode, lastPayload, lastError);
      const fallbackBody = lastPayload?.fallbackReply
        ? `\n\n${lastPayload.fallbackReply}`
        : '';

      const errorBotMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        role: 'model',
        text: `${classified.noticeText}${fallbackBody}`,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        source: lastPayload?.fallbackReply ? 'fallback' : 'error',
        errorCode: classified.errorCode,
        errorStatus: lastStatusCode ?? undefined,
        canRetry: classified.canRetry,
        failedPrompt: trimmed,
      };
      setMessages((prev) => [...prev, errorBotMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const retryMessage = async (promptText: string) => {
    await sendMessage(promptText, { skipUserAppend: true });
  };

  const openChat = (prompt?: string) => {
    setIsOpen(true);
    if (prompt && prompt.trim()) {
      setTimeout(() => {
        void sendMessage(prompt);
      }, 100);
    }
  };

  const closeChat = () => setIsOpen(false);
  const toggleChat = () => setIsOpen((prev) => !prev);

  const clearMessages = () => {
    messagesRef.current = [INITIAL_GREETING];
    setMessages([INITIAL_GREETING]);
    try {
      localStorage.removeItem(AI_CHAT_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <AiChatContext.Provider
      value={{
        isOpen,
        openChat,
        closeChat,
        toggleChat,
        messages,
        sendMessage,
        retryMessage,
        isLoading,
        clearMessages,
      }}
    >
      {children}
    </AiChatContext.Provider>
  );
};

export const useAiChat = () => {
  const context = useContext(AiChatContext);
  if (!context) {
    throw new Error('useAiChat must be used within an AiChatProvider');
  }
  return context;
};
