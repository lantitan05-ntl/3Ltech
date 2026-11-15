import React, { useState, useRef, useEffect } from 'react';
import { X, Send, LogOut, MessageCircle } from 'lucide-react';
import { useAiChat } from '../context/AiChatContext';

export const AiChatWidget: React.FC = () => {
  const { isOpen, toggleChat, closeChat, messages, sendMessage, isLoading, clearMessages } = useAiChat();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    sendMessage(inputText);
    setInputText('');
  };

  const handleExitConsultation = () => {
    clearMessages();
    closeChat();
  };

  const renderBasicText = (raw: string) => {
    return raw.split('\n').map((line, idx) => {
      if (!line.trim()) return <div key={idx} className="h-1.5" />;
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={idx} className="text-xs leading-relaxed">
          {parts.map((part, pIdx) =>
            part.startsWith('**') && part.endsWith('**') ? (
              <strong key={pIdx} className="font-semibold">
                {part.slice(2, -2)}
              </strong>
            ) : (
              part
            )
          )}
        </p>
      );
    });
  };

  return (
    <>
      {/* Basic Floating Chat Launcher */}
      <div className="fixed bottom-16 right-3 sm:bottom-5 sm:right-5 z-40">
        <button
          type="button"
          onClick={toggleChat}
          aria-label={isOpen ? 'Đóng khung tư vấn AI' : 'Mở khung tư vấn AI'}
          title="Tư vấn cây cảnh AI"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#1C3220] hover:bg-[#28482E] text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        </button>
      </div>

      {/* Basic Chat Box */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Khung chat trợ lý AI 3L Garden"
          className="fixed bottom-16 sm:bottom-20 right-2 sm:right-5 z-50 w-[calc(100vw-1rem)] sm:w-[340px] h-[420px] max-h-[calc(100vh-5.5rem)] bg-white rounded-xl shadow-xl border border-[#2B402E]/20 flex flex-col overflow-hidden"
        >
          {/* Basic Header with Exit Consultation icon beside X */}
          <div className="bg-[#1C3220] text-white px-3.5 py-2.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <MessageCircle className="w-4 h-4 text-[#8CE29E] shrink-0" />
              <h3 className="text-sm font-semibold truncate">Trợ Lý Tư Vấn AI</h3>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleExitConsultation}
                title="Thoát khỏi cuộc tư vấn với AI"
                aria-label="Thoát khỏi cuộc tư vấn với AI"
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={closeChat}
                title="Đóng khung chat"
                aria-label="Đóng khung chat"
                className="p-1.5 text-white/80 hover:text-white hover:bg-white/15 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-[#F8F9F7]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3 py-2 ${
                      isUser
                        ? 'bg-[#1C3220] text-white'
                        : 'bg-white border border-[#2B402E]/15 text-[#182C1C]'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="space-y-0.5">{renderBasicText(msg.text)}</div>
                    )}
                  </div>
                  <span className="text-[10px] text-[#7B917F] mt-0.5 px-1">{msg.timestamp}</span>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start">
                <div className="bg-white border border-[#2B402E]/15 rounded-xl px-3 py-2 text-xs text-[#405C45]">
                  Đang trả lời...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Basic Input Bar */}
          <form
            onSubmit={handleSend}
            className="p-2.5 bg-white border-t border-[#2B402E]/15 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Nhập câu hỏi tư vấn..."
              disabled={isLoading}
              className="flex-1 px-3 py-2 bg-[#F7F9F7] border border-[#2B402E]/15 rounded-lg text-xs text-[#142617] placeholder-[#798F7C] focus:outline-none focus:border-[#2D5A34]"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              aria-label="Gửi"
              className="p-2 bg-[#1C3220] hover:bg-[#2A4C2F] disabled:bg-[#D5DDD6] text-white rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
