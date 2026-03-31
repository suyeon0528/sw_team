import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ExamSelect = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (selectStep)
  const [selectStep, setSelectStep] = useState(1); // 1: 시험 선택, 2: 점수대 선택
  const navigate = useNavigate();

  // 🍯 시험 선택 함수: camelCase (handleExamSelect)
  const handleExamSelect = (examId) => {
    localStorage.setItem('selectedExam', examId);
    if (examId === 'toeic') {
      setSelectStep(2); // 토익이면 점수대 선택으로 이동
    } else {
      alert(`🐝: ${examId.toUpperCase()} 꿀단지 준비 완료! 학습을 시작해볼까요?`);
      navigate('/wordlist');
    }
  };

  // 📈 난이도 선택 함수: camelCase (handleLevelSelect)
  const handleLevelSelect = (level) => {
    localStorage.setItem('selectedLevel', level);
    alert(`🍯: 토익 ${level}점 목표! 벌집에 꿀을 가득 채워봅시다!`);
    navigate('/wordlist');
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] py-16 px-6 font-sans text-[#B45309]">
      <div className="max-w-4xl mx-auto">
        
        {selectStep === 1 ? (
          <>
            {/* 🎯 단계 1: 시험 종류 선택 */}
            <div className="text-center mb-16">
              <div className="text-6xl mb-6 animate-bounce">🎯</div>
              <h2 className="text-5xl font-black text-[#F59E0B] mb-4 tracking-tighter">수확할 꿀 종류 선택</h2>
              <p className="text-[#D97706] font-medium text-lg">어떤 시험을 위해 단어를 외우시나요?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['toeic', 'toefl', 'sat'].map((exam) => (
                <button 
                  key={exam}
                  onClick={() => handleExamSelect(exam)}
                  className="group relative p-12 bg-white rounded-[3rem] border-4 border-[#FEF3C7] hover:border-[#F59E0B] hover:shadow-[0_20px_50px_rgba(251,191,36,0.2)] transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="text-4xl font-black uppercase text-[#B45309] group-hover:text-[#F59E0B] transition-colors">
                    {exam}
                  </div>
                  <div className="mt-4 text-sm font-bold text-[#D97706] opacity-0 group-hover:opacity-100 transition-opacity">
                    선택하기 🐝
                  </div>
                  {/* 벌집 무늬 장식 */}
                  <div className="absolute top-2 right-2 opacity-5 text-4xl">🍯</div>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* 🚀 단계 2: 토익 목표 점수 선택 */}
            <div className="text-center mb-16">
              <div className="text-6xl mb-6">🚀</div>
              <h2 className="text-5xl font-black text-[#F59E0B] mb-4 tracking-tighter">TOEIC 목표 꿀농도</h2>
              <p className="text-[#D97706] font-medium text-lg">목표 점수에 맞는 단어 꿀단지를 추천해 드립니다.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {[
                { label: "600-700점", desc: "🐝 기초 필수 꿀 (입문)", val: "600" },
                { label: "700-800점", desc: "🍯 실전 빈출 꿀 (중급)", val: "700" },
                { label: "800-900점", desc: "✨ 고득점 완성 꿀 (상급)", val: "800" },
                { label: "900점 이상", desc: "👑 만점 여왕벌 꿀 (최상급)", val: "900" }
              ].map((level) => (
                <button 
                  key={level.val}
                  onClick={() => handleLevelSelect(level.val)}
                  className="p-8 bg-white rounded-[2.5rem] border-4 border-[#FEF3C7] hover:border-[#F59E0B] hover:shadow-xl transition-all text-left group"
                >
                  <div className="inline-block px-3 py-1 bg-[#FEF3C7] text-[#B45309] text-xs font-black rounded-full mb-3 group-hover:bg-[#F59E0B] group-hover:text-white transition-colors">
                    TARGET
                  </div>
                  <div className="text-3xl font-black text-[#78350F]">{level.label}</div>
                  <div className="text-[#D97706] mt-2 font-medium">{level.desc}</div>
                </button>
              ))}
            </div>

            <div className="text-center mt-12">
              <button 
                onClick={() => setSelectStep(1)} 
                className="text-[#D97706] text-sm font-bold hover:text-[#F59E0B] hover:underline flex items-center justify-center gap-2 mx-auto"
              >
                <span>←</span> 시험 다시 선택하기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ExamSelect;