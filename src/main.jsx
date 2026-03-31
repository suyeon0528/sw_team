import './index.css'
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// 🐝 보카이브 엔진 시동 메시지! (브라우저 콘솔에서 확인하세요)
console.log("%c🍯 Vocarchive 리액트 엔진 가동 중!", "color: #F59E0B; font-size: 20px; font-weight: bold;");
console.log("🐝 1조 팀장님, 꿀단지 배달 준비 완료되었습니다!");

const rootElement = document.getElementById('root');

if (!rootElement) {
  // ⚠️ 벌집(root)을 찾지 못했을 때의 비상 상황!
  console.error("🚨 [비상] 벌집(root)을 찾을 수 없습니다! index.html을 확인해주세요.");
} else {
  // 🍯 렌더링 시작!
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  
  console.log("%c✅ 렌더링 명령 완료!", "color: #10B981; font-weight: bold;");
}