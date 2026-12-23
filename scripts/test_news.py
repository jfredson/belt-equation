#!/usr/bin/env python3
"""Checks for scripts/check_news.py (the news posts; tracker pattern, rule 4.16).

    python3 scripts/test_news.py
"""
from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))


class NewsPosts(unittest.TestCase):
    """scripts/check_news.py refuses a post that cannot be trusted (tracker pattern, rule 4.16)."""

    RECORDS = {"nodes": [{"id": "a-leaf", "revisions": [{"date": "2026-10-17"}], "resolved_on": None}], "entries": [], "scans": []}
    GOOD = ("---\ntitle: A leaf moves\ndate: 2026-10-18\nkind: rung-reached\nsummary: It moved.\nrecords: [a-leaf]\n"
            "sources:\n  - label: The paper\n    url: https://example.org/paper\n---\n\n## What happened\n\n"
            "On 27 April 2026 the centre [published it](https://example.org/paper).\n")

    def run_check(self, text, name="2026-10-18-a-leaf-moves.md"):
        import check_news
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp); (d / name).write_text(text, encoding="utf-8")
            problems, n = check_news.check(d, self.RECORDS)
        return problems

    def test_a_good_post_passes(self):
        self.assertEqual(self.run_check(self.GOOD), [])

    def test_a_figure_without_a_link_is_refused(self):
        bad = self.GOOD.replace("[published it](https://example.org/paper)", "published it")
        self.assertTrue(any("states a figure with no link" in p for p in self.run_check(bad)))

    def test_a_missing_record_is_refused(self):
        self.assertTrue(any("does not exist" in p for p in self.run_check(self.GOOD.replace("[a-leaf]", "[no-such-leaf]"))))

    def test_a_date_mismatch_is_refused(self):
        self.assertTrue(any("differs from the file name" in p for p in self.run_check(self.GOOD, name="2026-10-01-a-leaf-moves.md")))

    def test_a_record_with_no_change_near_the_date_is_refused(self):
        far = self.GOOD.replace("date: 2026-10-18", "date: 2026-12-30")
        self.assertTrue(any("shows no dated change" in p for p in self.run_check(far, name="2026-12-30-a-leaf-moves.md")))

    def test_no_source_is_refused(self):
        bad = self.GOOD.replace("sources:\n  - label: The paper\n    url: https://example.org/paper\n", "")
        self.assertTrue(any("cites no source" in p for p in self.run_check(bad)))

    def test_the_opener_need_not_name_a_record(self):
        opener = self.GOOD.replace("kind: rung-reached", "kind: start-here").replace("records: [a-leaf]\n", "")
        self.assertEqual(self.run_check(opener, name="2026-10-18-start-here.md"), [])



class MissionNews(unittest.TestCase):
    """Mission news, the eighth kind (tracker pattern rule 4.20, ruled by John 2026-10-21)."""

    MISSIONS = [{"id": "hera", "milestones": [
        {"state": "plan", "start": "2026-11-01", "end": "2026-11-30"},
        {"state": "done", "start": "2026-10-07", "end": "2026-10-07"},
    ]}]
    RECORDS = {"nodes": [], "entries": [], "scans": [], "missions": MISSIONS}
    GOOD = ("---\ntitle: Hera sees its asteroids\ndate: 2026-10-08\nkind: mission-news\nsummary: It saw them.\n"
            "missions: [hera]\nsources:\n  - label: ESA\n    url: https://example.org/esa\n---\n\n"
            "On 7 October Hera [saw Didymos](https://example.org/esa).\n\nThis doesn't change my odds.\n")

    def run_check(self, files):
        import check_news
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp)
            for name, text in files.items():
                (d / name).write_text(text, encoding="utf-8")
            problems, n = check_news.check(d, self.RECORDS)
        return problems

    def test_a_good_post_passes(self):
        self.assertEqual(self.run_check({"2026-10-08-hera-sees-its-asteroids.md": self.GOOD}), [])

    def test_no_mission_is_refused(self):
        bad = self.GOOD.replace("missions: [hera]\n", "")
        self.assertTrue(any("names no mission" in p for p in self.run_check({"2026-10-08-hera.md": bad})))

    def test_an_unknown_mission_is_refused(self):
        bad = self.GOOD.replace("[hera]", "[nope]")
        self.assertTrue(any("not on the Missions page" in p for p in self.run_check({"2026-10-08-hera.md": bad})))

    def test_nothing_marked_near_the_date_is_refused(self):
        far = self.GOOD.replace("2026-10-08", "2026-12-20")
        self.assertTrue(any("no milestone marked done" in p for p in self.run_check({"2026-12-20-hera.md": far})))

    def test_a_post_need_not_end_on_the_odds(self):
        # John, 2026-11-09: mission news sticks to the news; the odds line is no longer required.
        plain = self.GOOD.replace("This doesn't change my odds.", "Next it arrives.")
        self.assertEqual(self.run_check({"2026-10-08-hera.md": plain}), [])

    def test_a_third_post_in_one_week_is_refused(self):
        posts = {f"2026-10-0{d}-hera-{d}.md": self.GOOD.replace("2026-10-08", f"2026-10-0{d}") for d in (6, 7, 8)}
        self.assertTrue(any("the ceiling is 2 a week" in p for p in self.run_check(posts)))

    def test_only_mission_news_names_missions(self):
        bad = self.GOOD.replace("kind: mission-news", "kind: claim").replace("missions: [hera]\n", "missions: [hera]\nrecords: [x]\n")
        self.assertTrue(any("only a mission news post names missions" in p for p in self.run_check({"2026-10-08-hera.md": bad})))


