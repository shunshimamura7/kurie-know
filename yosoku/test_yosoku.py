import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import yosoku as y


class T(unittest.TestCase):
    def test_step(self):
        s = {"log": [], "hits": []}
        y.step(s, "2027-01-01", 100, .5, None)
        self.assertEqual((s["log"][0]["pos"], s["log"][0]["want"], s["log"][0]["acct"]), (0, 1, 1.0))
        y.step(s, "2027-01-02", 110, .9, None)          # 決めた次の日に入る＝この日の+10%は取らない
        self.assertAlmostEqual(s["log"][1]["acct"], .998); self.assertEqual(s["log"][1]["pos"], 1)
        self.assertAlmostEqual(s["log"][1]["hold"], .998 * 1.1)
        y.step(s, "2027-01-03", 121, None, None)        # +10%を取ってから降りる（費用）
        self.assertAlmostEqual(s["log"][2]["acct"], .998 * 1.1 * .998, 5)
        self.assertEqual((s["log"][2]["pos"], s["log"][2]["want"], s["log"][2]["trades"]), (0, 0, 2))
        y.step(s, "2027-01-04", 50, .2, None)           # 持っていない日の下げは受けない
        self.assertEqual(s["log"][3]["acct"], s["log"][2]["acct"])

    def test_line(self):
        s = {"log": [], "hits": []}
        y.step(s, "2027-01-01", 1, .7, None); self.assertEqual(s["log"][0]["want"], 0)

    def test_rank(self):
        self.assertIsNone(y.rank([1] * 10))
        self.assertAlmostEqual(y.rank(list(range(1, 366))), 1.0)
        self.assertIsNone(y.rank([1.0] * 300 + [None]))

    def test_band_hit(self):
        s = {"log": [], "hits": []}
        for i in range(8):
            y.step(s, f"2027-01-{i+1:02d}", 100 + i, .5, [90, 95, 105, 110])
        self.assertEqual(s["hits"], [{"d": "2027-01-01", "in50": False, "in80": True}])

    def test_ratio(self):
        import datetime as dt
        r = lambda t, v: [t, "B", "", "", "", "", v, ""]
        self.assertEqual(y.ratio_from([r("2027-01-01 22:55:00", "9"), r("2027-01-01 23:00:00", "9"), r("2027-01-01 23:05:00", "1"), r("2027-01-01 23:55:00", "2"), r("2027-01-02 00:00:00", "3")], dt.date(2027, 1, 1)), 2)


if __name__ == "__main__":
    unittest.main()
