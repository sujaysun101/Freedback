import unittest, sys; sys.path.insert(0, "tools")
from datetime import datetime, timedelta
from response_sla import FeedbackItem, deadline, status, response_hours, breach_report

T0 = datetime(2026, 12, 25, 9, 0, 0)
MET = FeedbackItem("a", T0, "normal", T0 + timedelta(hours=2))
LATE = FeedbackItem("b", T0, "critical", T0 + timedelta(hours=5))
OPEN_LATE = FeedbackItem("c", T0, "high")
OPEN_OK = FeedbackItem("d", T0, "low")

class T(unittest.TestCase):
    def test_deadline(self): self.assertEqual(deadline(MET), T0 + timedelta(hours=24)); self.assertEqual(deadline(LATE), T0 + timedelta(hours=4))
    def test_status(self):
        self.assertEqual(status(MET, T0), "met"); self.assertEqual(status(LATE, T0), "breached")
        self.assertEqual(status(OPEN_LATE, T0 + timedelta(hours=9)), "breached")
        self.assertEqual(status(OPEN_OK, T0 + timedelta(hours=9)), "pending")
    def test_response_hours(self): self.assertEqual(response_hours(MET), 2.0); self.assertIsNone(response_hours(OPEN_LATE))
    def test_report(self):
        r = breach_report([MET, LATE, OPEN_LATE, OPEN_OK], T0 + timedelta(hours=9))
        self.assertEqual(r["breached"], ["b", "c"]); self.assertEqual(r["met"], 1); self.assertEqual(r["pending"], 1)
    def test_unknown_priority(self):
        with self.assertRaises(ValueError): deadline(FeedbackItem("x", T0, "urgent"))

if __name__ == "__main__": unittest.main()
