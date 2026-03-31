import React, { useState } from 'react';
import vocaData from '../data/vocaData.json';

const Quiz = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (currentIdx, userInput, quizResult, quizScore)
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [quizResult, setQuizResult] = useState(null); // 'correct' or 'wrong'
  const [quizScore, setQuizScore] = useState(0);

  const currentWord = vocaData[currentIdx];

  // ✅ 정답 확인 함수: camelCase (handleCheckAnswer)
  const handleCheckAnswer = () => {
    if (userInput.trim().toLowerCase() === currentWord.word.toLowerCase()) {
      setQuizResult("correct");
      setQuizScore(quizScore + 1);
    } else {
      setQuizResult("wrong");
    }
  };

  // ➡️ 다음 문제 이동 함수: camelCase (handleNextQuestion)
  const handleNextQuestion = () => {
    if (currentIdx < vocaData.length - 1) {
      setQuizResult(null);
      setUserInput("");
      setCurrentIdx(currentIdx + 1);
    } else {
      alert(`🎊 모든 테스트 완료! 당신의 점수는 ${quizScore + (quizResult === "correct" ? 1 : 0)} / ${vocaData.length} 입니다!`);
      // 여기에 결과 페이지로 이동하는 로직을 추가할 수 있습니다.
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] p-8 font-sans text-[#B45309] flex items-center justify-center">
      <div className="max-w-md w-full bg-white p-10 rounded-[3rem] shadow-2xl border-4 border-[#FBBF24] relative overflow-hidden text-center">
        
        {/* 🐝 진행도 표시바 */}
        <div className="absolute top-0 left-0 w-full h-2 bg-[#FEF3C7]">
          <div 
            className="h-full bg-[#F59E0B] transition-all duration-500" 
            style={{ width: `${((currentIdx + 1) / vocaData.length) * 100}%` }}
          ></div>
        </div>

        <div className="mt-4 mb-8">
          <span className="bg-[#FEF3C7] text-[#B45309] px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
            Question {currentIdx + 1} / {vocaData.length}
          </span>
          <h2 className="text-3xl font-black text-[#F59E0B] mt-4 tracking-tighter">꿀벌 단어 테스트 🎯</h2>
        </div>

        <div className="bg-[#FFFBEB] p-10 rounded-[2rem] mb-8 border-2 border-[#FEF3C7] shadow-inner">
          <p className="text-[#D97706] text-sm font-bold mb-2 uppercase">뜻 (Meaning)</p>
          <p className="text-4xl font-black text-[#78350F] break-keep">
            {currentWord.meaning}
          </p>
        </div>

        <div className="space-y-4">
          <input 
            type="text" 
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !quizResult && handleCheckAnswer()}
            className="w-full p-5 bg-white border-2 border-[#FDE68A] focus:border-[#F59E0B] rounded-2xl outline-none transition-all font-bold text-center text-2xl text-[#B45309] placeholder-[#D97706]/30"
            placeholder="영단어를 입력하세요"
            disabled={quizResult !== null}
          />
          
          {!quizResult ? (
            <button 
              onClick={handleCheckAnswer} 
              className="w-full bg-[#F59E0B] text-white p-5 rounded-2xl font-black text-xl hover:bg-[#B45309] transition-all transform active:scale-95 shadow-lg shadow-[#FEF3C7]"
            >
              정답 확인 🍯
            </button>
          ) : (
            <button 
              onClick={handleNextQuestion} 
              className="w-full bg-[#B45309] text-white p-5 rounded-2xl font-black text-xl hover:bg-[#78350F] transition-all transform animate-pulse shadow-lg"
            >
              다음 문제로 ➡️
            </button>
          )}
        </div>

        {/* 📊 결과 피드백 애니메이션 */}
        {quizResult && (
          <div className={`mt-8 p-6 rounded-2xl font-black text-lg transition-all transform scale-110 ${quizResult === 'correct' ? 'bg-[#ECFDF5] text-[#059669] border-2 border-[#10B981]' : 'bg-[#FEF2F2] text-[#DC2626] border-2 border-[#EF4444]'}`}>
            {quizResult === "correct" ? (
              <p>🍯 정답입니다! 아주 달콤하군요!</p>
            ) : (
              <p>🐝 잉~ 틀렸어요! 정답은 <span className="underline">{currentWord.word}</span></p>
            )}
          </div>
        )}

        <div className="mt-10 flex justify-between items-center text-sm font-bold opacity-60">
          <span>현재 점수</span>
          <span className="text-[#F59E0B] text-xl">{quizScore} / {vocaData.length}</span>
        </div>
      </div>
    </div>
  );
};

export default Quiz;