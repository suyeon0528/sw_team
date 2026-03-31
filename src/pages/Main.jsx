import React from 'react';
import { Link } from 'react-router-dom';

const Main = () => {
  return (
    <div className="min-h-screen bg-[#FFFBEB] text-[#B45309] font-sans overflow-x-hidden">
      {/* 🐝 주의: 상단 헤더는 App.jsx에서 담당하므로 여기서는 삭제했습니다! */}

      {/* 🍯 히어로 섹션 (메인 비주얼) */}
      <main className="container mx-auto py-32 px-6 text-center relative">
        {/* 장식용 배경 꿀벌 */}
        <div className="absolute top-10 left-10 text-6xl opacity-10 rotate-12 animate-pulse">🐝</div>
        <div className="absolute bottom-10 right-10 text-6xl opacity-10 -rotate-12 animate-bounce">🍯</div>

        <h2 className="text-6xl font-black mb-8 leading-[1.1] tracking-tight text-[#78350F]">
          단어를 기록하고,<br /> 
          <span className="text-[#F59E0B] drop-shadow-sm">벌집처럼 촘촘하게</span> 학습하라!
        </h2>
        
        <p className="text-2xl text-[#B45309] mb-16 max-w-3xl mx-auto font-medium leading-relaxed opacity-90">
          보카이브는 단순한 암기를 넘어선 <span className="font-bold underline decoration-[#FBBF24] decoration-4">지능형 학습</span>을 지향합니다.<br />
          나만의 단어장을 구축하고, AI와 함께 벌집에 꿀을 가득 채워보세요.
        </p>
        
        <div className="flex gap-8 justify-center items-center">
          <Link to="/signup" className="bg-[#F59E0B] text-white px-12 py-5 rounded-[2rem] font-black text-xl hover:bg-[#B45309] transition-all transform hover:scale-110 shadow-[0_15px_30px_-10px_rgba(245,158,11,0.5)] active:scale-95">
            지금 꿀 따러 가기 🐝
          </Link>
          <Link to="/wordlist" className="bg-white border-4 border-[#F59E0B] text-[#F59E0B] px-12 py-5 rounded-[2rem] font-black text-xl hover:bg-[#FFFBEB] transition-all transform hover:scale-105 active:scale-95">
            단어 둘러보기
          </Link>
        </div>
      </main>

      {/* 📊 하단 푸터 장식 */}
      <footer className="mt-20 py-10 border-t-2 border-[#FEF3C7] text-center">
        <p className="text-xs font-bold text-[#D97706] opacity-50 uppercase tracking-[0.3em]">
          Powered by Team 1 • AI Learning System 2026
        </p>
      </footer>
    </div>
  );
};

export default Main;