class Discovery(unittest.TestCase):
    """A discovery, the ninth kind (asked for by John 2026-10-27): names no record or mission."""

    RECORDS = {"nodes": [], "entries": [], "scans": [], "missions": []}
    GOOD = ("---\ntitle: A new dwarf planet candidate\ndate: 2026-10-27\nkind: discovery\nsummary: Found.\n"
            "sources:\n  - label: The release\n    url: https://example.org/release\n---\n\n"
            "On 13 October it was [found](https://example.org/release).\n\nIt moves none of my odds.\n")

    def run_check(self, text, name="2026-10-27-a-find.md"):
        import check_news
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp); (d / name).write_text(text, encoding="utf-8")
            problems, n = check_news.check(d, self.RECORDS)
        return problems

    def test_a_good_post_passes(self):
        self.assertEqual(self.run_check(self.GOOD), [])

    def test_it_need_not_name_a_record(self):
        self.assertFalse(any("names no record" in p for p in self.run_check(self.GOOD)))

    def test_a_post_need_not_end_on_the_odds(self):
        # John, 2026-11-09: a discovery post sticks to the news; the odds line is no longer required.
        self.assertEqual(self.run_check(self.GOOD.replace("It moves none of my odds.", "Next comes the infrared.")), [])

    def test_it_may_not_name_a_mission(self):
        bad = self.GOOD.replace("sources:", "missions: [hera]\nsources:")
        self.assertTrue(any("only a mission news post names missions" in p for p in self.run_check(bad)))


class YearInReview(unittest.TestCase):
    """A year in review, the eleventh kind (John's ruling of 2026-11-15, the same on all five trackers): at most
    one a calendar year, and a record it names must show a dated change in the post's own calendar year."""

    RECORDS = {"nodes": [{"id": "early-leaf", "revisions": [{"date": "2026-02-03"}], "resolved_on": None},
                         {"id": "old-leaf", "revisions": [{"date": "2025-06-01"}], "resolved_on": None}],
               "entries": [], "scans": [], "missions": []}
    GOOD = ("---\ntitle: What the year did to my odds\ndate: 2026-12-29\nkind: year-in-review\nsummary: The year.\n"
            "sources:\n  - label: The story so far\n    url: https://example.org/story\n---\n\n"
            "The number held at [0.465 percent](https://example.org/story).\n\nNext year has a review.\n")

    def run_check(self, posts):
        import check_news
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp)
            for name, text in posts.items():
                (d / name).write_text(text, encoding="utf-8")
            problems, n = check_news.check(d, self.RECORDS)
        return problems

    def test_the_kind_is_accepted(self):
        self.assertEqual(self.run_check({"2026-12-29-the-year.md": self.GOOD}), [])

    def test_a_record_changed_earlier_in_the_same_year_passes(self):
        # Ten months before the post: outside the fourteen-day window, inside the calendar year.
        ok = self.GOOD.replace("sources:", "records: [early-leaf]\nsources:")
        self.assertEqual(self.run_check({"2026-12-29-the-year.md": ok}), [])

    def test_a_record_with_no_change_that_year_is_refused(self):
        bad = self.GOOD.replace("sources:", "records: [old-leaf]\nsources:")
        self.assertTrue(any("shows no dated change in 2026" in p for p in self.run_check({"2026-12-29-the-year.md": bad})))

    def test_a_second_post_in_the_same_year_is_refused(self):
        second = self.GOOD.replace("date: 2026-12-29", "date: 2026-12-31")
        problems = self.run_check({"2026-12-29-the-year.md": self.GOOD, "2026-12-31-the-year-again.md": second})
        self.assertTrue(any("at most one a calendar year" in p for p in problems))

    def test_one_post_in_each_of_two_years_passes(self):
        next_year = self.GOOD.replace("date: 2026-12-29", "date: 2027-12-29")
        self.assertEqual(self.run_check({"2026-12-29-the-year.md": self.GOOD, "2027-12-29-the-year.md": next_year}), [])

    def test_a_figure_still_needs_a_link(self):
        bad = self.GOOD.replace("Next year has a review.", "It held for 8 weeks.")
        self.assertTrue(self.run_check({"2026-12-29-the-year.md": bad}))

    def test_it_may_not_name_a_mission(self):
        bad = self.GOOD.replace("sources:", "missions: [hera]\nsources:")
        self.assertTrue(any("only a mission news post names missions" in p for p in self.run_check({"2026-12-29-the-year.md": bad})))


