import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (userEmail)
  const [userEmail, setUserEmail] = useState("");
  const navigate = useNavigate();

  // 🍯 이메일 발송 핸들러: camelCase (handleSendEmail)
  const handleSendEmail = () => {
    if (!userEmail) return alert("🐝: 잉~ 비밀번호를 찾을 이메일을 입력해주세요!");
    
    alert(`🍯: ${userEmail}로 임시 비밀번호 꿀단지를 보냈습니다! 확인 부탁드려요!`);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] flex items-center justify-center p-6 font-sans text-[#B45309]">
      <div className="max-w-md w-full bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-[#FBBF24] relative overflow-hidden text-center">
        
        {/* 🐝 장식용 꿀벌 아이콘 */}
        <div className="absolute top-6 left-6 text-2xl opacity-20">🐝</div>
        <div className="absolute bottom-6 right-6 text-2xl opacity-20">🍯</div>

        {/* 🆘 헤더 섹션 */}
        <div className="mb-10">
          <div className="text-6xl mb-4">🔦</div>
          <h2 className="text-3xl font-black text-[#F59E0B] tracking-tighter">비밀번호 찾기</h2>
          <p className="text-[#D97706] mt-3 font-medium text-sm leading-relaxed">
            벌집 입구를 잊으셨나요? <br />
            가입하신 이메일로 임시 열쇠를 보내드릴게요!
          </p>
        </div>

        {/* 📧 입력 섹션 */}
        <div className="space-y-4">
          <input 
            type="email" 
            placeholder="꿀벌 이메일을 입력하세요 (email@example.com)" 
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value)}
            className="w-full p-5 bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-2xl focus:border-[#F59E0B] focus:ring-4 focus:ring-[#FEF3C7] outline-none transition-all font-bold text-[#B45309] placeholder-[#D97706]/50" 
          />
          
          <button 
            onClick={handleSendEmail}
            className="w-full bg-[#F59E0B] text-white p-5 rounded-2xl font-black text-lg hover:bg-[#B45309] transition-all transform active:scale-95 shadow-lg shadow-[#FEF3C7]"
          >
            임시 비밀번호 발송 🐝
          </button>
        </div>

        {/* 🔙 뒤로가기 링크 */}
        <div className="mt-8">
          <button 
            onClick={() => navigate('/login')} 
            className="text-[#D97706] text-xs font-bold hover:text-[#F59E0B] hover:underline"
          >
            ← 로그인 화면으로 돌아가기
          </button>
        </div>

      </div>
    </div>
  );
};

export default ForgotPassword;