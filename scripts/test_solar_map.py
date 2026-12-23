#!/usr/bin/env python3
"""Checks for the interactive map on the Missions page (docs/solar-map.md). No network.

    python3 scripts/test_solar_map.py
"""
import json, math, re, tomllib, unittest
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FLEET = json.loads((ROOT / "data/solar-map/spacecraft.json").read_text())
PATHS = json.loads((ROOT / "data/solar-map/long-paths.json").read_text())["paths"]
STILL = json.loads((ROOT / "data/solar-map/2026-12-31.json").read_text())
MISSIONS = {m["id"]: m for m in tomllib.loads((ROOT / "data/missions.toml").read_text())["mission"]}


def at(name, day):
    p = PATHS[name]
    u = (day - date.fromisoformat(p["start"])).days / p["step"]
    i = int(u)
    x, y = (p["pts"][2 * i + k] + (p["pts"][2 * i + 2 + k] - p["pts"][2 * i + k]) * (u - i) for k in (0, 1))
    return math.hypot(x, y) / 1e4, math.degrees(math.atan2(y, x)) % 360


class SolarMap(unittest.TestCase):
    def test_milestones_named_exist(self):
        for c in FLEET["craft"]:
            for key in ("from", "until"):
                ref = (c.get("stay") or {}).get(key)
                if ref and not re.fullmatch(r"\d{4}-\d\d-\d\d", ref):
                    hits = [s for s in MISSIONS[c["mission"]]["milestone"] if s["what"].startswith(ref)]
                    self.assertEqual(len(hits), 1, f"{c['name']}: \"{ref}\" should match one milestone in missions.toml")

    def test_every_craft_can_be_drawn(self):
        for c in FLEET["craft"]:
            self.assertTrue(c.get("mission") in MISSIONS or c.get("url"), c["name"])
            for name in (c["path"], (c.get("stay") or {}).get("body")):
                self.assertTrue(name is None or name in PATHS, f"{c['name']}: no path called {name}")
            self.assertTrue(c["path"] or c.get("stay"), c["name"])

    def test_planet_paths_cover_the_slider(self):
        for n in ("Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"):
            p = PATHS[n]
            last = date.fromisoformat(p["start"]) + timedelta(days=p["step"] * (len(p["pts"]) // 2 - 1))
            self.assertLessEqual(date.fromisoformat(p["start"]), date.fromisoformat(FLEET["start"]) - timedelta(days=120))
            self.assertGreaterEqual(last, date.fromisoformat(FLEET["end"]), n)

    def test_agrees_with_the_published_picture(self):
        """The picture's positions for December 31st, 2026 were fetched separately."""
        seen = 0
        for c in STILL["craft"] + STILL["planets"]:
            name = {"ESCAPADE (two)": "ESCAPADE Blue", "BepiColombo (two)": "BepiColombo", "Tianwen-2": "Kamoʻoalewa"}.get(c["name"], c["name"])
            r, lon = at(name, date(2026, 12, 31))
            self.assertLess(abs(r - c["r"]) / c["r"], 0.02, name)
            self.assertLess(abs((lon - c["lon"] + 180) % 360 - 180), 1.0, name)
            seen += 1
        self.assertEqual(seen, 26)


if __name__ == "__main__":
    unittest.main()
