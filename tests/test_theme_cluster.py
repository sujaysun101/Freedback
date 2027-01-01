import unittest

from tools.theme_cluster import classify_theme, export_themes_csv, summarize_themes


class TestFreedbackThemeCluster(unittest.TestCase):
    def test_classifies_and_counts_themes(self) -> None:
        items = [
            "Checkout page is very slow on mobile",
            "Login with SSO fails after timeout",
            "Can we export CSV reports?",
            "Please clarify invoice pricing",
        ]
        summary = dict(summarize_themes(items))
        self.assertEqual(summary["performance"], 2)
        self.assertEqual(summary["feature_request"], 1)
        self.assertEqual(summary["billing"], 1)
        self.assertEqual(classify_theme("Nice app overall"), "general")

    def test_rejects_blank_and_neutralizes_csv(self) -> None:
        with self.assertRaises(ValueError):
            classify_theme("   ")
        csv_out = export_themes_csv(["=SUM(A1:A2) crash"])
        self.assertIn("'=SUM(A1:A2) crash", csv_out)


if __name__ == "__main__":
    unittest.main()
