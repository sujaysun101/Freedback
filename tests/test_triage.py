
import unittest,sys; sys.path.insert(0,"tools")
from triage import score, rank, top_issue
class T(unittest.TestCase):
 def test_score(self): self.assertEqual(score("App crash on save"),5); self.assertEqual(score("nice"),0)
 def test_rank(self):
  items=[{"text":"slow export","count":3},{"text":"crash on save","count":1}]
  self.assertEqual(top_issue(items)["text"],"slow export")
if __name__=="__main__": unittest.main()