class Explainer(unittest.TestCase):
    """An explainer, the tenth kind (approved by John 2026-12-21): names a record, which need show no change."""

    RECORDS = NewsPosts.RECORDS
    GOOD = NewsPosts.GOOD.replace("kind: rung-reached", "kind: explainer")
    run_check = NewsPosts.run_check

    def test_a_record_with_no_recent_change_passes(self):
        far = self.GOOD.replace("date: 2026-10-18", "date: 2026-12-30")
        self.assertEqual(self.run_check(far, name="2026-12-30-a-leaf-moves.md"), [])

    def test_it_must_name_a_record(self):
        bare = self.GOOD.replace("records: [a-leaf]\n", "")
        self.assertTrue(any("names no record" in p for p in self.run_check(bare)))

    def test_the_record_must_exist(self):
        self.assertTrue(any("does not exist" in p for p in self.run_check(self.GOOD.replace("[a-leaf]", "[no-such-leaf]"))))

    def test_a_figure_without_a_link_is_refused(self):
        bad = self.GOOD.replace("[published it](https://example.org/paper)", "published it")
        self.assertTrue(any("states a figure with no link" in p for p in self.run_check(bad)))

    def test_it_may_not_name_a_mission(self):
        bad = self.GOOD.replace("sources:", "missions: [hera]\nsources:")
        self.assertTrue(any("only a mission news post names missions" in p for p in self.run_check(bad)))


class MissionsFile(unittest.TestCase):
    """scripts/missions.py refuses a missions file that cannot be trusted (rule 4.20)."""

    def base(self):
        return {"checked": "2026-10-21", "mission": [{
            "id": "hera", "name": "Hera", "url": "https://example.org", "operator": "ESA", "group": "asteroids",
            "what": "w", "why": "y", "steps": [], "step_note": "none", "checked": "2026-10-21",
            "milestone": [{"what": "Arrives", "when": "2026-11", "state": "plan",
                           "sources": [{"label": "ESA", "url": "https://example.org"}]}]}]}

    def problems(self, data):
        import missions
        return missions.validate(data, {"a-step"})[0]

    def test_the_real_file_passes(self):
        import missions, compute
        root = Path(__file__).resolve().parent.parent
        tree = compute.load_tree(root / "data")
        data = missions.load(root / "data" / "missions.toml")
        self.assertEqual(missions.validate(data, {n["id"] for n in tree["nodes"]})[0], [])

    def test_a_good_file_passes(self):
        self.assertEqual(self.problems(self.base()), [])

    def test_a_milestone_with_no_source_is_refused(self):
        d = self.base(); d["mission"][0]["milestone"][0]["sources"] = []
        self.assertTrue(any("cites no source" in p for p in self.problems(d)))

    def test_a_sharpened_or_unknown_date_form_is_refused(self):
        d = self.base(); d["mission"][0]["milestone"][0]["when"] = "November-ish 2026"
        self.assertTrue(any("not in a form" in p for p in self.problems(d)))

    def test_done_in_the_future_is_refused(self):
        d = self.base(); d["mission"][0]["milestone"][0]["state"] = "done"
        self.assertTrue(any("dated after the file was checked" in p for p in self.problems(d)))

    def test_a_moved_date_keeps_its_old_date_and_day(self):
        d = self.base(); d["mission"][0]["milestone"][0]["was"] = "2026-10"
        self.assertTrue(any("needs both `was`" in p for p in self.problems(d)))

    def test_an_unknown_step_is_refused(self):
        d = self.base(); d["mission"][0]["steps"] = ["no-such-step"]
        self.assertTrue(any("not in the tree" in p for p in self.problems(d)))

    def test_a_span_is_drawn_across_the_whole_span(self):
        import missions
        r = missions.resolve_date({"from": "late 2028", "to": "early 2029"})
        self.assertEqual((r["start"].isoformat(), r["end"].isoformat(), r["span"]), ("2028-09-01", "2029-04-30", True))


if __name__ == "__main__":
    unittest.main()
