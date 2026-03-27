import { useState, useEffect } from 'react';

export default function QuizScreen({ subject, questions, onFinish }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);

  const q = questions[index];
  const progress = ((index + 1) / questions.length) * 100;

  function handleAnswer(idx) {
    if (selected !== null) return; // already answered
    setSelected(idx);

    const isCorrect = idx === q.correct;
    const newAnswers = [
      ...answers,
      { q: q.q, user: q.a[idx], correct: q.a[q.correct], isCorrect },
    ];
    setAnswers(newAnswers);
    const newScore = score + (isCorrect ? 1 : 0);
    setScore(newScore);

    setTimeout(() => {
      if (index + 1 < questions.length) {
        setIndex(index + 1);
        setSelected(null);
      } else {
        onFinish({ score: newScore, subject, answers: newAnswers });
      }
    }, 1000);
  }

  function getOptionClass(idx) {
    if (selected === null) return 'option-btn';
    if (idx === q.correct) return 'option-btn correct';
    if (idx === selected) return 'option-btn wrong';
    return 'option-btn';
  }

  return (
    <section className="container">
      <div className="quiz-container glass-card">
        <div className="quiz-top">
          <h2>{subject}</h2>
          <div className="badge">{index + 1}/{questions.length}</div>
        </div>
        <div className="progress-wrapper">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <h3 id="question-text">{q.q}</h3>
        <div className="options-list">
          {q.a.map((opt, idx) => (
            <button
              key={idx}
              className={getOptionClass(idx)}
              onClick={() => handleAnswer(idx)}
              style={{ pointerEvents: selected !== null ? 'none' : 'auto' }}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
