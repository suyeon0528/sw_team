import React, { useState, useEffect } from 'react';

const Attendance = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (attendedDays, isTodayMarked)
  const [attendedDays, setAttendedDays] = useState([]);
  const [isTodayMarked, setIsTodayMarked] = useState(false);

  // 📂 로컬 스토리지 데이터 불러오기: camelCase (loadAttendanceData)
  useEffect(() => {
    const loadAttendanceData = () => {
      const savedData = JSON.parse(localStorage.getItem('attendance')) || [];
      setAttendedDays(savedData);
      
      const today = new Date().toISOString().split('T')[0];
      if (savedData.includes(today)) setIsTodayMarked(true);
    };
    
    loadAttendanceData();
  }, []);

  // 🍯 출석 도장 찍기 함수: camelCase (handleCheckIn)
  const handleCheckIn = () => {
    const today = new Date().toISOString().split('T')[0];
    
    if (!attendedDays.includes(today)) {
      const newDays = [...attendedDays, today];
      setAttendedDays(newDays);
      localStorage.setItem('attendance', JSON.stringify(newDays));
      setIsTodayMarked(true);
      alert("🐝: 윙~ 오늘의 꿀 한 방울을 수확했습니다! (+10포인트)");
    }
  };

  // 📅 현재 달의 벌집 그리드 생성 (30일 기준)
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const currentDay = new Date().getDate();

  return (
    <div className="min-h-screen bg-[#FFFBEB] p-8 font-sans text-[#B45309] flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-[#FBBF24] relative overflow-hidden">
        
        {/* 🐝 헤더 섹션 */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4 animate-bounce">🍯</div>
          <h2 className="text-3xl font-black text-[#F59E0B] tracking-tight">성실한 꿀벌 체크</h2>
          <p className="text-[#D97706] text-sm mt-2 font-medium">매일 출석하고 벌집에 꿀을 채우세요!</p>
        </div>

        {/* 📅 벌집 모양 출석 달력 UI */}
        <div className="grid grid-cols-6 gap-3 mb-10">
          {daysInMonth.map(day => {
            const isPast = day < currentDay;
            const isToday = day === currentDay;
            // 과거 기록은 시각적으로 출석한 것처럼 보이게 랜덤 처리 (실제는 DB연동 필요)
            const hasHoney = isPast ? Math.random() > 0.4 : (isToday && isTodayMarked);

            return (
              <div 
                key={day} 
                className={`relative h-12 w-12 flex items-center justify-center font-bold text-xs transition-all duration-500
                  ${hasHoney ? 'text-white scale-110' : 'text-[#FEF3C7]'}`}
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                  backgroundColor: hasHoney ? '#F59E0B' : '#FEF3C7'
                }}
              >
                {hasHoney ? '🍯' : day}
              </div>
            );
          })}
        </div>

        {/* 🔘 출석 버튼 */}
        <button 
          onClick={handleCheckIn}
          disabled={isTodayMarked}
          className={`w-full py-5 rounded-2xl font-black text-xl transition-all shadow-lg transform active:scale-95
            ${isTodayMarked 
              ? 'bg-[#FEF3C7] text-[#D97706] cursor-not-allowed border-2 border-[#FDE68A]' 
              : 'bg-[#F59E0B] text-white hover:bg-[#B45309] hover:shadow-[#FEF3C7]'}`}
        >
          {isTodayMarked ? "오늘의 꿀 수확 완료 ✨" : "오늘의 꿀 따기 🐝"}
        </button>

        {/* 📊 누적 통계 박스 */}
        <div className="mt-8 p-6 bg-[#FFFBEB] rounded-2xl border-2 border-[#FDE68A] flex justify-between items-center shadow-inner">
          <div className="flex flex-col">
            <span className="text-[#D97706] text-sm font-bold">나의 누적 꿀단지</span>
            <span className="text-xs text-[#B45309] opacity-60">총 {attendedDays.length}일 출석 중</span>
          </div>
          <span className="text-4xl font-black text-[#F59E0B]">{attendedDays.length}일</span>
        </div>

        <p className="text-center mt-6 text-[10px] text-[#D97706] opacity-40">
          연속 출석 시 황금 꿀벌 배지를 획득할 수 있습니다!
        </p>
      </div>
    </div>
  );
};

export default Attendance;