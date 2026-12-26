import sys, unittest
sys.path.insert(0, "tools")
from sentiment_buckets import score_text, bucket_for_score, bucket_feedback, bucket_counts

class T(unittest.TestCase):
    def test_score(self):
        self.assertEqual(score_text("great and easy to use, love it"), 3)
        self.assertEqual(score_text("slow and broken"), -2)
        self.assertEqual(score_text("it works"), 0)
    def test_bucket(self):
        self.assertEqual(bucket_for_score(2), "positive")
        self.assertEqual(bucket_for_score(-3), "negative")
        self.assertEqual(bucket_for_score(1), "neutral")
    def test_counts(self):
        texts = ["great easy good", "slow broken crash", "plain note"]
        self.assertEqual(bucket_counts(texts), {"positive": 1, "neutral": 1, "negative": 1})
        self.assertEqual(bucket_feedback(texts)["positive"], ["great easy good"])

if __name__ == "__main__":
    unittest.main()
