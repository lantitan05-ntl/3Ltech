import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  source?: 'gemini' | 'fallback';
}

interface AiChatContextType {
  isOpen: boolean;
  openChat: (prompt?: string) => void;
  closeChat: () => void;
  toggleChat: () => void;
  messages: ChatMessage[];
  sendMessage: (text: string) => Promise<void>;
  isLoading: boolean;
  clearMessages: () => void;
}

const INITIAL_GREETING: ChatMessage = {
  id: 'greeting',
  role: 'model',
  text: `Xin chào! Mình là **Trợ lý AI & Chuyên gia Cây cảnh 3L Garden** tại TP. Hải Phòng. 🌿\n\nMình có thể hỗ trợ bạn:\n- 🎋 **Chọn cây phong thủy**: Cây hợp mệnh Kim, Mộc, Thủy, Hỏa, Thổ & hướng nhà.\n- 💧 **Kỹ thuật chăm sóc**: Tần suất tưới nước, ánh sáng, phòng ngừa vàng lá, úng rễ.\n- 🎁 **Khuyến mãi hôm nay**: Mã giảm giá **3LGARDEN** (-10%), **FREESHIP** (đơn từ 500k).\n- 📦 **Đặt mua & Vận chuyển**: Giao hỏa tốc 2-4h tại Hải Phòng, bảo hành 30 ngày.\n\nBạn đang quan tâm đến không gian nào (bàn làm việc, phòng khách, ban công) hay loại cây nào ạ?`,
  timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
  source: 'gemini',
};

const AiChatContext = createContext<AiChatContextType | undefined>(undefined);

export const AiChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('3l_garden_ai_chat');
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

  useEffect(() => {
    try {
      localStorage.setItem('3l_garden_ai_chat', JSON.stringify(messages));
    } catch {
      // ignore storage quota errors
    }
  }, [messages]);

  const openChat = (prompt?: string) => {
    setIsOpen(true);
    if (prompt && prompt.trim()) {
      setTimeout(() => {
        sendMessage(prompt);
      }, 100);
    }
  };

  const closeChat = () => setIsOpen(false);
  const toggleChat = () => setIsOpen((prev) => !prev);

  const clearMessages = () => {
    setMessages([INITIAL_GREETING]);
    try {
      localStorage.removeItem('3l_garden_ai_chat');
    } catch {
      // ignore
    }
  };

  const sendMessage = async (userText: string) => {
    const trimmed = userText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setIsLoading(true);

    try {
      // Prepare history payload for server-side Gemini
      const historyPayload = newHistory.slice(-8).map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: data.reply || 'Dạ 3L Garden đã ghi nhận câu hỏi. Kỹ sư vườn sẽ liên hệ lại qua hotline 1900 8829.',
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('AI chat failed:', err);
      // Friendly in-chat fallback
      const errorMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        role: 'model',
        text: `Dạ 3L Garden rất tiếc vì đường truyền tư vấn đang gián đoạn tạm thời. Bạn có thể gọi trực tiếp Hotline **1900 8829** (miễn cước) hoặc ghé showroom tại **Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng** để được kỹ sư hỗ trợ tức thì nhé! 🌿`,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        source: 'fallback',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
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
