
from unittest.mock import patch

from django.test import TestCase
from rest_framework.test import APIClient


class AnalyzeCodeAPITests(TestCase):

    def setUp(self):
        self.client = APIClient()
        self.url = "/api/analyze/"

    @patch("Analysis.views.analyze_python_code")
    def test_valid_python_code(self, mock_analyzer):
        mock_analyzer.return_value = {
            "language": "python",
            "status": "completed",
            "summary": {"total_issues": 0},
            "issues": []
        }

        response = self.client.post(
            self.url,
            {
                "language": "python",
                "code": "print('Hello')"
            },
            format="json"
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["success"])
        self.assertEqual(
            response.data["message"],
            "Code analysis completed"
        )
        mock_analyzer.assert_called_once()

    def test_missing_code(self):
        response = self.client.post(
            self.url,
            {"language": "python"},
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_missing_language(self):
        response = self.client.post(
            self.url,
            {"code": "print('Hello')"},
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_unsupported_language(self):
        response = self.client.post(
            self.url,
            {
                "language": "ruby",
                "code": "puts 'Hello'"
            },
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    def test_empty_code(self):
        response = self.client.post(
            self.url,
            {
                "language": "python",
                "code": ""
            },
            format="json"
        )

        self.assertEqual(response.status_code, 400)

    @patch("Analysis.views.analyze_python_code")
    def test_analyzer_error(self, mock_analyzer):
        mock_analyzer.side_effect = RuntimeError(
            "Pylint analysis timed out."
        )

        response = self.client.post(
            self.url,
            {
                "language": "python",
                "code": "print('Hello')"
            },
            format="json"
        )

        self.assertEqual(response.status_code, 500)
