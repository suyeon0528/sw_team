import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (adminPassword)
  const [adminPassword, setAdminPassword] = useState("");
  const navigate = useNavigate();

  // 🍯 로그인 처리 함수: camelCase (handleAdminLogin)
  const handleAdminLogin = () => {
    // 팀장님의 비밀번호 "0000" 유지! 
    if (adminPassword === "0000") {
      navigate("/admin");
    } else {
      alert("⚠️ 관리자 암호가 틀렸습니다. 꿀벌이 아니신가요?");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] flex items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-white p-10 rounded-[2rem] shadow-2xl border-4 border-[#FBBF24] relative overflow-hidden">
        
        {/* 🐝 장식용 아이콘 */}
        <div className="absolute -top-4 -right-4 text-6xl opacity-10 rotate-12">🐝</div>
        
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🔐</div>
          <h2 className="text-3xl font-extrabold text-[#B45309]">관리자 인증</h2>
          <p className="text-[#D97706] mt-2 font-medium">보카이브 창고 열쇠를 입력하세요</p>
        </div>

        <div className="space-y-6">
          <input 
            type="password" 
            placeholder="관리자 암호를 입력하세요"
            value={adminPassword}
            className="w-full p-4 border-2 border-[#FDE68A] rounded-2xl focus:border-[#F59E0B] focus:ring-4 focus:ring-[#FEF3C7] outline-none transition-all text-center text-xl tracking-[0.5em] bg-[#FFFBEB] text-[#B45309] placeholder:tracking-normal placeholder:text-sm"
            onChange={(e) => setAdminPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin()} // 엔터키 지원!
          />
          
          <button 
            onClick={handleAdminLogin} 
            className="w-full bg-[#F59E0B] text-white p-5 rounded-2xl font-bold text-lg hover:bg-[#B45309] transition-all transform active:scale-95 shadow-lg shadow-[#FDE68A]"
          >
            비밀 입구로 입장하기
          </button>
        </div>

        <p className="text-center mt-8 text-xs text-[#D97706] opacity-60">
          © 2026 Vocarchive Team 1. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;