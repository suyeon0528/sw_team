import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [role, setRole] = useState('USER'); // 기본값은 일반 유저
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // 🐝 추후 백엔드 API 연동 지점
    alert(`🐝: ${role} 권한으로 회원가입 성공! 로그인 페이지로 이동합니다.`);
    navigate('/login');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center font-sans">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-[#FDE68A] w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-6xl">🐝</span>
          <h2 className="text-3xl font-black text-[#F59E0B] mt-4">꿀벌 가입하기</h2>
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <input type="text" placeholder="이름" className="p-4 bg-[#FFFBEB] border-2 border-[#FEF3C7] rounded-2xl focus:outline-none focus:border-[#F59E0B]" required />
          <input type="email" placeholder="이메일" className="p-4 bg-[#FFFBEB] border-2 border-[#FEF3C7] rounded-2xl focus:outline-none focus:border-[#F59E0B]" required />
          <input type="password" placeholder="비밀번호" className="p-4 bg-[#FFFBEB] border-2 border-[#FEF3C7] rounded-2xl focus:outline-none focus:border-[#F59E0B]" required />

          {/* 👑 팀장님이 요청하신 관리자 권한 선택 UI */}
          <div className="mt-4 p-4 bg-[#FEF3C7] rounded-2xl">
            <p className="text-sm font-black text-[#B45309] mb-3 text-center uppercase tracking-tighter">가입 권한을 선택하세요</p>
            <div className="flex justify-around">
              <label className="flex items-center gap-2 font-bold cursor-pointer hover:text-[#F59E0B] transition-colors">
                <input 
                  type="radio" 
                  name="role" 
                  value="USER" 
                  checked={role === 'USER'} 
                  onChange={(e) => setRole(e.target.value)}
                  className="accent-[#F59E0B]"
                />
                일반 꿀벌
              </label>
              <label className="flex items-center gap-2 font-bold cursor-pointer hover:text-[#F59E0B] transition-colors">
                <input 
                  type="radio" 
                  name="role" 
                  value="ADMIN" 
                  checked={role === 'ADMIN'} 
                  onChange={(e) => setRole(e.target.value)}
                  className="accent-[#F59E0B]"
                />
                여왕벌(관리자)
              </label>
            </div>
          </div>

          <button type="submit" className="w-full bg-[#F59E0B] text-white p-4 rounded-2xl font-black text-xl shadow-lg hover:bg-[#B45309] transition-all mt-4">
            가입 완료! 🍯
          </button>
        </form>
      </div>
    </div>
  );
};

// 🚨 [매우 중요] 이 줄이 없으면 App.jsx에서 에러가 납니다!
export default Signup;