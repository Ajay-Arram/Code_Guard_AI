
import json
import subprocess
import sys
import tempfile

from pathlib import Path


MAX_CODE_SIZE = 100_000  # 100 KB
ANALYZER_TIMEOUT = 20   # seconds


def analyze_python_code(code):
    """
    Run Pylint and Bandit against Python source code.
    The submitted source is never executed.
    """

    if not isinstance(code, str) or not code.strip():
        raise ValueError("Python source code cannot be empty.")

    if len(code.encode("utf-8")) > MAX_CODE_SIZE:
        raise ValueError("Code exceeds the 100 KB size limit.")

    with tempfile.TemporaryDirectory() as temp_dir:
        file_path = Path(temp_dir) / "submitted_code.py"
        file_path.write_text(code, encoding="utf-8")

        pylint_result = run_pylint(file_path)
        bandit_result = run_bandit(file_path)

    issues = pylint_result + bandit_result

    return {
        "language": "python",
        "status": "completed",
        "summary": {
            "total_issues": len(issues)
        },
        "issues": issues
    }


def run_pylint(file_path):
    command = [
        sys.executable,
        "-m",
        "pylint",
        "--output-format=json",
        str(file_path)
    ]

    try:
        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=ANALYZER_TIMEOUT,
            check=False
        )
    except subprocess.TimeoutExpired:
        raise RuntimeError("Pylint analysis timed out.")

    try:
        findings = json.loads(result.stdout or "[]")
    except json.JSONDecodeError:
        raise RuntimeError("Could not read Pylint analysis results.")

    issues = []

    for finding in findings:
        issues.append({
            "tool": "pylint",
            "type": finding.get("type", "code_quality"),
            "severity": "medium",
            "message": finding.get("message", ""),
            "line": finding.get("line"),
            "column": finding.get("column"),
            "rule": finding.get("symbol")
        })

    return issues


def run_bandit(file_path):
    command = [
        sys.executable,
        "-m",
        "bandit",
        "-f",
        "json",
        str(file_path)
    ]

    try:
        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            timeout=ANALYZER_TIMEOUT,
            check=False
        )
    except subprocess.TimeoutExpired:
        raise RuntimeError("Bandit analysis timed out.")

    try:
        report = json.loads(result.stdout or "{}")
    except json.JSONDecodeError:
        raise RuntimeError("Could not read Bandit analysis results.")

    issues = []

    for finding in report.get("results", []):
        issues.append({
            "tool": "bandit",
            "type": "security",
            "severity": finding.get("issue_severity", "LOW").lower(),
            "message": finding.get("issue_text", ""),
            "line": finding.get("line_number"),
            "rule": finding.get("test_id")
        })

    return issues
