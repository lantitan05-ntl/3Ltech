import React, { useState, useMemo } from 'react';
import {
  X,
  Lock,
  Mail,
  User,
  Phone,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  RefreshCw,
  Check,
  ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { validateStrongPassword, generateStrongPassword } from '../utils/password';

export const AuthModal: React.FC = () => {
  const { isAuthOpen, closeAuth, authMode, authPromptMessage, openAuth, login, register } = useAuth();

  const [loginInput, setLoginInput] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [suggestedPassword, setSuggestedPassword] = useState<string>(() => generateStrongPassword(10));

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const passwordCheck = useMemo(() => validateStrongPassword(regPassword), [regPassword]);

  if (!isAuthOpen) return null;

  const handleRefreshSuggestion = () => {
    setSuggestedPassword(generateStrongPassword(10));
  };

  const handleApplySuggestedPassword = () => {
    setRegPassword(suggestedPassword);
    setShowRegPassword(true);
    setErrorMsg(null);
  };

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
    if (!passwordCheck.isValid) {
      setErrorMsg(passwordCheck.errorMessage || 'Mật khẩu chưa đáp ứng đủ tiêu chuẩn bảo mật.');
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

  const criteriaItems = [
    { key: 'len', label: 'Tối thiểu 6 ký tự', met: passwordCheck.minLength },
    { key: 'upper', label: 'Chữ viết hoa (A–Z)', met: passwordCheck.hasUpper },
    { key: 'lower', label: 'Chữ viết thường (a–z)', met: passwordCheck.hasLower },
    { key: 'num', label: 'Chữ số (0–9)', met: passwordCheck.hasNumber },
    { key: 'special', label: 'Ký tự đặc biệt (!@#$...)', met: passwordCheck.hasSpecial }
  ];

  const barColors = [
    'bg-stone-200',
    'bg-red-500',
    'bg-orange-500',
    'bg-amber-500',
    'bg-lime-600',
    'bg-emerald-600'
  ];

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-2xl max-w-md w-full shadow-2xl border border-[#2B402E]/15 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#2B402E]/10 bg-[#FBFBFA] flex items-center justify-between">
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
        <div className="grid grid-cols-2 border-b border-[#2B402E]/10 text-xs sm:text-sm font-semibold bg-[#F8F9F7]">
          <button
            type="button"
            onClick={() => {
              openAuth('login', authPromptMessage || undefined);
              setErrorMsg(null);
            }}
            className={`py-3.5 text-center transition-colors cursor-pointer ${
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
              openAuth('register', authPromptMessage || undefined);
              setErrorMsg(null);
            }}
            className={`py-3.5 text-center transition-colors cursor-pointer ${
              authMode === 'register'
                ? 'bg-white text-[#182C1C] border-b-2 border-[#1E3823]'
                : 'text-[#627765] hover:text-[#182C1C]'
            }`}
          >
            Đăng Ký Mới
          </button>
        </div>

        {/* Form Body */}
        <div className="p-4 sm:p-6">
          {authPromptMessage && (
            <div className="mb-4 p-3 bg-amber-50 text-amber-900 text-xs sm:text-sm rounded-xl flex items-start gap-2 border border-amber-200">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{authPromptMessage}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 text-xs sm:text-sm rounded-xl flex items-center gap-2 border border-red-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 bg-[#EAF2EB] text-[#24522B] text-xs sm:text-sm rounded-xl flex items-center gap-2 border border-[#2B402E]/20">
              <CheckCircle2 className="w-4 h-4 text-[#2E6B36] shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {authMode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                  Tài khoản (Tên, Email hoặc Số điện thoại)
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={loginInput}
                    onChange={(e) => setLoginInput(e.target.value)}
                    placeholder="Nhập email hoặc số điện thoại"
                    className="w-full pl-9 pr-3 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                  Mật khẩu
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Nhập mật khẩu"
                    className="w-full pl-9 pr-10 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((prev) => !prev)}
                    aria-label={showLoginPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A816F] hover:text-[#182C1C] cursor-pointer"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#1C3220] hover:bg-[#28482E] text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
                >
                  <span>Đăng Nhập Ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-2 text-center text-xs sm:text-sm text-[#5C7260]">
                <span>Chưa có tài khoản? </span>
                <button
                  type="button"
                  onClick={() => openAuth('register', authPromptMessage || undefined)}
                  className="font-bold text-[#2A5E33] hover:underline cursor-pointer"
                >
                  Đăng ký miễn phí
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Ví dụ: Lê Minh Trí"
                    className="w-full pl-9 pr-3 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="0988 776 554"
                    className="w-full pl-9 pr-3 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-semibold text-[#293F2D] mb-1">
                  Địa chỉ Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="ban@gmail.com"
                    className="w-full pl-9 pr-3 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="block text-xs sm:text-sm font-semibold text-[#293F2D]">
                    Mật khẩu bảo mật <span className="text-red-500">*</span>
                  </label>
                  <span
                    className={`text-[11px] font-semibold ${
                      passwordCheck.isValid
                        ? 'text-emerald-700'
                        : regPassword.length > 0
                        ? 'text-amber-700'
                        : 'text-[#6A816F]'
                    }`}
                  >
                    {regPassword.length > 0 ? `Độ mạnh: ${passwordCheck.strengthLabel}` : 'Tối thiểu 6 ký tự'}
                  </span>
                </div>

                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6A816F] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showRegPassword ? 'text' : 'password'}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Tối thiểu 6 ký tự (Hoa, thường, số, đặc biệt)"
                    className="w-full pl-9 pr-10 py-3 bg-[#F8F9F7] border border-[#2B402E]/20 rounded-xl text-sm text-[#182C1C] focus:outline-none focus:ring-1 focus:ring-[#2C5732]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword((prev) => !prev)}
                    aria-label={showRegPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A816F] hover:text-[#182C1C] cursor-pointer"
                  >
                    {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Strength Bar */}
                <div className="mt-2 grid grid-cols-5 gap-1">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full transition-colors ${
                        passwordCheck.score >= step ? barColors[passwordCheck.score] : 'bg-[#E5EAE3]'
                      }`}
                    />
                  ))}
                </div>

                {/* 5-Criterion Live Checklist */}
                <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                  {criteriaItems.map((c) => (
                    <div
                      key={c.key}
                      className={`flex items-center gap-1.5 ${
                        c.met ? 'text-emerald-700 font-semibold' : 'text-[#627765]'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 ${
                          c.met ? 'bg-emerald-600 text-white' : 'bg-[#E3E9E1] text-transparent'
                        }`}
                      >
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{c.label}</span>
                    </div>
                  ))}
                </div>

                {/* Strong Password Suggestion Box */}
                <div className="mt-3 p-3 rounded-xl bg-[#F2F7F3] border border-emerald-700/15 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[#1E4725] flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
                      Gợi ý mật khẩu mạnh:
                    </span>
                    <button
                      type="button"
                      onClick={handleRefreshSuggestion}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2A5E33] hover:text-[#173D1E] cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Đổi gợi ý</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-[#2B402E]/15">
                    <code className="text-xs font-mono font-bold text-[#182C1C] tracking-wide select-all truncate">
                      {suggestedPassword}
                    </code>
                    <button
                      type="button"
                      onClick={handleApplySuggestedPassword}
                      className="px-2.5 py-1 bg-[#1C3220] hover:bg-[#28482E] text-white text-[11px] font-semibold rounded-md transition-colors cursor-pointer shrink-0"
                    >
                      Dùng mật khẩu này
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#1C3220] hover:bg-[#28482E] text-white text-sm font-semibold rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Hoàn Tất Đăng Ký</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="pt-2 text-center text-xs sm:text-sm text-[#5C7260]">
                <span>Đã có tài khoản? </span>
                <button
                  type="button"
                  onClick={() => openAuth('login', authPromptMessage || undefined)}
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
