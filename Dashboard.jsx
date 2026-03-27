const subjects = [
  { key: 'DBMS', icon: 'fa-database', label: 'DBMS' },
  { key: 'OS',   icon: 'fa-microchip', label: 'OS' },
  { key: 'CN',   icon: 'fa-network-wired', label: 'Network' },
  { key: 'DSA',  icon: 'fa-code', label: 'DSA' },
  { key: 'AI',   icon: 'fa-brain', label: 'AI' },
];

export default function Dashboard({ currentUser, onStartQuiz, onLogout }) {
  const history = JSON.parse(localStorage.getItem(currentUser + '_hist')) || [];

  return (
    <section className="container">
      {/* Top Nav */}
      <nav className="top-nav">
        <div className="user-info">
          <div className="avatar">
            <i className="fas fa-user-graduate"></i>
          </div>
          <h2>Welcome, {currentUser}</h2>
        </div>
        <div className="actions">
          <button onClick={onLogout} className="icon-btn logout" title="Logout">
            <i className="fas fa-power-off"></i>
          </button>
        </div>
      </nav>

      {/* Title */}
      <div className="main-title">
        <h1>Select a Subject</h1>
      </div>

      {/* Subject Cards */}
      <div className="subject-grid">
        {subjects.map((s) => (
          <div key={s.key} className="subject-card" onClick={() => onStartQuiz(s.key)}>
            <div className="card-icon">
              <i className={`fas ${s.icon}`}></i>
            </div>
            <h3>{s.label}</h3>
          </div>
        ))}
      </div>

      {/* Recent Performance */}
      <div className="dashboard-results glass-card">
        <div className="res-header">
          <h3><i className="fas fa-history"></i> Recent Performance</h3>
          <span className="badge">{history.length} Attempts</span>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Score</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center' }}>No attempts yet.</td>
                </tr>
              ) : (
                [...history].reverse().map((h, i) => {
                  const pass = h.sc >= 3;
                  return (
                    <tr key={i}>
                      <td>{h.sub}</td>
                      <td>{h.sc}/5</td>
                      <td className={pass ? 'status-pass' : 'status-fail'}>{pass ? 'PASS' : 'FAIL'}</td>
                      <td>{h.date}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
