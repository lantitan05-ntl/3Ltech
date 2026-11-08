import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  Bot,
  User,
  ShoppingBag,
  ExternalLink,
  ChevronDown,
  Sprout,
  HelpCircle,
  Copy,
  Check,
  PhoneCall,
  Volume2,
} from 'lucide-react';
import { useAiChat, ChatMessage } from '../context/AiChatContext';
import { useCart } from '../context/CartContext';
import { PLANT_PRODUCTS } from '../data/plants';

const SUGGESTED_QUESTIONS = [
  { icon: '🌿', text: 'Cây hợp mệnh Mộc & Hỏa để bàn làm việc' },
  { icon: '💧', text: 'Bao lâu nên tưới nước cây Monstera một lần?' },
  { icon: '🍂', text: 'Lá cây Bàng Singapore bị vàng đốm nâu thì xử lý sao?' },
  { icon: '🎁', text: 'Có mã giảm giá nào cho đơn hàng hôm nay?' },
  { icon: '📍', text: 'Địa chỉ showroom 3L Garden ở Hải Phòng?' },
];

export const AiChatWidget: React.FC = () => {
  const { isOpen, toggleChat, closeChat, messages, sendMessage, isLoading, clearMessages } = useAiChat();
  const { setSelectedProduct } = useCart();
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeakingId, setIsSpeakingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Focus textarea when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        textareaRef.current?.focus();
      }, 200);
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!inputText.trim() || isLoading) return;
    sendMessage(inputText);
    setInputText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSpeak = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeakingId === id) {
      window.speechSynthesis.cancel();
      setIsSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#_`]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'vi-VN';
    utterance.rate = 1.0;
    utterance.onend = () => setIsSpeakingId(null);
    utterance.onerror = () => setIsSpeakingId(null);
    setIsSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Find products mentioned in text to display clickable mini cards
  const getMentionedProducts = (text: string) => {
    const lower = text.toLowerCase();
    return PLANT_PRODUCTS.filter((p) => {
      const matchName = lower.includes(p.name.toLowerCase());
      const matchViet = lower.includes(p.vietnameseName.toLowerCase());
      return matchName || matchViet;
    }).slice(0, 2);
  };

  // Format message text with basic markdown
  const renderFormattedText = (raw: string) => {
    const lines = raw.split('\n');
    return lines.map((line, idx) => {
      // Empty line
      if (!line.trim()) {
        return <div key={idx} className="h-2" />;
      }

      // Bullet points
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
      const cleanLine = isBullet ? line.trim().substring(2) : line;

      // Parse bold **text**
      const parts = cleanLine.split(/(\*\*.*?\*\*)/g);
      const parsedContent = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={pIdx} className="font-semibold text-[#142918]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      if (isBullet) {
        return (
          <div key={idx} className="flex items-start gap-1.5 my-1 pl-1">
            <span className="text-[#36683E] text-xs leading-5 shrink-0">●</span>
            <span className="text-xs leading-relaxed text-[#2C3F2F]">{parsedContent}</span>
          </div>
        );
      }

      return (
        <p key={idx} className="text-xs leading-relaxed text-[#2C3F2F] my-0.5">
          {parsedContent}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-16 right-3 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2">
        {!isOpen && (
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-full shadow-md border border-[#2D5A34]/20 text-xs font-medium text-[#1A3320] animate-bounce duration-1000">
            <span className="w-2 h-2 rounded-full bg-[#3FB85B] animate-pulse" />
            <span>Tư vấn cây cảnh AI</span>
          </div>
        )}
        <button
          onClick={toggleChat}
          aria-label={isOpen ? 'Đóng cửa sổ tư vấn AI' : 'Mở cuộc trò chuyện với AI 3L Garden'}
          className={`relative group w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg sm:shadow-xl transition-all duration-300 cursor-pointer ${
            isOpen
              ? 'bg-[#1C3220] text-white rotate-90 scale-95 hover:bg-[#28482E]'
              : 'bg-gradient-to-tr from-[#172D1B] via-[#24472A] to-[#3B7244] text-white hover:scale-105 hover:shadow-2xl'
          }`}
        >
          {isOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          ) : (
            <>
              <div className="relative">
                <Sprout className="w-5 h-5 sm:w-6 sm:h-6 text-[#7BDE8F] group-hover:rotate-12 transition-transform duration-300" />
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300 absolute -top-1 -right-1 animate-pulse" />
              </div>
              {/* Online Pulse Dot */}
              <span className="absolute top-0 right-0 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-[#4ADE80] border-2 border-white rounded-full" />
            </>
          )}
        </button>
      </div>

      {/* Chat Window / Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cửa sổ trò chuyện với Trợ lý AI 3L Garden"
          className="fixed bottom-16 sm:bottom-24 right-2 sm:right-6 z-50 w-[calc(100vw-1rem)] sm:w-[420px] max-h-[calc(100vh-5rem)] sm:max-h-[620px] h-[540px] sm:h-[580px] bg-[#FDFEFC] rounded-2xl shadow-2xl border border-[#2B402E]/20 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          {/* Header */}
          <div className="bg-[#172D1B] text-white px-4 py-3.5 flex items-center justify-between border-b border-[#2D5A34]/30 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-xl bg-[#24472A] border border-[#4B8355]/40 flex items-center justify-center text-[#73CE87]">
                <Sprout className="w-5 h-5" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#4ADE80] border-2 border-[#172D1B] rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-semibold text-white tracking-wide">
                    Trợ Lý Cây Cảnh 3L Garden
                  </h3>
                  <span className="px-1.5 py-0.2 bg-[#316139] text-[#A6E6B3] text-[10px] font-mono rounded">
                    AI 24/7
                  </span>
                </div>
                <p className="text-[11px] text-[#A9C4AD] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                  Showroom Lưu Kiếm, Hải Phòng
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={clearMessages}
                title="Làm mới cuộc trò chuyện"
                className="p-1.5 text-[#B8D3BC] hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                aria-label="Làm mới trò chuyện"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={closeChat}
                title="Đóng chat"
                className="p-1.5 text-[#B8D3BC] hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                aria-label="Đóng cửa sổ"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F9FAF8]">
            {/* Introductory notice */}
            <div className="bg-[#EBF2EB] border border-[#2D5A34]/15 rounded-xl p-2.5 text-[11px] text-[#2F4F35] flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#3D7446] shrink-0" />
                <span>Hỏi về phong thủy mệnh, lịch tưới nước, trị vàng lá & mã giảm giá.</span>
              </div>
            </div>

            {/* Conversation History */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              const mentionedProducts = !isUser ? getMentionedProducts(msg.text) : [];

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-1`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-xs ${
                      isUser
                        ? 'bg-[#1C3220] text-white rounded-br-xs'
                        : 'bg-white border border-[#2B402E]/10 rounded-bl-xs text-[#182C1C]'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-xs leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="space-y-1">
                        {renderFormattedText(msg.text)}

                        {/* Interactive Product Mention Cards */}
                        {mentionedProducts.length > 0 && (
                          <div className="mt-2.5 pt-2 border-t border-[#2A3B2C]/10 space-y-1.5">
                            <span className="text-[10px] font-semibold text-[#3C6E44] uppercase tracking-wider block">
                              Sản phẩm tại vườn:
                            </span>
                            {mentionedProducts.map((prod) => (
                              <div
                                key={prod.id}
                                onClick={() => setSelectedProduct(prod)}
                                className="flex items-center justify-between p-1.5 bg-[#F4F7F4] hover:bg-[#EAF0EA] rounded-lg border border-[#2D5A34]/15 transition-all cursor-pointer group"
                              >
                                <div className="flex items-center gap-2">
                                  <img
                                    src={prod.image}
                                    alt={prod.name}
                                    className="w-8 h-8 rounded object-cover"
                                  />
                                  <div>
                                    <div className="text-[11px] font-semibold text-[#172D1B] group-hover:text-[#2D5A34] transition-colors line-clamp-1">
                                      {prod.name}
                                    </div>
                                    <div className="text-[10px] text-[#556D58]">
                                      {prod.price.toLocaleString('vi-VN')}₫ · {prod.fengShuiElement}
                                    </div>
                                  </div>
                                </div>
                                <span className="text-[10px] font-semibold text-[#2A5932] group-hover:underline flex items-center gap-0.5 shrink-0 pr-1">
                                  Xem <ExternalLink className="w-2.5 h-2.5" />
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Message Utility Bar */}
                  <div className="flex items-center gap-2 px-1 text-[10px] text-[#7B917F]">
                    <span>{msg.timestamp}</span>
                    {!isUser && (
                      <>
                        <span>·</span>
                        <button
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="hover:text-[#182C1C] transition-colors flex items-center gap-0.5 cursor-pointer"
                          title="Sao chép câu trả lời"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-2.5 h-2.5 text-emerald-600" />
                              <span className="text-emerald-700">Đã chép</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-2.5 h-2.5" />
                              <span>Chép</span>
                            </>
                          )}
                        </button>
                        <span>·</span>
                        <button
                          onClick={() => handleSpeak(msg.id, msg.text)}
                          className="hover:text-[#182C1C] transition-colors flex items-center gap-0.5 cursor-pointer"
                          title="Đọc bằng giọng nói"
                        >
                          <Volume2 className="w-2.5 h-2.5" />
                          <span>{isSpeakingId === msg.id ? 'Dừng' : 'Đọc'}</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {/* AI Typing Indicator */}
            {isLoading && (
              <div className="flex items-start gap-2">
                <div className="bg-white border border-[#2B402E]/10 rounded-2xl rounded-bl-xs px-4 py-3 shadow-xs flex items-center gap-2 text-xs text-[#405C45]">
                  <Sprout className="w-4 h-4 text-[#3D7446] animate-spin" />
                  <span>Chuyên gia 3L Garden đang soạn câu trả lời...</span>
                  <div className="flex gap-1 ml-1">
                    <span className="w-1.5 h-1.5 bg-[#407B49] rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-[#407B49] rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-[#407B49] rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Pills */}
          <div className="px-3 py-2 bg-[#F3F6F2] border-t border-[#2A3B2C]/10 overflow-x-auto no-scrollbar shrink-0">
            <div className="flex gap-1.5 whitespace-nowrap">
              {SUGGESTED_QUESTIONS.map((sug, i) => (
                <button
                  key={i}
                  disabled={isLoading}
                  onClick={() => sendMessage(sug.text)}
                  className="px-2.5 py-1 bg-white hover:bg-[#E5ECE4] text-[#1E3723] border border-[#2A3B2C]/10 rounded-full text-[11px] font-medium transition-colors flex items-center gap-1 shadow-xs cursor-pointer disabled:opacity-50"
                >
                  <span>{sug.icon}</span>
                  <span>{sug.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input Box Area */}
          <div className="p-3 bg-white border-t border-[#2A3B2C]/10 shrink-0">
            <div className="relative flex items-center bg-[#F7F9F7] border border-[#2A3B2C]/15 rounded-xl focus-within:border-[#2D5A34] focus-within:ring-1 focus-within:ring-[#2D5A34] transition-all">
              <textarea
                ref={textareaRef}
                rows={1}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Hỏi về cây phong thủy, tưới nước, mã ưu đãi..."
                disabled={isLoading}
                className="flex-1 py-2.5 pl-3.5 pr-10 bg-transparent text-xs text-[#142617] placeholder-[#798F7C] focus:outline-none resize-none max-h-24"
              />
              <button
                onClick={handleSend}
                disabled={!inputText.trim() || isLoading}
                aria-label="Gửi câu hỏi"
                className="absolute right-1.5 p-2 bg-[#1C3220] hover:bg-[#2A4C2F] disabled:bg-[#D5DDD6] text-white rounded-lg transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#718574] px-1">
              <span>Nhấn Enter để gửi · Shift+Enter xuống dòng</span>
              <a
                href="tel:19008829"
                className="text-[#2B5C33] hover:underline flex items-center gap-0.5"
              >
                <PhoneCall className="w-2.5 h-2.5" /> Hotline 1900 8829
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
