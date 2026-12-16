
import { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: "⌂" },
    { name: "Code Analysis", icon: "⌘" },
    { name: "Upload Code", icon: "↑" },
    { name: "Analysis History", icon: "◷" },
    { name: "Reports", icon: "▤" },
  ];

  return (
    <div className="cg-app">
      <aside className="cg-sidebar">
        <div className="cg-brand">
          <div className="cg-brand-icon">CG</div>
          <div>
            <h2>CodeGuard AI</h2>
            <span>CODE INTELLIGENCE</span>
          </div>
        </div>

        <div className="cg-menu-label">WORKSPACE</div>

        <nav className="cg-nav">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`cg-nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="cg-nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="cg-sidebar-bottom">
          <div className="cg-security-card">
            <span className="cg-security-icon">🛡️</span>
            <h3>Secure Code</h3>
            <p>Analyze your code and improve its quality.</p>
          </div>

          <div className="cg-profile">
            <div className="cg-avatar">Code_Gaurd_AI_Team</div>
            <div>
              <span>Project Members</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="cg-main">
        <header className="cg-topbar">
          <div>
            <span className="cg-breadcrumb">Workspace /</span>
            <strong>{activePage}</strong>
          </div>
          <div className="cg-top-right">
            <span className="cg-status-dot"></span>
            System Ready
            <div className="cg-top-avatar">AJ</div>
          </div>
        </header>

        <section className="cg-content">
          <div className="cg-welcome">
            <div>
              <span className="cg-eyebrow">INTELLIGENT CODE ANALYSIS</span>
              <h1>
                {activePage === "Dashboard"
                  ? "Welcome to CodeGuard AI"
                  : activePage}
              </h1>
              <p>
                {activePage === "Dashboard"
                  ? "Analyze code, identify potential bugs, and improve software security."
                  : `Your ${activePage.toLowerCase()} workspace. More features are coming soon.`}
              </p>
            </div>

            <button
              className="cg-primary-button"
              onClick={() => setActivePage("Upload Code")}
            >
              <span>＋</span> Analyze New Code
            </button>
          </div>

          <div className="cg-stats">
            <div className="cg-stat-card">
              <div className="cg-stat-top">
                <span>Total Analyses</span>
                <span className="cg-stat-icon blue">⌘</span>
              </div>
              <h2>0</h2>
              <p>Analysis sessions</p>
            </div>

            <div className="cg-stat-card">
              <div className="cg-stat-top">
                <span>Issues Detected</span>
                <span className="cg-stat-icon orange">⚠</span>
              </div>
              <h2>0</h2>
              <p>Potential code issues</p>
            </div>

            <div className="cg-stat-card">
              <div className="cg-stat-top">
                <span>Security Issues</span>
                <span className="cg-stat-icon red">🛡</span>
              </div>
              <h2>0</h2>
              <p>Potential vulnerabilities</p>
            </div>

            <div className="cg-stat-card">
              <div className="cg-stat-top">
                <span>Files Analyzed</span>
                <span className="cg-stat-icon green">▤</span>
              </div>
              <h2>0</h2>
              <p>Source code files</p>
            </div>
          </div>

          <div className="cg-section-grid">
            <div className="cg-panel cg-quick-panel">
              <div className="cg-panel-heading">
                <div>
                  <h2>Start Code Analysis</h2>
                  <p>Choose how you want to analyze your code.</p>
                </div>
                <span className="cg-heading-icon">⌘</span>
              </div>

              <div className="cg-upload-area">
                <div className="cg-upload-icon">↑</div>
                <h3>Upload your source code</h3>
                <p>
                  Submit your code file to detect potential bugs,
                  quality issues and security vulnerabilities.
                </p>
                <button
                  className="cg-outline-button"
                  onClick={() => setActivePage("Upload Code")}
                >
                  Go to Code Upload
                </button>
              </div>
            </div>

            <div className="cg-panel cg-tools-panel">
              <h2>Supported Languages</h2>
              <p>Available analysis languages</p>

              <div className="cg-language-list">
                <div><span className="cg-language-icon python">Py</span><strong>Python</strong><span>PY</span></div>
                <div><span className="cg-language-icon javascript">JS</span><strong>JavaScript</strong><span>JS</span></div>
                <div><span className="cg-language-icon java">Ja</span><strong>Java</strong><span>JAVA</span></div>
                <div><span className="cg-language-icon c">C</span><strong>C</strong><span>C</span></div>
                <div><span className="cg-language-icon cpp">C++</span><strong>C++</strong><span>CPP</span></div>
              </div>
            </div>
          </div>

          <div className="cg-panel cg-activity-panel">
            <div className="cg-panel-heading">
              <div>
                <h2>Recent Analysis</h2>
                <p>Your latest code analysis activity will appear here.</p>
              </div>
              <button
                className="cg-text-button"
                onClick={() => setActivePage("Analysis History")}
              >
                View History →
              </button>
            </div>

            <div className="cg-empty-state">
              <div className="cg-empty-icon">⌕</div>
              <h3>No analysis yet</h3>
              <p>Upload your first code file to get started.</p>
            </div>
          </div>

          <footer className="cg-footer">
            CodeGuard AI · Intelligent Code Quality & Bug Detection Platform
          </footer>
        </section>
      </main>
    </div>
  );
}

export default App;
