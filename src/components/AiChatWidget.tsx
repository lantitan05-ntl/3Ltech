import React, { useState, useRef, useEffect } from 'react';
import { X, Send, LogOut, MessageCircle, RotateCcw } from 'lucide-react';
import { useAiChat } from '../context/AiChatContext';

export const AiChatWidget: React.FC = () => {
  const {
    isOpen,
    toggleChat,
    closeChat,
    messages,
    sendMessage,
    retryMessage,
    isLoading,
    clearMessages,
  } = useAiChat();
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
          title="Tư vấn thiết bị mạng & camera AI"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-blue-700 hover:bg-blue-800 text-white flex items-center justify-center shadow-lg border border-blue-400/30 transition-colors cursor-pointer"
        >
          {isOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5 text-sky-200" />}
        </button>
      </div>

      {/* Basic Chat Box */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Khung chat trợ lý AI 3L Tech"
          className="fixed bottom-16 sm:bottom-20 right-2 sm:right-5 z-50 w-[calc(100vw-1rem)] sm:w-[340px] h-[420px] max-h-[calc(100vh-5.5rem)] bg-white rounded-xl shadow-xl border border-slate-200 flex flex-col overflow-hidden"
        >
          {/* Basic Header with Exit Consultation icon beside X */}
          <div className="bg-[#0B1F3A] text-white px-3.5 py-2.5 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <MessageCircle className="w-4 h-4 text-sky-300 shrink-0" />
              <h3 className="text-sm font-semibold truncate">Trợ Lý Tư Vấn 3L Tech</h3>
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
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5 bg-[#F4F7FB]">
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
                        ? 'bg-blue-700 text-white'
                        : msg.source === 'error'
                        ? 'bg-amber-50 border border-amber-200 text-[#0F172A]'
                        : 'bg-white border border-slate-200 text-[#0F172A]'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="space-y-0.5">{renderBasicText(msg.text)}</div>
                    )}

                    {!isUser && msg.canRetry && msg.failedPrompt && (
                      <div className="mt-2 pt-1.5 border-t border-slate-200/80 flex items-center justify-end">
                        <button
                          type="button"
                          disabled={isLoading}
                          onClick={() => void retryMessage(msg.failedPrompt!)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 hover:bg-blue-100 disabled:opacity-50 text-blue-700 border border-blue-200 text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Thử kết nối lại AI</span>
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-0.5 px-1">{msg.timestamp}</span>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-start">
                <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-600">
                  Đang trả lời...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Basic Input Bar */}
          <form
            onSubmit={handleSend}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Hỏi về Router TP-Link, Deco Mesh, 4G, Kích sóng, Switch, Tapo..."
              disabled={isLoading}
              className="flex-1 px-3 py-2 bg-[#F4F7FB] border border-slate-200 rounded-lg text-xs text-[#0F172A] placeholder-slate-400 focus:outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              aria-label="Gửi"
              className="p-2 bg-blue-700 hover:bg-blue-800 disabled:bg-slate-300 text-white rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
            >
              <Send className="w-4 h-4 text-sky-200" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
