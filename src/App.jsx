import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Main from './pages/Main';
import WordList from './pages/WordList';
import Quiz from './pages/Quiz';
import AiQuiz from './pages/AiQuiz';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import MyPage from './pages/MyPage';
import ExamSelect from './pages/ExamSelect';

const App = () => {
  return (
    <BrowserRouter>
      {/* 🐝 글로벌 내비게이션 바: 보카이브 시그니처 디자인 */}
      <nav className="p-5 bg-white border-b-4 border-[#FBBF24] shadow-md flex justify-between items-center sticky top-0 z-[100] font-sans">
        <Link to="/" className="text-2xl font-black text-[#F59E0B] flex items-center gap-2 tracking-tighter">
          <span>🐝</span> Vocarchive
        </Link>
        
        <div className="flex gap-6 items-center text-sm font-black text-[#B45309] uppercase tracking-wider">
          <Link to="/wordlist" className="hover:text-[#F59E0B] transition-colors">단어장</Link>
          <Link to="/quiz" className="hover:text-[#F59E0B] transition-colors">퀴즈</Link>
          <Link to="/ai-quiz" className="hover:text-[#F59E0B] transition-colors bg-[#FEF3C7] px-3 py-1 rounded-lg">AI 퀴즈 🤖</Link>
          <Link to="/dashboard" className="hover:text-[#F59E0B] transition-colors">대시보드</Link>
          <Link to="/attendance" className="hover:text-[#F59E0B] transition-colors">출석</Link>
          <Link to="/mypage" className="hover:text-[#F59E0B] transition-colors text-xl">👤</Link>
          <Link to="/admin-login" className="opacity-30 hover:opacity-100 transition-opacity text-[10px]">ADMIN</Link>
        </div>
      </nav>

      {/* 🍯 라우팅 시스템: 모든 페이지의 길을 연결! */}
      <div className="min-h-[calc(100-76px)]">
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/wordlist" element={<WordList />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/ai-quiz" element={<AiQuiz />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/exam-select" element={<ExamSelect />} />
        </Routes>
      </div>

      {/* 🐝 하단 꿀벌 장식 */}
      <div className="fixed bottom-6 right-6 pointer-events-none select-none">
        <div className="bg-white p-3 rounded-full shadow-lg border-2 border-[#FBBF24] animate-bounce">
          🐝
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;