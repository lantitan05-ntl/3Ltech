import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tư vấn hạ tầng mạng Wi-Fi 7 & Switch PoE+');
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
    <section id="lien-he" className="py-16 sm:py-20 bg-[#F4F7FB] border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-700 uppercase block mb-1">
            Kết Nối & Hỗ Trợ Kỹ Thuật
          </span>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A] mb-2">
            Liên Hệ 3L Tech
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Bạn cần tư vấn giải pháp Wi-Fi 7 Mesh, hệ thống Camera LIANYUE, Switch PoE+ nhà xưởng, tổng đài VoIP phòng họp hoặc báo giá NAS & UPS dự án? Đội ngũ kỹ sư 3L Tech luôn sẵn sàng hỗ trợ 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Cards & Showroom Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-700 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#0F172A] mb-1">Showroom & Lab Giải Pháp Mạng</h4>
                <p className="text-slate-600 leading-relaxed font-medium">
                  Lô CN7, Khu công nghiệp An Dương, Phường An Phong, TP Hải Phòng
                </p>
                <span className="text-[11px] text-blue-700 font-medium block mt-1">
                  Có khu vực demo Camera, Switch, Wi-Fi 7, Bộ đàm & bãi đỗ xe rộng rãi
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-700 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#0F172A] mb-1">Hotline & Zalo Kỹ Sư Hạ Tầng</h4>
                <p className="text-slate-600">
                  Tổng đài tư vấn: <strong className="text-[#0F172A]">1900 8829</strong>
                </p>
                <p className="text-slate-600 mt-0.5">
                  Hotline đặt hàng & giao hỏa tốc: <strong className="text-[#0F172A]">0908 123 456</strong>
                </p>
                <a
                  href="tel:19008829"
                  className="inline-block mt-2 text-xs font-semibold text-blue-700 hover:underline"
                >
                  Gọi tư vấn trực tiếp →
                </a>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-700 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#0F172A] mb-1">Email Hỗ Trợ & Báo Giá Dự Án</h4>
                <p className="text-slate-600">support@3ltech.vn</p>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Phản hồi báo giá gói doanh nghiệp, VAT & CO/CQ trong 2 giờ
                </span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-3.5">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-700 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-semibold text-sm text-[#0F172A] mb-1">Giờ Mở Cửa Showroom</h4>
                <p className="text-slate-600">Thứ Hai - Chủ Nhật: 8:00 - 21:00</p>
                <span className="text-[11px] text-blue-700 block mt-0.5">
                  Phục vụ xuyên suốt các ngày cuối tuần & ngày lễ
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-serif font-bold text-[#0F172A]">
                Gửi Yêu Cầu Tư Vấn Giải Pháp & Báo Giá Thiết Bị
              </h3>
            </div>

            {submitted ? (
              <div className="p-8 text-center bg-[#F4F7FB] rounded-xl border border-blue-100 animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                <h4 className="text-base font-semibold text-[#0F172A]">
                  Gửi yêu cầu thành công!
                </h4>
                <p className="text-xs text-slate-600 mt-1.5 max-w-md mx-auto">
                  Cảm ơn bạn đã liên hệ 3L Tech. Kỹ sư tại showroom KCN An Dương sẽ gọi điện hoặc nhắn Zalo tư vấn chi tiết cho bạn trong 15 phút.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 px-4 py-2 bg-blue-700 text-white text-xs font-semibold rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Họ và tên của bạn <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Minh Đức"
                      className="w-full px-3.5 py-3 bg-[#F4F7FB] border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Số điện thoại (có Zalo) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912 345 678"
                      className="w-full px-3.5 py-3 bg-[#F4F7FB] border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Địa chỉ Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@congty.vn"
                      className="w-full px-3.5 py-3 bg-[#F4F7FB] border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                      Nhu cầu hỗ trợ
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#F4F7FB] border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600 cursor-pointer"
                    >
                      <option value="Tư vấn hạ tầng mạng Wi-Fi 7 & Switch PoE+">Tư vấn hạ tầng mạng Wi-Fi 7 & Switch PoE+</option>
                      <option value="Lắp đặt hệ thống Camera Wi-Fi & PoE LIANYUE">Lắp đặt hệ thống Camera Wi-Fi & PoE LIANYUE</option>
                      <option value="Lắp đặt tổng đài VoIP & Phòng họp trực tuyến">Lắp đặt tổng đài VoIP & Phòng họp trực tuyến</option>
                      <option value="Cấu hình Bộ đàm công nghiệp & Gateway 5G">Cấu hình Bộ đàm công nghiệp & Gateway 5G</option>
                      <option value="Triển khai Máy chủ NAS Synology & Bộ lưu điện UPS">Triển khai Máy chủ NAS Synology & Bộ lưu điện UPS</option>
                      <option value="Báo giá dự án VAT & CO/CQ cho nhà máy">Báo giá dự án VAT & CO/CQ cho doanh nghiệp / KCN</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                    Nội dung chi tiết hoặc quy mô hệ thống
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mô tả diện tích văn phòng/nhà xưởng, số lượng camera/thiết bị truy cập hoặc model bạn đang quan tâm..."
                    className="w-full px-3.5 py-3 bg-[#F4F7FB] border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-blue-600 focus:border-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 bg-blue-700 hover:bg-blue-800 text-white text-sm sm:text-base font-semibold rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-sky-200" />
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
