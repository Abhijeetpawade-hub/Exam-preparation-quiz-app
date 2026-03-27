export default function ResultScreen({ subject, score, answers, onBackToDashboard }) {
  const pass = score >= 3;

  return (
    <section className="container">
      <div className="glass-card result-card">
        <div className="emoji">{pass ? '🎉' : '📚'}</div>
        <h1>{pass ? 'Congratulations!' : 'Try Again!'}</h1>
        <div className="score-circle">
          <span>{score}/5</span>
        </div>

        <div className="review-section">
          <h3>Detailed Answer Review</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Your Choice</th>
                  <th>Correct Answer</th>
                </tr>
              </thead>
              <tbody>
                {answers.map((ans, i) => (
                  <tr key={i}>
                    <td>{ans.q}</td>
                    <td style={{ color: ans.isCorrect ? '#10b981' : '#f87171' }}>{ans.user}</td>
                    <td style={{ color: '#10b981' }}>{ans.correct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <button onClick={onBackToDashboard} className="btn-glow">
          Back to Dashboard
        </button>
      </div>
    </section>
  );
}
