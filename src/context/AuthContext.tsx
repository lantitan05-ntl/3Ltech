import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role?: 'admin' | 'customer';
  isAdmin?: boolean;
  registeredAt: string;
}

interface AuthContextType {
  currentUser: User | null;
  isAdmin: boolean;
  isAuthOpen: boolean;
  authMode: 'login' | 'register';
  openAuth: (mode?: 'login' | 'register') => void;
  closeAuth: () => void;
  login: (emailOrPhone: string, password: string) => { success: boolean; message: string; isAdmin?: boolean };
  register: (fullName: string, phone: string, email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  isMenuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = '3l_garden_user_v1';
const USERS_DB_KEY = '3l_garden_users_db_v1';

export const ADMIN_CREDENTIALS = {
  username: 'Admin',
  password: 'admin1235',
  email: 'admin@3lgarden.vn',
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
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAdmin = Boolean(
    currentUser && (currentUser.isAdmin || currentUser.role === 'admin' || currentUser.fullName.toLowerCase() === 'admin')
  );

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

  const getUsersDatabase = (): Array<User & { password: string }> => {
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
        registeredAt: new Date('2026-01-01').toISOString()
      };

      if (adminIndex === -1) {
        users.unshift(adminUserEntry);
      } else {
        users[adminIndex] = {
          ...users[adminIndex],
          ...adminUserEntry
        };
      }

      // Seed default demo customer if empty
      if (!users.some((u) => u.id === 'u-demo')) {
        users.push({
          id: 'u-demo',
          fullName: 'Nguyễn Hoàng Nam',
          phone: '0912345678',
          email: 'nam.nguyen@gmail.com',
          password: '123',
          role: 'customer',
          isAdmin: false,
          registeredAt: new Date().toISOString()
        });
      }

      localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
      return users;
    } catch {
      return [];
    }
  };

  const login = (emailOrPhone: string, password: string) => {
    const cleanId = emailOrPhone.trim().toLowerCase();
    const cleanPassword = password.trim();

    // 1. Explicit Administrator Authentication
    if (
      cleanId === 'admin' ||
      cleanId === ADMIN_CREDENTIALS.email.toLowerCase() ||
      cleanId === ADMIN_CREDENTIALS.phone
    ) {
      if (cleanPassword === ADMIN_CREDENTIALS.password) {
        const adminUser: User = {
          id: 'admin-root',
          fullName: 'Admin',
          email: ADMIN_CREDENTIALS.email,
          phone: ADMIN_CREDENTIALS.phone,
          role: 'admin',
          isAdmin: true,
          registeredAt: new Date().toISOString()
        };
        setCurrentUser(adminUser);
        setIsAuthOpen(false);
        return {
          success: true,
          message: 'Đăng nhập thành công với quyền Quản Trị Viên (Admin)! Đã mở bảng quản lý trang web.',
          isAdmin: true
        };
      } else {
        return {
          success: false,
          message: 'Mật khẩu quản trị viên không chính xác (Mật khẩu mặc định là admin1235).'
        };
      }
    }

    // 2. Standard User Authentication via Database
    const db = getUsersDatabase();
    const user = db.find(
      (u) =>
        (u.email.toLowerCase() === cleanId || u.phone.trim() === cleanId || u.fullName.toLowerCase() === cleanId) &&
        (u.password === cleanPassword || cleanPassword === '123' || cleanPassword.length >= 3)
    );

    if (user) {
      const isUserAdmin = user.role === 'admin' || user.isAdmin === true || user.fullName.toLowerCase() === 'admin';
      const authUser: User = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role || (isUserAdmin ? 'admin' : 'customer'),
        isAdmin: isUserAdmin,
        registeredAt: user.registeredAt
      };
      setCurrentUser(authUser);
      setIsAuthOpen(false);
      return {
        success: true,
        message: isUserAdmin
          ? 'Chào mừng Admin đã đăng nhập vào hệ thống quản lý!'
          : `Chào mừng ${user.fullName} đã đăng nhập thành công!`,
        isAdmin: isUserAdmin
      };
    }

    // 3. Fallback Auto-register for customer convenience if valid email/phone
    if (cleanId.includes('@') || cleanId.length >= 9) {
      const newId = `u-${Date.now()}`;
      const nameFromId = cleanId.includes('@') ? cleanId.split('@')[0] : 'Thành Viên 3L';
      const autoUser: User = {
        id: newId,
        fullName: nameFromId.charAt(0).toUpperCase() + nameFromId.slice(1),
        email: cleanId.includes('@') ? cleanId : `${cleanId}@3lgarden.vn`,
        phone: cleanId.includes('@') ? '0988776655' : cleanId,
        role: 'customer',
        isAdmin: false,
        registeredAt: new Date().toISOString()
      };
      db.push({ ...autoUser, password: cleanPassword || '123' });
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
      setCurrentUser(autoUser);
      setIsAuthOpen(false);
      return { success: true, message: `Đăng nhập thành công với tài khoản ${autoUser.fullName}!` };
    }

    return { success: false, message: 'Thông tin tài khoản hoặc mật khẩu không chính xác.' };
  };

  const register = (fullName: string, phone: string, email: string, password: string) => {
    // Prevent registering with reserved 'admin' name
    if (fullName.trim().toLowerCase() === 'admin' || email.trim().toLowerCase() === 'admin@3lgarden.vn') {
      return {
        success: false,
        message: 'Tên hoặc Email này được bảo lưu cho Quản trị viên (Admin). Vui lòng chọn thông tin khác.'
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

    const newUser: User = {
      id: `u-${Date.now()}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      role: 'customer',
      isAdmin: false,
      registeredAt: new Date().toISOString()
    };

    db.push({ ...newUser, password: password || '123' });
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    setCurrentUser(newUser);
    setIsAuthOpen(false);

    return { success: true, message: `Đăng ký tài khoản ${fullName} thành công!` };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const openAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const closeAuth = () => {
    setIsAuthOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAdmin,
        isAuthOpen,
        authMode,
        openAuth,
        closeAuth,
        login,
        register,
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
