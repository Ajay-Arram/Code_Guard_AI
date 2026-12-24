# 🛡️ CodeGuard AI

CodeGuard AI is a full-stack web application designed to analyze source code, identify potential security vulnerabilities, detect code-quality issues, and provide structured analysis reports.

The application combines a React-based interactive dashboard with a Django REST Framework backend and Python static analysis tools.

---

## 📌 Project Overview

CodeGuard AI helps developers identify potential problems in their source code before deployment. Users can upload a source code file, select a programming language, and receive an analysis report containing detected issues, severity levels, and relevant line numbers.

Currently, Python static analysis is implemented using Pylint and Bandit.

## ✨ Features

- Interactive code analysis dashboard
- Source code file upload
- Programming language selection
- Python static code analysis
- Code-quality issue detection
- Potential security vulnerability detection
- Severity-level reporting
- Line number identification
- Analysis results dashboard
- Session-based analysis history
- Backend input validation
- Temporary file management
- Analyzer timeout protection

## 🛠️ Technology Stack

### Frontend

- React.js
- JavaScript
- CSS3
- Vite

### Backend

- Python
- Django
- Django REST Framework
- Django CORS Headers

### Code Analysis

- Pylint
- Bandit
- Python Subprocess
- Temporary File Management

### Database

- SQLite

### Development Tools

- Git and GitHub
- Visual Studio Code
- npm

---

## 🏗️ System Architecture

```text
User
  │
  ▼
React.js Frontend
  │
  ▼
Django REST API
  │
  ▼
Python Analyzer Service
  │
  ├── Pylint (Code Quality)
  │
  └── Bandit (Security Analysis)
  │
  ▼
JSON Analysis Report
  │
  ▼
React Dashboard
```

---

## 📂 Project Structure

```text
Code_Guard_AI/
│
├── code_backend/
│   ├── Analysis/
│   │   ├── services/
│   │   │   └── python_analyzer.py
│   │   ├── tests.py
│   │   ├── views.py
│   │   └── urls.py
│   │
│   ├── code_backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   └── manage.py
│
├── code_frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .github/
├── .gitignore
├── README.md
└── SECURITY.md
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Ajay-Arram/Code_Guard_AI.git
cd Code_Guard_AI
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd code_backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\activate
```

Install dependencies:

```bash
pip install django djangorestframework django-cors-headers pylint bandit

or 
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd code_frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the localhost URL displayed in the terminal, normally:

```text
http://localhost:5173/
```

Keep both frontend and backend servers running.

---

## 🔌 API Documentation

### Analyze Source Code

**Endpoint**

```http
POST /api/analyze/
```

**Content Type**

```text
application/json
```

### Example Request

```json
{
  "language": "python",
  "code": "print('Hello World')"
}
```

### Example Response

```json
{
  "success": true,
  "message": "Code analysis completed",
  "data": {
    "language": "python",
    "status": "completed",
    "summary": {
      "total_issues": 1
    },
    "issues": [
      {
        "tool": "pylint",
        "type": "convention",
        "severity": "medium",
        "message": "Missing module docstring",
        "line": 1,
        "column": 0,
        "rule": "missing-module-docstring"
      }
    ]
  }
}
```

The above finding is an illustrative example. Actual results depend on the submitted source code and analyzer configuration.

### HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Analysis completed successfully |
| 400 | Invalid input or unsupported language |
| 500 | Internal server or analyzer error |
| 501 | Analyzer not yet implemented |

---

## 🌐 Programming Language Support

| Language | Current Status |
|---|---|
| Python | Implemented |
| JavaScript | Planned |
| Java | Planned |
| C | Planned |
| C++ | Planned |

The application currently recognizes these five languages, while Python is the only language connected to an analyzer.

---

## 🔍 Analysis Tools

### Pylint

Pylint helps identify:

- Coding convention violations
- Potential programming errors
- Unused variables
- Undefined variables
- Code-quality issues
- Maintainability concerns

### Bandit

Bandit performs Python security analysis to identify potential issues such as:

- Hardcoded credentials
- Unsafe function usage
- Potential SQL injection patterns
- Insecure subprocess usage
- Other common security weaknesses

Static analysis findings are indicators that should be reviewed by a developer.

---

## 🔐 Security Features

- Submitted Python source is not intentionally executed.
- Temporary source files are used during analysis.
- Temporary directories are cleaned up after analysis.
- Analyzer subprocess timeouts are enforced.
- Python source size is limited to 100,000 bytes.
- Backend validates incoming requests.
- Structured error responses are returned.

For security-related concerns, refer to [SECURITY.md](SECURITY.md).

The current configuration is intended for development and should be hardened before production deployment.

---

## 🧪 Testing

Run backend tests:

```bash
cd code_backend
python manage.py test
```

Run frontend lint checks:

```bash
cd code_frontend
npm run lint
```

Build the frontend for production:

```bash
npm run build
```

---

## 🚀 Future Enhancements

- JavaScript static analysis
- Java static analysis
- C and C++ analysis
- AI-assisted vulnerability explanations
- Intelligent code improvement suggestions
- Persistent analysis history
- User authentication
- Downloadable analysis reports
- Severity-based filtering
- Dashboard analytics
- Cloud deployment
- CI/CD integration
- Automated security scanning

---

## ⚠️ Current Limitations

- Python is the only fully connected analyzer.
- Analysis history is stored temporarily in the frontend session.
- AI or machine-learning analysis is not currently integrated.
- Static analysis cannot guarantee that source code is completely secure.
- Backend dependencies should be pinned for reproducible installation.

---

## 🎯 Project Objective

The main objective of CodeGuard AI is to provide a centralized platform that helps developers improve source-code quality, identify potential security weaknesses, and understand analysis findings through an interactive and user-friendly dashboard.

---

## 📄 License

A project license has not yet been specified.

## 👨‍💻 Repository

[CodeGuard AI — GitHub Repository](https://github.com/Ajay-Arram/Code_Guard_AI)

---

**CodeGuard AI — Analyze. Identify. Improve. Secure.**