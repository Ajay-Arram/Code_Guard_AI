
import { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/api/analyze/";

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [file, setFile] = useState(null);
  const [language, setLanguage] = useState("python");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const menuItems = ["Overview", "Programs", "Evidence", "Activity"];

  async function handleAnalyze() {
    if (!file) {
      setError("Please select a source code file first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const code = await file.text();

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          code: code,
          language: language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed.");
      }

      setResult(data.data);

      setHistory((previous) => [
        {
          id: Date.now(),
          filename: file.name,
          language: language,
          issues: data.data.summary?.total_issues ?? 0,
          status: "Completed",
        },
        ...previous,
      ]);
    } catch (err) {
      setError(err.message || "Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  }

  const totalIssues = result?.summary?.total_issues ?? 0;

  return (
    <div className="app">

      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">CodeGuard AI</div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={activePage === item ? "nav-item active" : "nav-item"}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="security-card">
            <h3>Secure Code</h3>
            <p>Analyze your code and improve software quality.</p>
          </div>
          <p className="team-name">CodeGuard AI Team</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP NAVBAR */}
        <header className="topbar">
          <div>
            <span className="muted">Workspace / </span>
            <strong>{activePage}</strong>
          </div>
          <span className="system-status">● System Ready</span>
        </header>

        <div className="dashboard">

          {/* OVERVIEW */}
          <section className="overview">
            <div className="overview-text">
              <p className="eyebrow">INTELLIGENT CODE ANALYSIS</p>
              <h1>Code Quality<br />Overview</h1>
              <p>
                Identify bugs, security vulnerabilities and
                code quality issues with CodeGuard AI.
              </p>

              <button
                className="primary-button"
                onClick={() => setActivePage("Programs")}
              >
                Analyze New Code
              </button>
            </div>

            <div className="analysis-circle">
              <div className="circle">
                <strong>{totalIssues}</strong>
                <span>Issues found</span>
              </div>
            </div>

            <div className="overview-metrics">
              <div>
                <span>Files analyzed</span>
                <strong>{history.length}</strong>
              </div>
              <div>
                <span>Issues detected</span>
                <strong>{totalIssues}</strong>
              </div>
              <div>
                <span>Analysis status</span>
                <strong>{result ? "Completed" : "Ready"}</strong>
              </div>
            </div>
          </section>

          {/* PROGRAMS / UPLOAD */}
          {activePage === "Programs" && (
            <section className="panel upload-panel">
              <h2>Analyze Your Code</h2>
              <p>Select a programming language and upload your source file.</p>

              <label htmlFor="language">Programming language</label>
              <select
                id="language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
              >
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="java">Java</option>
                <option value="c">C</option>
                <option value="cpp">C++</option>
              </select>

              <label htmlFor="source-file">Source code file</label>
              <input
                id="source-file"
                type="file"
                accept=".py,.js,.java,.c,.cpp"
                onChange={(event) => {
                  setFile(event.target.files[0] || null);
                  setError("");
                  setResult(null);
                }}
              />

              {file && <p>Selected file: {file.name}</p>}

              <button
                className="primary-button"
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? "Analyzing..." : "Start Analysis"}
              </button>

              {error && <p className="error-message">{error}</p>}
            </section>
          )}

          {/* ANALYSIS RESULT */}
          {result && (
            <section className="panel">
              <h2>Analysis Results</h2>
              <p>
                Language: {result.language} | Status: {result.status}
              </p>
              <h3>{totalIssues} issues detected</h3>

              {result.issues?.length > 0 ? (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Tool</th>
                        <th>Type</th>
                        <th>Severity</th>
                        <th>Message</th>
                        <th>Line</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.issues.map((issue, index) => (
                        <tr key={index}>
                          <td>{issue.tool}</td>
                          <td>{issue.type}</td>
                          <td>{issue.severity}</td>
                          <td>{issue.message}</td>
                          <td>{issue.line ?? "-"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>No issues were detected.</p>
              )}
            </section>
          )}

          {/* EVIDENCE */}
          <section className="panel evidence-panel">
            <div className="section-heading">
              <div>
                <h2>Evidence Inbox</h2>
                <p>Recent code analysis results</p>
              </div>
            </div>

            {history.length === 0 ? (
              <p className="empty-message">
                No analysis yet. Upload your first code file.
              </p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>File</th>
                      <th>Language</th>
                      <th>Issues</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item) => (
                      <tr key={item.id}>
                        <td>{item.filename}</td>
                        <td>{item.language}</td>
                        <td>{item.issues}</td>
                        <td><span className="status">{item.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* ACTIVITY */}
          <section className="panel activity-panel">
            <h2>Activity</h2>
            <div className="activity-item">
              <strong>Code analysis</strong>
              <p>
                {result
                  ? "Your latest analysis has completed."
                  : "Your analysis activity will appear here."}
              </p>
            </div>

            <h3>Supported Languages</h3>
            <p>Python · JavaScript · Java · C · C++</p>
          </section>

          <footer>
            CodeGuard AI · Intelligent Code Quality & Bug Detection Platform
          </footer>

        </div>
      </main>
    </div>
  );
}

export default App;
