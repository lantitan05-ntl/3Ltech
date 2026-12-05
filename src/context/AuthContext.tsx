import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { validateStrongPassword } from '../utils/password';

export type UserRole = 'admin' | 'staff' | 'customer';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role?: UserRole;
  isAdmin?: boolean;
  status?: 'active' | 'locked';
  isOnline?: boolean;
  lastLoginAt?: string;
  totalOrders?: number;
  totalSpent?: number;
  registeredAt: string;
}

export type AuthMode = 'login' | 'register' | 'forgot';

interface AuthContextType {
  currentUser: User | null;
  isAdmin: boolean;
  isStaff: boolean;
  isAuthOpen: boolean;
  authMode: AuthMode;
  authPromptMessage: string | null;
  allUsers: User[];
  openAuth: (mode?: AuthMode, promptMessage?: string) => void;
  closeAuth: () => void;
  login: (emailOrPhone: string, password: string) => { success: boolean; message: string; isAdmin?: boolean };
  register: (fullName: string, phone: string, email: string, password: string) => { success: boolean; message: string };
  requestPasswordReset: (emailOrPhone: string) => {
    success: boolean;
    message: string;
    otpCode?: string;
    accountLabel?: string;
    channelHint?: string;
  };
  resetPassword: (emailOrPhone: string, otpCode: string, newPassword: string) => { success: boolean; message: string };
  addUser: (userData: { fullName: string; phone: string; email: string; password?: string; role?: 'staff' | 'customer' }) => { success: boolean; message: string };
  updateUser: (userId: string, data: Partial<User & { password?: string }>) => { success: boolean; message: string };
  deleteUser: (userId: string) => { success: boolean; message: string };
  logout: () => void;
  isMenuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = '3l_camera_user_v1';
const USERS_DB_KEY = '3l_camera_users_db_v1';

export const ADMIN_CREDENTIALS = {
  username: 'Admin',
  password: 'admin1235',
  email: 'admin@3ltech.vn',
  phone: '0988888888'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [authPromptMessage, setAuthPromptMessage] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [pendingResetToken, setPendingResetToken] = useState<{
    userId: string;
    code: string;
    expiresAt: number;
  } | null>(null);

  const isAdmin = Boolean(
    currentUser && (currentUser.isAdmin || currentUser.role === 'admin' || currentUser.fullName.toLowerCase() === 'admin')
  );

  const isStaff = Boolean(currentUser && !isAdmin && currentUser.role === 'staff');

  // Sync current user to localStorage
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(AUTH_USER_KEY);
      }
    } catch (e) {
      console.error('Failed to save user session', e);
    }
  }, [currentUser]);

  const getUsersDatabase = useCallback((): Array<User & { password: string }> => {
    try {
      const raw = localStorage.getItem(USERS_DB_KEY);
      let users: Array<User & { password: string }> = [];

      if (raw) {
        users = JSON.parse(raw);
      }

      // Ensure Admin account is always configured with password: admin1235
      const adminIndex = users.findIndex(
        (u) =>
          u.fullName.toLowerCase() === 'admin' ||
          u.email.toLowerCase() === ADMIN_CREDENTIALS.email ||
          u.phone.toLowerCase() === 'admin'
      );

      const adminUserEntry = {
        id: 'admin-root',
        fullName: 'Admin',
        phone: ADMIN_CREDENTIALS.phone,
        email: ADMIN_CREDENTIALS.email,
        password: ADMIN_CREDENTIALS.password,
        role: 'admin' as const,
        isAdmin: true,
        status: 'active' as const,
        registeredAt: '2026-01-01T00:00:00.000Z'
      };

      if (adminIndex === -1) {
        users.unshift({ ...adminUserEntry, isOnline: false });
      } else {
        users[adminIndex] = {
          ...users[adminIndex],
          ...adminUserEntry,
          isOnline: Boolean(users[adminIndex].isOnline),
          lastLoginAt: users[adminIndex].lastLoginAt
        };
      }

      // Seed default demo customers if empty (inactive until logged in)
      if (!users.some((u) => u.id === 'u-demo')) {
        users.push({
          id: 'u-demo',
          fullName: 'Nguyễn Hoàng Nam',
          phone: '0912345678',
          email: 'nam.nguyen@gmail.com',
          password: '123',
          role: 'customer',
          isAdmin: false,
          status: 'active',
          isOnline: false,
          totalOrders: 3,
          totalSpent: 4250000,
          registeredAt: '2026-02-14T08:30:00.000Z'
        });
      }

      if (!users.some((u) => u.id === 'u-demo-2')) {
        users.push({
          id: 'u-demo-2',
          fullName: 'Lê Thu Trang',
          phone: '0988776655',
          email: 'trang.le@gmail.com',
          password: '123',
          role: 'customer',
          isAdmin: false,
          status: 'active',
          isOnline: false,
          totalOrders: 2,
          totalSpent: 2800000,
          registeredAt: '2026-03-02T14:20:00.000Z'
        });
      }

      if (!users.some((u) => u.id === 'u-demo-3')) {
        users.push({
          id: 'u-demo-3',
          fullName: 'Trần Văn Hưng',
          phone: '0905123456',
          email: 'hung.tran@gmail.com',
          password: '123',
          role: 'customer',
          isAdmin: false,
          status: 'active',
          isOnline: false,
          totalOrders: 1,
          totalSpent: 1850000,
          registeredAt: '2026-03-10T10:15:00.000Z'
        });
      }

      if (!users.some((u) => u.id === 'u-staff-1')) {
        users.push({
          id: 'u-staff-1',
          fullName: 'Phạm Minh Khuê',
          phone: '0911223344',
          email: 'khue.pham@3ltech.vn',
          password: '123',
          role: 'staff',
          isAdmin: false,
          status: 'active',
          isOnline: false,
          totalOrders: 0,
          totalSpent: 0,
          registeredAt: '2026-02-05T09:00:00.000Z'
        });
      }

      localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
      return users;
    } catch {
      return [];
    }
  }, []);

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const db = getUsersDatabase();
    return db.map(({ password: _, ...rest }) => rest);
  });

  const syncUsersState = useCallback(() => {
    const db = getUsersDatabase();
    setAllUsers(db.map(({ password: _, ...rest }) => rest));
  }, [getUsersDatabase]);

  // Keep restored currentUser marked active on mount and sync across tabs
  useEffect(() => {
    if (currentUser?.id) {
      const db = getUsersDatabase();
      const idx = db.findIndex((u) => u.id === currentUser.id);
      if (idx !== -1 && !db[idx].isOnline) {
        db[idx] = {
          ...db[idx],
          isOnline: true,
          lastLoginAt: db[idx].lastLoginAt || new Date().toISOString()
        };
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
        setAllUsers(db.map(({ password: _, ...rest }) => rest));
      }
    }
  }, [currentUser?.id, getUsersDatabase]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === USERS_DB_KEY) {
        syncUsersState();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [syncUsersState]);

  const login = (emailOrPhone: string, password: string) => {
    const cleanId = emailOrPhone.trim().toLowerCase();
    const cleanPassword = password.trim();

    // 1. Explicit Administrator Authentication
    if (
      cleanId === 'admin' ||
      cleanId === ADMIN_CREDENTIALS.email.toLowerCase() ||
      cleanId === 'admin@3lcamera.vn' ||
      cleanId === 'admin@3lgarden.vn' ||
      cleanId === ADMIN_CREDENTIALS.phone
    ) {
      if (cleanPassword === ADMIN_CREDENTIALS.password) {
        const nowIso = new Date().toISOString();
        const db = getUsersDatabase();
        const adminIdx = db.findIndex((u) => u.id === 'admin-root');
        if (adminIdx !== -1) {
          db[adminIdx] = {
            ...db[adminIdx],
            status: 'active',
            isOnline: true,
            lastLoginAt: nowIso
          };
          localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
        }

        const adminUser: User = {
          id: 'admin-root',
          fullName: 'Admin',
          email: ADMIN_CREDENTIALS.email,
          phone: ADMIN_CREDENTIALS.phone,
          role: 'admin',
          isAdmin: true,
          status: 'active',
          isOnline: true,
          lastLoginAt: nowIso,
          registeredAt: '2026-01-01T00:00:00.000Z'
        };
        setCurrentUser(adminUser);
        syncUsersState();
        setAuthPromptMessage(null);
        setIsAuthOpen(false);
        return {
          success: true,
          message: 'Đăng nhập thành công với quyền Quản Trị Viên (Admin)!',
          isAdmin: true
        };
      } else {
        return {
          success: false,
          message: 'Mật khẩu quản trị viên không chính xác.'
        };
      }
    }

    // 2. Standard User Authentication via Database
    const db = getUsersDatabase();
    const userIndex = db.findIndex(
      (u) =>
        u.email.toLowerCase() === cleanId ||
        u.phone.trim() === cleanId ||
        u.fullName.toLowerCase() === cleanId
    );

    if (userIndex !== -1) {
      const user = db[userIndex];
      if (user.password !== cleanPassword) {
        return {
          success: false,
          message: 'Mật khẩu không chính xác. Vui lòng thử lại hoặc sử dụng tính năng Quên mật khẩu.'
        };
      }

      if (user.status === 'locked') {
        return { success: false, message: 'Tài khoản này hiện đang bị tạm khóa. Vui lòng liên hệ quản trị viên.' };
      }

      const nowIso = new Date().toISOString();
      const isUserAdmin = user.role === 'admin' || user.isAdmin === true || user.fullName.toLowerCase() === 'admin';
      db[userIndex] = {
        ...user,
        status: 'active',
        isOnline: true,
        lastLoginAt: nowIso
      };
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));

      const authUser: User = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role || (isUserAdmin ? 'admin' : 'customer'),
        isAdmin: isUserAdmin,
        status: 'active',
        isOnline: true,
        lastLoginAt: nowIso,
        registeredAt: user.registeredAt
      };
      setCurrentUser(authUser);
      syncUsersState();
      setAuthPromptMessage(null);
      setIsAuthOpen(false);
      return {
        success: true,
        message: isUserAdmin
          ? 'Chào mừng Admin đã đăng nhập vào hệ thống!'
          : `Chào mừng ${user.fullName} đã đăng nhập thành công!`,
        isAdmin: isUserAdmin
      };
    }

    // 3. Fallback Auto-register for customer convenience if valid email/phone
    if (cleanId.includes('@') || cleanId.length >= 9) {
      const newId = `u-${Date.now()}`;
      const nowIso = new Date().toISOString();
      const nameFromId = cleanId.includes('@') ? cleanId.split('@')[0] : 'Thành Viên 3L';
      const autoUser = {
        id: newId,
        fullName: nameFromId.charAt(0).toUpperCase() + nameFromId.slice(1),
        email: cleanId.includes('@') ? cleanId : `${cleanId}@3ltech.vn`,
        phone: cleanId.includes('@') ? '0988776655' : cleanId,
        role: 'customer' as const,
        isAdmin: false,
        status: 'active' as const,
        isOnline: true,
        lastLoginAt: nowIso,
        registeredAt: nowIso
      };
      db.push({ ...autoUser, password: cleanPassword || '123' });
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
      setCurrentUser(autoUser);
      syncUsersState();
      setAuthPromptMessage(null);
      setIsAuthOpen(false);
      return { success: true, message: `Đăng nhập thành công với tài khoản ${autoUser.fullName}!` };
    }

    return { success: false, message: 'Thông tin tài khoản hoặc mật khẩu không chính xác.' };
  };

  const register = (fullName: string, phone: string, email: string, password: string) => {
    // Prevent registering with reserved 'admin' name
    const cleanRegEmail = email.trim().toLowerCase();
    if (
      fullName.trim().toLowerCase() === 'admin' ||
      cleanRegEmail === 'admin@3ltech.vn' ||
      cleanRegEmail === 'admin@3lcamera.vn' ||
      cleanRegEmail === 'admin@3lgarden.vn'
    ) {
      return {
        success: false,
        message: 'Tên hoặc Email này được bảo lưu cho Quản trị viên (Admin). Vui lòng chọn thông tin khác.'
      };
    }

    // Validate strong password policy: min 6 chars + uppercase + lowercase + number + special char
    const pwValidation = validateStrongPassword(password);
    if (!pwValidation.isValid) {
      return {
        success: false,
        message: pwValidation.errorMessage || 'Mật khẩu chưa đạt yêu cầu bảo mật.'
      };
    }

    const db = getUsersDatabase();
    const existing = db.find(
      (u) =>
        (email && u.email.toLowerCase() === email.trim().toLowerCase()) ||
        (phone && u.phone.trim() === phone.trim())
    );

    if (existing) {
      return { success: false, message: 'Email hoặc số điện thoại này đã được đăng ký trước đó.' };
    }

    const nowIso = new Date().toISOString();
    const newUser = {
      id: `u-${Date.now()}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      role: 'customer' as const,
      isAdmin: false,
      status: 'active' as const,
      isOnline: true,
      lastLoginAt: nowIso,
      registeredAt: nowIso
    };

    db.push({ ...newUser, password });
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    setCurrentUser(newUser);
    syncUsersState();
    setAuthPromptMessage(null);
    setIsAuthOpen(false);

    return { success: true, message: `Đăng ký tài khoản ${fullName} thành công!` };
  };

  const maskContact = (email: string, phone: string) => {
    const parts: string[] = [];
    if (email && email.includes('@')) {
      const [local, domain] = email.split('@');
      const maskedLocal = local.length <= 2 ? `${local[0] || '*'}*` : `${local.slice(0, 2)}***${local.slice(-1)}`;
      parts.push(`${maskedLocal}@${domain}`);
    }
    if (phone && phone.length >= 6) {
      parts.push(`${phone.slice(0, 3)}****${phone.slice(-3)}`);
    }
    return parts.join(' / ');
  };

  const requestPasswordReset = (emailOrPhone: string) => {
    const cleanId = emailOrPhone.trim().toLowerCase();
    const digitsOnly = emailOrPhone.replace(/\s+/g, '').trim();

    if (!cleanId) {
      return { success: false, message: 'Vui lòng nhập Email hoặc Số điện thoại đã đăng ký.' };
    }

    if (
      cleanId === 'admin' ||
      cleanId === ADMIN_CREDENTIALS.email.toLowerCase() ||
      digitsOnly === ADMIN_CREDENTIALS.phone
    ) {
      return {
        success: false,
        message: 'Tài khoản Quản trị viên gốc (Admin) được bảo vệ cố định. Vui lòng liên hệ bộ phận kỹ thuật nội bộ.'
      };
    }

    const db = getUsersDatabase();
    const user = db.find(
      (u) =>
        u.email.toLowerCase() === cleanId ||
        u.phone.replace(/\s+/g, '').trim() === digitsOnly
    );

    if (!user) {
      return {
        success: false,
        message: 'Không tìm thấy tài khoản nào khớp với Email hoặc Số điện thoại này.'
      };
    }

    if (user.status === 'locked') {
      return {
        success: false,
        message: 'Tài khoản này đang bị tạm khóa. Vui lòng liên hệ quản trị viên.'
      };
    }

    const otpCode = String(Math.floor(100000 + Math.random() * 900000));
    setPendingResetToken({
      userId: user.id,
      code: otpCode,
      expiresAt: Date.now() + 5 * 60 * 1000
    });

    return {
      success: true,
      message: `Đã tạo mã xác nhận khôi phục cho tài khoản ${user.fullName}.`,
      otpCode,
      accountLabel: user.fullName,
      channelHint: maskContact(user.email, user.phone)
    };
  };

  const resetPassword = (emailOrPhone: string, otpCode: string, newPassword: string) => {
    const cleanId = emailOrPhone.trim().toLowerCase();
    const digitsOnly = emailOrPhone.replace(/\s+/g, '').trim();
    const cleanOtp = otpCode.trim();

    if (!cleanOtp) {
      return { success: false, message: 'Vui lòng nhập mã xác nhận 6 chữ số.' };
    }

    if (!pendingResetToken || pendingResetToken.expiresAt < Date.now()) {
      return { success: false, message: 'Mã xác nhận đã hết hạn hoặc chưa được tạo. Vui lòng gửi lại mã mới.' };
    }

    if (pendingResetToken.code !== cleanOtp) {
      return { success: false, message: 'Mã xác nhận không chính xác. Vui lòng kiểm tra lại.' };
    }

    const pwValidation = validateStrongPassword(newPassword);
    if (!pwValidation.isValid) {
      return {
        success: false,
        message: pwValidation.errorMessage || 'Mật khẩu mới chưa đạt yêu cầu bảo mật.'
      };
    }

    const db = getUsersDatabase();
    const idx = db.findIndex(
      (u) =>
        u.id === pendingResetToken.userId &&
        (u.email.toLowerCase() === cleanId || u.phone.replace(/\s+/g, '').trim() === digitsOnly)
    );

    if (idx === -1) {
      return { success: false, message: 'Thông tin tài khoản không khớp với yêu cầu đặt lại mật khẩu.' };
    }

    db[idx] = {
      ...db[idx],
      password: newPassword
    };
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    syncUsersState();
    setPendingResetToken(null);

    return {
      success: true,
      message: 'Đặt lại mật khẩu thành công! Bạn có thể đăng nhập bằng mật khẩu mới ngay bây giờ.'
    };
  };

  // Admin Account Management Methods (non-Admin users can only be 'customer' or 'staff')
  const addUser = (userData: { fullName: string; phone: string; email: string; password?: string; role?: 'staff' | 'customer' }) => {
    const db = getUsersDatabase();
    const existing = db.find(
      (u) =>
        (userData.email && u.email.toLowerCase() === userData.email.trim().toLowerCase()) ||
        (userData.phone && u.phone.trim() === userData.phone.trim())
    );

    if (existing) {
      return { success: false, message: 'Email hoặc số điện thoại đã tồn tại trên hệ thống.' };
    }

    const assignedRole: 'staff' | 'customer' = userData.role === 'staff' ? 'staff' : 'customer';

    const newUser = {
      id: `u-${Date.now()}`,
      fullName: userData.fullName.trim(),
      phone: userData.phone.trim(),
      email: userData.email.trim().toLowerCase(),
      role: assignedRole,
      isAdmin: false,
      status: 'active' as const,
      registeredAt: new Date().toISOString()
    };

    db.push({ ...newUser, password: userData.password || '123' });
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    syncUsersState();
    return { success: true, message: `Đã thêm tài khoản "${newUser.fullName}" thành công!` };
  };

  const updateUser = (userId: string, data: Partial<User & { password?: string }>) => {
    const db = getUsersDatabase();
    const index = db.findIndex((u) => u.id === userId);
    if (index === -1) {
      return { success: false, message: 'Không tìm thấy tài khoản cần cập nhật.' };
    }

    const isRootAdmin = db[index].id === 'admin-root' || db[index].role === 'admin' || db[index].isAdmin === true;
    const nextRole: UserRole = isRootAdmin
      ? 'admin'
      : data.role === 'staff'
      ? 'staff'
      : data.role === 'customer'
      ? 'customer'
      : db[index].role === 'staff'
      ? 'staff'
      : 'customer';

    const updated = {
      ...db[index],
      ...data,
      role: nextRole,
      isAdmin: isRootAdmin
    };

    db[index] = updated;
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    syncUsersState();

    if (currentUser?.id === userId) {
      const { password: _, ...cleanUser } = updated;
      setCurrentUser(cleanUser);
    }

    return { success: true, message: 'Cập nhật tài khoản thành công!' };
  };

  const deleteUser = (userId: string) => {
    if (userId === 'admin-root' || userId === ADMIN_CREDENTIALS.username) {
      return { success: false, message: 'Không thể xóa tài khoản Quản Trị Viên gốc (Root Admin)!' };
    }

    const db = getUsersDatabase();
    const filtered = db.filter((u) => u.id !== userId);
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(filtered));
    syncUsersState();

    if (currentUser?.id === userId) {
      setCurrentUser(null);
    }

    return { success: true, message: 'Đã xóa tài khoản thành công!' };
  };

  const logout = () => {
    if (currentUser?.id) {
      const db = getUsersDatabase();
      const idx = db.findIndex((u) => u.id === currentUser.id);
      if (idx !== -1) {
        db[idx] = { ...db[idx], isOnline: false };
        localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
        syncUsersState();
      }
    }
    setCurrentUser(null);
  };

  const openAuth = (mode: AuthMode = 'login', promptMessage?: string) => {
    setAuthMode(mode);
    setAuthPromptMessage(promptMessage ?? null);
    setIsAuthOpen(true);
  };

  const closeAuth = () => {
    setIsAuthOpen(false);
    setAuthPromptMessage(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAdmin,
        isStaff,
        isAuthOpen,
        authMode,
        authPromptMessage,
        allUsers,
        openAuth,
        closeAuth,
        login,
        register,
        requestPasswordReset,
        resetPassword,
        addUser,
        updateUser,
        deleteUser,
        logout,
        isMenuOpen,
        openMenu: () => setIsMenuOpen(true),
        closeMenu: () => setIsMenuOpen(false)
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
