import React, { useState, useEffect } from 'react';
import vocaData from '../data/vocaData.json';

const Dashboard = () => {
  // 🐝 데이터 상태 관리 (camelCase)
  const [learnedWords, setLearnedWords] = useState([]);
  const [attendanceDays, setAttendanceDays] = useState([]);
  
  useEffect(() => {
    // 1. 진행률 데이터 (vocaData)
    setLearnedWords(vocaData.filter(item => item.learned));
    // 2. 출석 데이터 (로컬스토리지)
    setAttendanceDays(JSON.parse(localStorage.getItem('attendance')) || []);
  }, []);

  // 🍯 벌집 안의 '작은 방들'을 그려주는 컴포넌트
  const HexagonGrid = ({ totalRooms, filledCount, color }) => {
    return (
      <div className="grid grid-cols-4 gap-1 p-2 justify-items-center">
        {Array.from({ length: totalRooms }).map((_, i) => (
          <div 
            key={i} 
            className={`w-4 h-5 transition-all duration-500 ${i < filledCount ? color : 'bg-white opacity-30'}`}
            style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
          >
            {i < filledCount && <div className="w-full h-full animate-pulse bg-white/20"></div>}
          </div>
        ))}
      </div>
    );
  };

  // 🌳 나무에 매달린 커다란 '벌집' 컴포넌트
  const HangingHive = ({ label, total, current, color, icon }) => (
    <div className="flex flex-col items-center group relative">
      {/* 🧶 매달린 줄 */}
      <div className="w-1 h-12 bg-[#78350F] mb-[-2px]"></div>
      
      {/* 🐝 커다란 벌집 틀 */}
      <div 
        className="relative w-44 h-52 bg-[#78350F]/10 border-4 border-[#FBBF24] shadow-2xl backdrop-blur-sm overflow-hidden flex flex-col items-center"
        style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
      >
        {/* 📊 제목과 아이콘 */}
        <div className="pt-6 text-center z-10">
          <span className="text-2xl">{icon}</span>
          <p className="text-[10px] font-black text-[#78350F] uppercase mt-1">{label}</p>
          <p className="text-xs font-bold text-[#B45309]">{current} / {total}</p>
        </div>

        {/* 🍯 뿅뿅 뚫린 작은 방들 (여기에 꿀이 채워짐!) */}
        <div className="mt-2 w-full overflow-y-auto no-scrollbar">
          <HexagonGrid totalRooms={total} filledCount={current} color={color} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFBEB] p-8 font-sans text-[#B45309]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-5xl font-black text-[#F59E0B] mb-2 tracking-tighter flex items-center justify-center gap-4">
          <span className="animate-bounce">🌳</span> 보카이브 성장 나무
        </h2>
        <p className="mb-16 font-bold opacity-70">학습할수록 벌집의 방들이 달콤한 꿀로 가득 찹니다!</p>

        {/* 🌳 메인 나무 보드 */}
        <div className="relative bg-white rounded-[5rem] p-20 shadow-2xl border-8 border-[#FDE68A] min-h-[650px] flex items-start justify-center">
          
          {/* 🪵 나무 그래픽 (SVG) */}
          <div className="absolute inset-0 flex justify-center items-end opacity-20 pointer-events-none">
            <svg width="800" height="600" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M400 600V200M400 350L150 250M400 300L650 200" stroke="#78350F" strokeWidth="50" strokeLinecap="round"/>
              <circle cx="400" cy="150" r="120" fill="#10B981" opacity="0.2"/>
              <circle cx="200" cy="200" r="80" fill="#10B981" opacity="0.1"/>
              <circle cx="600" cy="180" r="90" fill="#10B981" opacity="0.1"/>
            </svg>
          </div>

          {/* 🍯 팀장님의 '3대 벌집' (나무 가지에 하나씩!) */}
          <div className="relative z-10 flex flex-wrap justify-center gap-12 w-full">
            {/* 1. 진행률 벌집 (단어 수만큼 방 생성) */}
            <HangingHive 
              label="단어 진행률" 
              total={vocaData.length} 
              current={learnedWords.length} 
              color="bg-[#F59E0B]" 
              icon="📈" 
            />

            {/* 2. 출석 벌집 (30일 기준) */}
            <HangingHive 
              label="출석 도장" 
              total={30} 
              current={attendanceDays.length} 
              color="bg-[#FCD34D]" 
              icon="📅" 
            />

            {/* 3. 정답률 벌집 (최근 20문제 기준 예시) */}
            <HangingHive 
              label="정답률" 
              total={20} 
              current={15} 
              color="bg-[#D97706]" 
              icon="🎯" 
            />
          </div>

          {/* 🐝 날아다니는 꿀벌들 */}
          <div className="absolute top-20 right-32 text-5xl animate-bounce">🐝</div>
          <div className="absolute top-40 left-40 text-4xl animate-pulse">🐝</div>
        </div>

        {/* 📊 하단 요약 바 */}
        <div className="mt-12 flex justify-center gap-6">
          <div className="bg-[#F59E0B] text-white px-8 py-4 rounded-3xl font-black shadow-lg">
            총 수확한 꿀: {learnedWords.length + attendanceDays.length} 방울 🍯
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;