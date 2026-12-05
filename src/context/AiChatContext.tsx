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

const AI_CHAT_STORAGE_KEY = '3l_tech_ai_chat_v1';

const INITIAL_GREETING: ChatMessage = {
  id: 'greeting',
  role: 'model',
  text: `Xin chào! Mình là **Trợ lý AI & Kỹ Sư Giải Pháp Mạng 3L Tech** tại TP Hải Phòng. 📡\n\nMình có thể hỗ trợ bạn:\n- 🌐 **Hạ tầng Mạng & Wi-Fi 7**: Tư vấn Router ASUS/TP-Link Deco Wi-Fi 7, Switch PoE+ Cisco Catalyst & UniFi chuẩn Rack 10G SFP+.\n- 📞 **Truyền thông & Bộ đàm 5G**: Tổng đài VoIP Yealink, Hội nghị truyền hình Poly 4K, Gateway 5G Peplink & Bộ đàm Motorola IP68.\n- 🔋 **Lưu trữ & Điện tử công nghiệp**: Máy chủ NAS Synology DS923+ & Bộ lưu điện sóng sin thuần APC Smart-UPS.\n- 🎁 **Khuyến mãi hôm nay**: Mã giảm giá **3LTECH10** (-10%), **SWITCHVIP10** (-10%) & **FREESHIP**.\n\nBạn đang tìm thiết bị mạng, truyền thông hay giải pháp lưu trữ cho gia đình, văn phòng hay nhà xưởng ạ?`,
  timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
  source: 'gemini',
};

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

  useEffect(() => {
    try {
      localStorage.setItem(AI_CHAT_STORAGE_KEY, JSON.stringify(messages));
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
      localStorage.removeItem(AI_CHAT_STORAGE_KEY);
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
        text: data.reply || 'Dạ 3L Tech đã ghi nhận câu hỏi. Kỹ sư mạng sẽ liên hệ lại qua hotline 1900 8829.',
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        source: data.source,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('AI chat failed:', err);
      const errorMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        role: 'model',
        text: `Dạ 3L Tech rất tiếc vì đường truyền tư vấn đang gián đoạn tạm thời. Bạn có thể gọi trực tiếp Hotline **1900 8829** (miễn cước) hoặc ghé showroom tại **Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng** để được kỹ sư hỗ trợ tức thì nhé! 📡`,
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
