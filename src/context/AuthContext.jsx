import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // 브라우저에 저장된 유저 정보를 가져옴
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  // 🐝 가짜 로그인 함수 (API 대신 사용)
  const login = (email, role) => {
    const userData = { email, role }; // role은 'ADMIN' 또는 'USER'
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin: user?.role === 'ADMIN' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);