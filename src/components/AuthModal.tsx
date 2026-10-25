import React, { useState } from 'react';
import { X, Lock, Mail, User, Phone, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AuthModal: React.FC = () => {
  const { isAuthOpen, closeAuth, authMode, openAuth, login, register } = useAuth();

  const [loginInput, setLoginInput] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isAuthOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!loginInput.trim()) {
      setErrorMsg('Vui lòng nhập Tên tài khoản, Email hoặc Số điện thoại');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Vui lòng nhập mật khẩu');
      return;
    }

    const res = login(loginInput, loginPassword);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setSuccessMsg(null);
      }, 1800);
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!regName.trim()) {
      setErrorMsg('Vui lòng nhập họ và tên của bạn');
      return;
    }
    if (!regPhone.trim()) {
      setErrorMsg('Vui lòng nhập số điện thoại');
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setErrorMsg('Vui lòng nhập email hợp lệ');
      return;
    }
    if (!regPassword || regPassword.length < 3) {
      setErrorMsg('Mật khẩu cần tối thiểu 3 ký tự');
      return;
    }

    const res = register(regName, regPhone, regEmail, regPassword);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setSuccessMsg(null);
      }, 1500);
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleFillAdmin = () => {
    setLoginInput('Admin');
    setLoginPassword('admin1235');
    setErrorMsg(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2B402E]/10 bg-[#FBFBFA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-serif font-bold text-[#182C1C]">
              {authMode === 'login' ? 'Đăng Nhập Tài Khoản' : 'Đăng Ký Thành Viên'}
            </span>
          </div>
          <button
            onClick={closeAuth}
            aria-label="Đóng"
            className="p-1.5 rounded-lg text-[#526855] hover:text-[#182C1C] hover:bg-[#EEF1EB] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="grid grid-cols-2 border-b border-[#2B402E]/10 text-xs font-semibold bg-[#F8F9F7]">
          <button
            type="button"
            onClick={() => {
              openAuth('login');
              setErrorMsg(null);
            }}
            className={`py-3 text-center transition-colors cursor-pointer ${
              authMode === 'login'
                ? 'bg-white text-[#182C1C] border-b-2 border-[#1E3823]'
                : 'text-[#627765] hover:text-[#182C1C]'
            }`}
          >
            Đăng Nhập
          </button>
          <button
            type="button"
            onClick={() => {
              openAuth('register');
              setErrorMsg(null);
            }}
            className={`py-3 text-center transition-colors cursor-pointer ${
              authMode === 'register'
                ? 'bg-white text-[#182C1C] border-b-2 border-[#1E3823]'
                : 'text-[#627765] hover:text-[#182C1C]'
            }`}
          >
            Đăng Ký Mới
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-[#EAF2EB] text-[#24522B] text-xs rounded-xl flex items-center gap-2 border border-[#2B402E]/20">
              <CheckCircle2 className="w-4 h-4 text-[#2E6B36] shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {authMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                  Tài khoản (Tên, Email hoặc Số điện thoại)
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={loginInput}
                    onChange={(e) => setLoginInput(e.target.value)}
                    placeholder="Nhập 'Admin', email hoặc số điện thoại"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                  Mật khẩu
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Nhập mật khẩu (Admin: admin1235)"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              {/* Admin Quick-Fill Shortcut Banner */}
              <div className="p-3 rounded-xl bg-[#F0F5F1] border border-[#2B402E]/15 text-xs flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-semibold text-[#16351B] flex items-center gap-1.5 text-xs truncate">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Tài khoản Admin: <strong>Admin</strong></span>
                  </span>
                  <span className="text-[11px] text-[#557159] block truncate">
                    Mật khẩu: <code className="bg-white px-1.5 py-0.5 rounded text-[#1F4125] font-mono">admin1235</code>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleFillAdmin}
                  className="px-3 py-1.5 bg-[#1F4125] hover:bg-[#2B5732] text-white rounded-lg text-[11px] font-semibold transition-colors shrink-0 cursor-pointer flex items-center gap-1"
                >
                  <KeyRound className="w-3 h-3" />
                  <span>Điền nhanh</span>
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#1C3220] hover:bg-[#28482E] text-white text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-98"
                >
                  <span>Đăng Nhập Ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-2 text-center text-xs text-[#5C7260]">
                <span>Chưa có tài khoản khách hàng? </span>
                <button
                  type="button"
                  onClick={() => openAuth('register')}
                  className="font-bold text-[#2A5E33] hover:underline cursor-pointer"
                >
                  Đăng ký miễn phí
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Ví dụ: Lê Minh Trí"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="0988 776 554"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                  Địa chỉ Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="ban@gmail.com"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#293F2D] mb-1">
                  Mật khẩu bảo mật <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Tối thiểu 3 ký tự"
                    className="w-full pl-9 pr-3 py-2.5 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-xs text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#1C3220] hover:bg-[#28482E] text-white text-xs font-semibold rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Hoàn Tất Đăng Ký</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-2 text-center text-xs text-[#5C7260]">
                <span>Đã có tài khoản? </span>
                <button
                  type="button"
                  onClick={() => openAuth('login')}
                  className="font-bold text-[#2A5E33] hover:underline cursor-pointer"
                >
                  Đăng nhập ngay
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
