import { useState } from 'react';
import Background from './components/Background';
import AuthScreen from './components/AuthScreen';
import Dashboard from './components/Dashboard';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { quizData } from './data/quizData';

export default function App() {
  const [view, setView] = useState('auth'); // 'auth' | 'dashboard' | 'quiz' | 'result'
  const [currentUser, setCurrentUser] = useState('');
  const [activeSubject, setActiveSubject] = useState('');
  const [quizResult, setQuizResult] = useState(null);

  function handleLogin(email) {
    setCurrentUser(email);
    setView('dashboard');
  }

  function handleStartQuiz(subject) {
    setActiveSubject(subject);
    setView('quiz');
  }

  function handleQuizFinish({ score, subject, answers }) {
    // Save to localStorage
    const histKey = currentUser + '_hist';
    const history = JSON.parse(localStorage.getItem(histKey)) || [];
    const date = new Date().toLocaleDateString();
    history.push({ sub: subject, sc: score, date });
    localStorage.setItem(histKey, JSON.stringify(history));

    setQuizResult({ score, subject, answers });
    setView('result');
  }

  function handleBackToDashboard() {
    setView('dashboard');
  }

  function handleLogout() {
    setCurrentUser('');
    setActiveSubject('');
    setQuizResult(null);
    setView('auth');
  }

  return (
    <>
      <Background />

      {view === 'auth' && (
        <AuthScreen onLogin={handleLogin} />
      )}

      {view === 'dashboard' && (
        <Dashboard
          key={view} // re-mount to refresh history from localStorage
          currentUser={currentUser}
          onStartQuiz={handleStartQuiz}
          onLogout={handleLogout}
        />
      )}

      {view === 'quiz' && (
        <QuizScreen
          key={activeSubject + Date.now()}
          subject={activeSubject}
          questions={quizData[activeSubject]}
          onFinish={handleQuizFinish}
        />
      )}

      {view === 'result' && quizResult && (
        <ResultScreen
          subject={quizResult.subject}
          score={quizResult.score}
          answers={quizResult.answers}
          onBackToDashboard={handleBackToDashboard}
        />
      )}
    </>
  );
}
