import React from 'react';

const MyPage = () => {
  // 🐝 팀장님! 나중에 이 데이터들을 상단 Dashboard.jsx의 변수들과 연동하면 완벽합니다!
  const learnedCount = 128; // 외운 단어 (camelCase)
  const testCount = 12;     // 테스트 횟수 (camelCase)
  const userGrade = "Queen Bee 👑"; // 등급 (Toeic Master 대신 보카이브 컨셉!)

  return (
    <div className="min-h-screen bg-[#FFFBEB] p-8 font-sans text-[#B45309] flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white p-12 rounded-[3rem] shadow-2xl border-4 border-[#FBBF24] relative overflow-hidden">
        
        {/* 🐝 장식용 아이콘 */}
        <div className="absolute top-10 right-10 text-6xl opacity-10 rotate-12">🍯</div>
        
        <h2 className="text-4xl font-black mb-10 text-[#F59E0B] border-b-4 border-[#FFFBEB] pb-6 flex items-center gap-3 tracking-tighter">
          <span>🐝</span> 마이 벌집
        </h2>

        <div className="space-y-8">
          {/* 🏆 나의 등급 섹션 (보카이브 테마 컬러 적용) */}
          <div className="bg-[#FEF3C7] p-8 rounded-[2rem] border-2 border-[#FDE68A] shadow-inner text-center transform transition-transform hover:scale-105">
            <p className="text-[#D97706] font-black mb-2 uppercase tracking-widest text-sm">My Learning Grade</p>
            <h3 className="text-4xl font-black text-[#78350F] italic drop-shadow-sm">
              {userGrade}
            </h3>
            <p className="text-xs text-[#B45309] mt-3 opacity-70">다음 등급까지 꿀 22방울 남았습니다! 🚀</p>
          </div>

          {/* 📊 수확 통계 (그리드 레이아웃 고도화) */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#FFFBEB] p-6 rounded-2xl border-2 border-[#FEF3C7] text-center shadow-sm group hover:border-[#F59E0B] transition-colors">
              <p className="text-[#D97706] text-sm font-bold mb-1 opacity-70">수확한 꿀 (단어)</p>
              <p className="text-3xl font-black text-[#B45309] group-hover:text-[#F59E0B] transition-colors">{learnedCount}개</p>
            </div>
            <div className="bg-[#FFFBEB] p-6 rounded-2xl border-2 border-[#FEF3C7] text-center shadow-sm group hover:border-[#F59E0B] transition-colors">
              <p className="text-[#D97706] text-sm font-bold mb-1 opacity-70">퀴즈 도전</p>
              <p className="text-3xl font-black text-[#B45309] group-hover:text-[#F59E0B] transition-colors">{testCount}회</p>
            </div>
          </div>

          {/* ⚙️ 버튼 섹션 */}
          <div className="flex flex-col gap-3 pt-4">
            <button className="w-full bg-[#F59E0B] text-white p-5 rounded-2xl font-black text-lg hover:bg-[#B45309] transition-all transform active:scale-95 shadow-lg shadow-[#FEF3C7]">
              정보 수정하기 🐝
            </button>
            <button className="w-full text-[#D97706] text-sm font-bold hover:text-[#F59E0B] hover:underline transition-colors py-2">
              로그아웃 (잠시 벌집 떠나기)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPage;