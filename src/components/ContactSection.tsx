import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tư vấn chọn cây phong thủy');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  return (
    <section id="lien-he" className="py-16 sm:py-20 bg-[#F8F9F7] border-b border-[#2A3B2C]/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#3D6944] uppercase block mb-1">
            Kết Nối & Hỗ Trợ
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#162719] mb-2">
            Liên Hệ 3L Garden
          </h2>
          <p className="text-sm sm:text-base text-[#546857] leading-relaxed">
            Bạn cần tư vấn chọn cây hợp mệnh, thiết kế mảng xanh văn phòng hoặc hỗ trợ kỹ thuật nuôi trồng? Đội ngũ kỹ sư 3L Garden luôn sẵn sàng hỗ trợ 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Cards & Showroom Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#EAF0EA] text-[#295632] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#182C1C] mb-1">Vườn Ươm & Showroom</h4>
                <p className="text-[#556D59] leading-relaxed">
                  Số 11 đường số 10, Phường Lưu Kiếm, TP. Hải Phòng
                </p>
                <span className="text-[11px] text-[#2C6236] font-medium block mt-1">
                  Có bãi đỗ xe ô tô rộng rãi & khu thưởng trà bonsai
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#EAF0EA] text-[#295632] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#182C1C] mb-1">Hotline & Zalo Kỹ Sư</h4>
                <p className="text-[#556D59]">
                  Tổng đài tư vấn: <strong className="text-[#182C1C]">1900 8829</strong>
                </p>
                <p className="text-[#556D59] mt-0.5">
                  Hotline đặt hàng gấp: <strong className="text-[#182C1C]">0908 123 456</strong>
                </p>
                <a
                  href="tel:19008829"
                  className="inline-block mt-2 text-xs font-semibold text-[#2C6236] hover:underline"
                >
                  Gọi tư vấn trực tiếp →
                </a>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#EAF0EA] text-[#295632] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#182C1C] mb-1">Email Hỗ Trợ Dự Án</h4>
                <p className="text-[#556D59]">vuon@3lgarden.vn</p>
                <span className="text-[11px] text-[#718874] block mt-0.5">
                  Phản hồi báo giá công trình trong vòng 2 giờ
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#2B402E]/10 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-[#EAF0EA] text-[#295632] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#182C1C] mb-1">Giờ Mở Cửa Vườn</h4>
                <p className="text-[#556D59]">Thứ Hai - Chủ Nhật: 8:00 - 21:00</p>
                <span className="text-[11px] text-[#2C6236] block mt-0.5">
                  Mở cửa xuyên suốt các ngày lễ Tết
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#2B402E]/15 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-[#2B5C33]" />
              <h3 className="text-lg font-serif font-bold text-[#182C1C]">
                Gửi Tin Nhắn / Yêu Cầu Tư Vấn Cây
              </h3>
            </div>

            {submitted ? (
              <div className="p-8 text-center bg-[#F7FAF7] rounded-xl border border-[#2B402E]/15 animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-[#2E6B36] mx-auto mb-3" />
                <h4 className="text-base font-semibold text-[#182C1C]">
                  Gửi yêu cầu thành công!
                </h4>
                <p className="text-xs text-[#526655] mt-1.5 max-w-md mx-auto">
                  Cảm ơn bạn đã liên hệ 3L Garden. Kỹ sư nông nghiệp sẽ gọi điện hoặc nhắn tin Zalo hỗ trợ bạn trong vòng 15 phút.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 px-4 py-2 bg-[#1C3220] text-white text-xs font-semibold rounded-lg hover:bg-[#28482E] transition-colors cursor-pointer"
                >
                  Gửi tin nhắn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                      Họ và tên của bạn <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Minh Đức"
                      className="w-full px-3.5 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                      Số điện thoại (có Zalo) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912 345 678"
                      className="w-full px-3.5 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                      Địa chỉ Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@vidu.com"
                      className="w-full px-3.5 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                      Nhu cầu hỗ trợ
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732] cursor-pointer"
                    >
                      <option value="Tư vấn chọn cây phong thủy">Tư vấn chọn cây phong thủy theo mệnh</option>
                      <option value="Tư vấn cây nội thất chung cư">Tư vấn cây nội thất cho căn hộ/văn phòng</option>
                      <option value="Hỏi mua Bonsai nghệ thuật">Đặt mua tác phẩm Bonsai nghệ thuật</option>
                      <option value="Bác sĩ cây - Chữa cây bị bệnh">Bác sĩ cây - Chữa cây vàng lá/sâu bệnh</option>
                      <option value="Báo giá công trình & dự án">Báo giá dự án xanh cho quán cafe/công ty</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                    Nội dung chi tiết hoặc diện tích phòng
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mô tả không gian (hướng nắng, diện tích, cây bạn yêu thích)..."
                    className="w-full px-3.5 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 bg-[#1C3220] hover:bg-[#28482E] text-white text-sm sm:text-base font-semibold rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Gửi Yêu Cầu Tư Vấn Ngay</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
