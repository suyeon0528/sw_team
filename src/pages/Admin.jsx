import React, { useState } from 'react';
import initialData from '../data/vocaData.json';

const Admin = () => {
  // 🐝 컨벤션 준수: 변수명 camelCase (vocaList, newVoca)
  const [vocaList, setVocaList] = useState(initialData);
  const [newVoca, setNewVoca] = useState({ word: "", meaning: "" });

  // 🍯 단어 추가 함수: camelCase (handleAddVoca)
  const handleAddVoca = () => {
    if (!newVoca.word || !newVoca.meaning) {
      return alert("꿀단지에 채울 단어와 뜻을 모두 입력해주세요! 🐝");
    }
    
    const newItem = { 
      id: Date.now(), 
      ...newVoca, 
      learned: false 
    };
    
    setVocaList([...vocaList, newItem]);
    setNewVoca({ word: "", meaning: "" });
  };

  // 🗑️ 단어 삭제 함수: camelCase (handleDeleteVoca)
  const handleDeleteVoca = (id) => {
    if (window.confirm("이 꿀단지(단어)를 정말 창고에서 삭제하시겠습니까?")) {
      setVocaList(vocaList.filter(item => item.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBEB] p-8 font-sans text-[#B45309]">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border-2 border-[#FBBF24] overflow-hidden">
        
        {/* 🐝 헤더: 보카이브 테마 컬러 */}
        <div className="bg-[#F59E0B] p-6 text-white text-center">
          <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
            <span>🍯</span> 보카이브 관리 창고
          </h2>
          <p className="mt-2 opacity-90 text-sm">새로운 꿀(단어)을 창고에 차곡차곡 채워보세요!</p>
        </div>

        {/* 🍯 단어 추가 입력창 */}
        <div className="p-8 border-b-2 border-dashed border-[#FBBF24]">
          <div className="flex gap-4 items-center">
            <input 
              placeholder="🍯 영단어 입력" 
              value={newVoca.word}
              onChange={(e) => setNewVoca({...newVoca, word: e.target.value})}
              className="flex-1 border-2 border-[#FBBF24] p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-[#FFFBEB] text-[#B45309]"
            />
            <input 
              placeholder="🐝 뜻 입력" 
              value={newVoca.meaning}
              onChange={(e) => setNewVoca({...newVoca, meaning: e.target.value})}
              className="flex-1 border-2 border-[#FBBF24] p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F59E0B] bg-[#FFFBEB] text-[#B45309]"
            />
            <button 
              onClick={handleAddVoca} 
              className="bg-[#F59E0B] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#B45309] transition-all transform active:scale-95 shadow-md"
            >
              꿀 추가
            </button>
          </div>
        </div>
        
        {/* 📋 단어 관리 테이블 */}
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>🐝</span> 창고 현황: <span className="text-[#F59E0B]">{vocaList.length}개의 꿀</span>
            </h3>
          </div>
          
          <div className="overflow-hidden rounded-2xl border border-[#FBBF24]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FFFBEB] text-[#B45309] border-b border-[#FBBF24]">
                  <th className="p-4 font-bold text-center w-16">No.</th>
                  <th className="p-4 font-bold">영단어</th>
                  <th className="p-4 font-bold">뜻</th>
                  <th className="p-4 text-center font-bold">관리</th>
                </tr>
              </thead>
              <tbody>
                {vocaList.map((item, index) => (
                  <tr key={item.id} className="border-b border-[#FFFBEB] hover:bg-[#FFFBEB] transition-colors group">
                    <td className="p-4 text-center text-sm opacity-60">{index + 1}</td>
                    <td className="p-4 font-semibold text-lg">{item.word}</td>
                    <td className="p-4 text-[#78350F]">{item.meaning}</td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => handleDeleteVoca(item.id)} 
                        className="text-red-300 hover:text-red-600 font-bold p-2 transition-all transform hover:scale-125"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;