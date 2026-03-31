import React, { useState } from 'react';
import vocaData from '../data/vocaData.json';

const AiQuiz = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (currentWord, aiSentence 등)
  const [currentWord, setCurrentWord] = useState(null);
  const [aiSentence, setAiSentence] = useState({ beginning: "", blank: "", end: "" });
  const [userAnswer, setUserAnswer] = useState("");
  const [quizStatus, setQuizStatus] = useState("idle"); // status -> quizStatus로 명확하게
  const [quizFeedback, setQuizFeedback] = useState(""); // feedback -> quizFeedback

  // API KEY는 팀장님의 소중한 자산이니 그대로 유지합니다!
  const API_KEY = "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"; 

  // 🍯 AI 문제 생성 함수: camelCase (handleGenerateAiQuestion)
  const handleGenerateAiQuestion = async () => {
    setQuizStatus("loading");
    setQuizFeedback("");
    setUserAnswer("");
    
    const randomIdx = Math.floor(Math.random() * vocaData.length);
    const wordObj = vocaData[randomIdx];
    setCurrentWord(wordObj);

    // AI에게 보카이브 컨셉을 살짝 흘려줍니다.
    const prompt = `Create an English sentence where '${wordObj.word}' fits. Replace ONLY '${wordObj.word}' with '____'. Response must be ONLY a JSON: { "beginning": "...", "blank": "____", "end": "..." }`;

    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:5173", 
          "X-Title": "Vocarchive App" // 제목도 보카이브로 변경!
        },
        body: JSON.stringify({
          "model": "openrouter/auto",
          "messages": [{ "role": "user", "content": prompt }]
        })
      });

      if (!response.ok) throw new Error(`HTTP Error ${response.status}`);

      const data = await response.json();
      if (!data.choices || data.choices.length === 0) throw new Error("AI 응답 데이터 없음");

      const aiResponse = data.choices[0].message.content;
      const cleanJson = aiResponse.replace(/```json|```/g, "").trim();
      const parsedSentence = JSON.parse(cleanJson);
      
      setAiSentence(parsedSentence);
      setQuizStatus("success");

    } catch (error) {
      console.error("AI 호출 실패:", error);
      setQuizStatus("error");
      setQuizFeedback("🐝: 잉~ 꿀벌 서버에 문제가 생겼어요. 다시 시도해볼까요?");
    }
  };

  // ✅ 정답 확인 함수: camelCase (handleCheckAnswer)
  const handleCheckAnswer = () => {
    if (userAnswer.trim().toLowerCase() === currentWord.word.toLowerCase()) {
      setQuizFeedback("🍯 정답입니다! 벌집에 꿀이 차오르고 있어요! (+20p)");
    } else {
      setQuizFeedback(`🐝 아쉬워요! 정답은 '${currentWord.word}'였습니다.`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] p-8 font-sans text-[#B45309]">
      <div className="max-w-3xl mx-auto space-y-10">
        
        {/* 🤖 헤더 섹션 */}
        <div className="text-center">
          <h2 className="text-4xl font-black text-[#F59E0B] mb-3 tracking-tighter flex items-center justify-center gap-3">
            <span>🤖</span> AI 스마트 퀴즈
          </h2>
          <p className="text-[#D97706] font-medium">인공지능 꿀벌이 실시간으로 생성한 문장을 맞춰보세요!</p>
        </div>

        {/* 🏠 시작 화면 (idle) */}
        {quizStatus === "idle" && (
          <div className="text-center py-24 bg-white rounded-[3rem] shadow-xl border-4 border-dashed border-[#FDE68A]">
            <div className="text-6xl mb-6">🐝</div>
            <button 
              onClick={handleGenerateAiQuestion} 
              className="bg-[#F59E0B] text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-[#B45309] transition-all transform hover:scale-105 shadow-lg shadow-[#FEF3C7]"
            >
              퀴즈 꿀 따러 가기
            </button>
          </div>
        )}

        {/* ⏳ 로딩 화면 (loading) */}
        {quizStatus === "loading" && (
          <div className="text-center py-24 bg-white rounded-[3rem] shadow-lg border-2 border-[#FBBF24]">
            <div className="animate-spin inline-block w-16 h-16 border-[6px] border-[#FEF3C7] border-t-[#F59E0B] rounded-full mb-6"></div>
            <p className="text-[#F59E0B] font-bold text-xl animate-pulse">AI 꿀벌이 문장을 빚는 중...</p>
          </div>
        )}

        {/* ✅ 문제 화면 (success) */}
        {quizStatus === "success" && (
          <div className="bg-white p-10 rounded-[3rem] shadow-2xl border-2 border-[#FBBF24] relative">
            <div className="absolute -top-6 -left-6 bg-[#F59E0B] text-white px-6 py-2 rounded-full font-bold shadow-md">
              Question
            </div>

            <div className="bg-[#FFFBEB] p-10 rounded-[2rem] mb-10 leading-relaxed text-2xl text-[#78350F] font-bold border-2 border-[#FEF3C7] shadow-inner text-center">
              "{aiSentence.beginning} "
              <span className="mx-2 px-6 py-1 bg-[#FBBF24] text-white rounded-xl shadow-sm ring-4 ring-[#FEF3C7]">
                {aiSentence.blank}
              </span>
              " {aiSentence.end}"
            </div>

            <div className="flex gap-4">
              <input 
                type="text" 
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCheckAnswer()}
                placeholder="정답 단어를 입력하세요"
                className="flex-1 p-5 bg-[#FFFBEB] border-2 border-[#FDE68A] focus:border-[#F59E0B] rounded-2xl outline-none transition-all font-bold text-xl text-[#B45309] placeholder-[#D97706]/50"
              />
              <button 
                onClick={handleCheckAnswer} 
                className="bg-[#B45309] text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-[#F59E0B] transition-all shadow-lg"
              >
                확인
              </button>
            </div>

            {quizFeedback && (
              <div className={`mt-8 p-6 rounded-2xl font-black text-center text-xl shadow-md transform animate-bounce-short ${quizFeedback.includes('정답') ? 'bg-[#ECFDF5] text-[#059669] border-2 border-[#10B981]' : 'bg-[#FEF2F2] text-[#DC2626] border-2 border-[#EF4444]'}`}>
                {quizFeedback}
              </div>
            )}

            <button 
              onClick={handleGenerateAiQuestion} 
              className="w-full mt-12 py-4 text-[#D97706] font-bold hover:text-[#F59E0B] transition-all border-t-2 border-[#FFFBEB] flex items-center justify-center gap-2"
            >
              다음 꿀단지 가져오기 <span>🍯 →</span>
            </button>
          </div>
        )}

        {/* ❌ 에러 화면 (error) */}
        {quizStatus === "error" && (
          <div className="text-center py-20 bg-white rounded-[3rem] shadow-lg border-4 border-[#FEE2E2]">
            <p className="text-[#DC2626] font-bold text-xl mb-6">{quizFeedback}</p>
            <button 
              onClick={handleGenerateAiQuestion} 
              className="bg-[#F59E0B] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#B45309] transition-all"
            >
              다시 시도하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiQuiz;