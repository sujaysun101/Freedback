import sys
import unittest

sys.path.insert(0, "tools")
from triage import rank, score, top_issue


class T(unittest.TestCase):
    def test_score(self):
        self.assertEqual(score("App crash on save"), 5)
        self.assertEqual(score("nice"), 0)
        self.assertEqual(score(None), 0)

    def test_rank(self):
        items = [
            {"text": "slow export", "count": 3},
            {"text": "crash on save", "count": 1},
        ]
        self.assertEqual(top_issue(items)["text"], "slow export")

    def test_rank_handles_malformed_items(self):
        items = [
            {"count": 2},
            {"text": "broken button", "count": "invalid"},
            {"text": "app crash", "count": None},
            None,
        ]
        ranked = rank(items)
        self.assertEqual(len(ranked), 3)
        self.assertEqual(ranked[0]["text"], "app crash")

    def test_top_issue_empty(self):
        self.assertIsNone(top_issue([]))
        self.assertIsNone(top_issue(None))


if __name__ == "__main__":
    unittest.main()
