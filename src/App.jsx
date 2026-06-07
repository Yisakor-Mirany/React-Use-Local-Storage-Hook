import useLocalStorage from './hooks/useLocalStorage';
import './App.css';

/**
 * Demo application for the useLocalStorage hook.
 * Shows three persisted settings: dark mode toggle, a string preference,
 * and a JSON object preference — all survive a page refresh.
 */
function App() {
  // --- Persisted settings (each survives a full page refresh) ---
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [username, setUsername] = useLocalStorage('username', '');
  const [fontSize, setFontSize] = useLocalStorage('fontSize', { size: 16, label: 'Medium' });

  // Font-size options stored as objects to demonstrate JSON persistence
  const fontSizes = [
    { size: 14, label: 'Small' },
    { size: 16, label: 'Medium' },
    { size: 20, label: 'Large' },
  ];

  return (
    // Apply the dark-mode class at the root so CSS can target it globally
    <div className={`app-wrapper ${darkMode ? 'dark' : ''}`} style={{ fontSize: fontSize.size }}>
      <div className="card">
        {/* ── Header ── */}
        <header className="app-header">
          <div className="header-text">
            <span className="course-tag">AD312 Assignment</span>
            <h1>useLocalStorage Hook</h1>
            <p className="subtitle">
              Settings below are saved to <code>localStorage</code> automatically — try refreshing
              the page!
            </p>
          </div>
          {/* Dark-mode badge shows current persisted state */}
          <span className={`mode-badge ${darkMode ? 'dark-badge' : 'light-badge'}`}>
            {darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </span>
        </header>

        <hr className="divider" />

        {/* ── Setting 1 — Dark Mode (boolean) ── */}
        <section className="setting-section">
          <div className="setting-label">
            <strong>Dark Mode</strong>
            <span className="setting-hint">Saved as a boolean in localStorage</span>
          </div>
          <button
            className={`toggle-btn ${darkMode ? 'toggle-on' : 'toggle-off'}`}
            onClick={() => setDarkMode((prev) => !prev)}
            aria-pressed={darkMode}
          >
            {darkMode ? 'Turn Off' : 'Turn On'}
          </button>
        </section>

        {/* ── Setting 2 — Username (string) ── */}
        <section className="setting-section">
          <div className="setting-label">
            <strong>Username</strong>
            <span className="setting-hint">Saved as a string in localStorage</span>
          </div>
          <input
            type="text"
            className="text-input"
            placeholder="Enter your name…"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </section>

        {/* ── Setting 3 — Font Size (object) ── */}
        <section className="setting-section">
          <div className="setting-label">
            <strong>Font Size</strong>
            <span className="setting-hint">Saved as an object in localStorage</span>
          </div>
          <div className="btn-group">
            {fontSizes.map((opt) => (
              <button
                key={opt.label}
                className={`size-btn ${fontSize.label === opt.label ? 'size-active' : ''}`}
                onClick={() => setFontSize(opt)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </section>

        <hr className="divider" />

        {/* ── Live localStorage Inspector ── */}
        <section className="inspector">
          <h2>localStorage Inspector</h2>
          <p className="inspector-hint">Live snapshot of what is actually stored:</p>
          <table className="inspector-table">
            <thead>
              <tr>
                <th>Key</th>
                <th>Stored value (raw JSON)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>darkMode</code></td>
                <td><code>{JSON.stringify(darkMode)}</code></td>
              </tr>
              <tr>
                <td><code>username</code></td>
                <td><code>{JSON.stringify(username)}</code></td>
              </tr>
              <tr>
                <td><code>fontSize</code></td>
                <td><code>{JSON.stringify(fontSize)}</code></td>
              </tr>
            </tbody>
          </table>
        </section>

        <footer className="app-footer">
          Built with React + Vite &nbsp;·&nbsp; AD312 Custom Hook Assignment
        </footer>
      </div>
    </div>
  );
}

export default App;
