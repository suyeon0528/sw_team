import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth(); // AuthContext에서 login 함수 가져오기
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // 🐝 [이번 주차 시뮬레이션 로직]
    // 이메일에 'admin'이라는 글자가 들어있으면 ADMIN 권한 부여, 아니면 USER!
    const role = email.includes('admin') ? 'ADMIN' : 'USER';

    // AuthContext의 login 함수 호출 (상태 업데이트 및 로컬스토리지 저장)
    login(email, role);

    alert(`🐝: ${email}님, ${role === 'ADMIN' ? '여왕벌(관리자)' : '일꿀벌'} 권한으로 로그인되었습니다!`);
    
    // 로그인 성공 후 메인 페이지(또는 단어장)로 이동
    navigate('/wordlist');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center font-sans">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-[#FDE68A] w-full max-w-md transform transition-all hover:scale-[1.01]">
        
        {/* 로고 섹션 */}
        <div className="text-center mb-10">
          <span className="text-6xl">🍯</span>
          <h2 className="text-4xl font-black text-[#F59E0B] mt-4 tracking-tighter">보카이브 로그인</h2>
          <p className="text-[#B45309] font-bold opacity-70 mt-2 text-sm uppercase tracking-widest">Login to Vocarchive</p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="ml-2 font-black text-[#B45309] text-sm">이메일 주소</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@test.com (관리자 테스트용)" 
              className="w-full p-4 bg-[#FFFBEB] border-2 border-[#FEF3C7] rounded-2xl focus:outline-none focus:border-[#F59E0B] transition-colors font-medium"
              required 
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="ml-2 font-black text-[#B45309] text-sm">비밀번호</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full p-4 bg-[#FFFBEB] border-2 border-[#FEF3C7] rounded-2xl focus:outline-none focus:border-[#F59E0B] transition-colors"
              required 
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#F59E0B] text-white p-5 rounded-2xl font-black text-xl shadow-lg hover:bg-[#B45309] active:scale-95 transition-all mt-4"
          >
            꿀 따러 가기 🐝
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-[#B45309] font-bold opacity-60 text-sm">
            아직 꿀벌이 아니신가요? 
            <button onClick={() => navigate('/signup')} className="ml-2 text-[#F59E0B] underline hover:text-[#B45309]">회원가입</button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;