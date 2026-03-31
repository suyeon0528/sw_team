import React, { useState } from 'react';
import vocaData from '../data/vocaData.json';

const WordList = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (vocaWords, learnedCount, progressRate)
  const [vocaWords, setVocaWords] = useState(vocaData);
  const learnedCount = vocaWords.filter(w => w.learned).length;
  const progressRate = Math.round((learnedCount / vocaWords.length) * 100);

  // 🍯 단어 학습 상태 토글 함수: camelCase (handleToggleLearn)
  const handleToggleLearn = (id) => {
    setVocaWords(vocaWords.map(w => 
      w.id === id ? { ...w, learned: !w.learned } : w
    ));
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] p-8 font-sans text-[#B45309]">
      <div className="max-w-3xl mx-auto">
        
        {/* 📊 상단 헤더 & 진척도 섹션 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-[#F59E0B] mb-6 tracking-tighter flex items-center justify-center gap-3">
            <span>📖</span> 나의 꿀단지 단어장
          </h2>
          
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-[#FDE68A] relative overflow-hidden">
            <div className="flex justify-between items-end mb-3 px-2">
              <p className="font-black text-lg text-[#D97706]">오늘의 꿀 수확 현황 🐝</p>
              <p className="text-2xl font-black text-[#F59E0B]">{progressRate}%</p>
            </div>
            
            {/* 🍯 보카이브 스타일 프로그레스 바 */}
            <div className="w-full bg-[#FEF3C7] rounded-full h-6 border-2 border-[#FDE68A] overflow-hidden shadow-inner">
              <div 
                className="bg-[#F59E0B] h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(245,158,11,0.5)]" 
                style={{ width: `${progressRate}%` }}
              ></div>
            </div>
            <p className="mt-4 text-sm font-bold opacity-60">
              총 {vocaWords.length}개 중 {learnedCount}개의 꿀을 채웠어요!
            </p>
          </div>
        </div>
        
        {/* 📋 단어 리스트 (벌집 카드 스타일) */}
        <ul className="space-y-4">
          {vocaWords.map(word => (
            <li 
              key={word.id} 
              className={`flex justify-between items-center p-6 rounded-3xl border-2 transition-all duration-300 transform hover:-translate-y-1 shadow-sm
                ${word.learned 
                  ? 'bg-white border-[#F59E0B] shadow-[#FEF3C7]' 
                  : 'bg-white border-[#FDE68A] opacity-80 hover:opacity-100'}`}
            >
              <div className="flex flex-col">
                <span className={`text-2xl font-black mb-1 ${word.learned ? 'text-[#F59E0B]' : 'text-[#B45309]'}`}>
                  {word.word}
                </span>
                <span className="text-[#D97706] font-medium">{word.meaning}</span>
              </div>

              {/* 🍯 커스텀 꿀벌 체크 버튼 */}
              <button 
                onClick={() => handleToggleLearn(word.id)}
                className={`w-14 h-14 flex items-center justify-center rounded-2xl text-2xl transition-all duration-500
                  ${word.learned 
                    ? 'bg-[#F59E0B] shadow-lg rotate-[360deg] scale-110' 
                    : 'bg-[#FEF3C7] hover:bg-[#FDE68A]'}`}
              >
                {word.learned ? '🍯' : '🐝'}
              </button>
            </li>
          ))}
        </ul>

        {/* 🐝 하단 푸터 데코 */}
        <div className="mt-16 text-center opacity-30 text-4xl animate-pulse">
          🍯 🍯 🍯
        </div>
      </div>
    </div>
  );
};

export default WordList;