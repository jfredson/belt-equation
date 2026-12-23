#!/usr/bin/env python3
"""Fetch the paths the interactive map on the Missions page moves along, from NASA's Horizons system, one
request at a time as JPL asks. Writes data/solar-map/long-paths.json. No cost, no key, about twenty seconds.

    python3 scripts/solar_map_long_paths.py

Each path is a start date, a step in days and a flat list x1,y1,x2,y2... in ten-thousandths of the
Earth-Sun distance, seen from above, with each point at its true distance and direction from the Sun.
Where Horizons has no path past a date, the list simply stops there: the map then says so and does not
guess. Run it again on the first scan of each month, because the agencies replace these paths.
"""
import json, math, re, sys, time, urllib.parse, urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path

START, END = date(2026, 8, 1), date(2032, 1, 31)  # four months before the slider starts, for the tails
# name: (Horizons id, step in days). Fast movers get short steps.
BODIES = {
    "Mercury": ("199", 2), "Venus": ("299", 4), "Earth": ("399", 5), "Mars": ("499", 5), "Jupiter": ("599", 30),
    "Saturn": ("699", 60), "Uranus": ("799", 60), "Neptune": ("899", 60),
    "Kamoʻoalewa": ("469219;", 5), "Didymos": ("65803;", 5), "Psyche (asteroid)": ("16;", 10),
    "JUICE": ("-28", 4), "Psyche": ("-255", 5), "Europa Clipper": ("-159", 4),
    "MMX": ("-239", 4), "ESCAPADE Blue": ("-9", 4), "ESCAPADE Gold": ("-10", 4), "OSIRIS-APEX": ("-64", 3),
    "Hayabusa2": ("-37", 4), "Hera": ("-91", 4), "Lucy": ("-49", 5), "STEREO-A": ("-234", 5),
    "Solar Orbiter": ("-144", 2), "Parker Solar Probe": ("-96", 1), "BepiColombo": ("-121", 2),
    "Juno": ("-61", 10), "New Horizons": ("-98", 60), "Voyager 2": ("-32", 60), "Voyager 1": ("-31", 60),
}


def ask(cmd, start, stop, step):
    q = urllib.parse.urlencode({"format": "json", "COMMAND": f"'{cmd}'", "OBJ_DATA": "NO", "MAKE_EPHEM": "YES",
        "EPHEM_TYPE": "VECTORS", "CENTER": "'500@10'", "START_TIME": f"'{start}'", "STOP_TIME": f"'{stop}'",
        "STEP_SIZE": f"'{step}d'", "OUT_UNITS": "AU-D", "VEC_TABLE": "1", "CSV_FORMAT": "YES"})
    r = json.load(urllib.request.urlopen("https://ssd.jpl.nasa.gov/api/horizons.api?" + q, timeout=25))
    return r.get("result", "") + "\n" + (r.get("error") or "")


def path(name, cmd, step):
    start, stop = START, END
    for _ in range(3):
        text = ask(cmd, start, stop, step)
        m = re.search(r"\$\$SOE\s*\n(.*?)\$\$EOE", text, re.S)
        if m:
            pts = []
            for line in m[1].strip().splitlines():
                x, y, z = (float(v) for v in line.split(",")[2:5])
                k = math.sqrt(x * x + y * y + z * z) / math.hypot(x, y) * 1e4
                pts += [round(x * k), round(y * k)]
            return {"start": str(start), "step": step, "pts": pts}
        lim = re.search(r"No ephemeris for target .* (prior to|after) A\.D\. (\d{4}-[A-Z]{3}-\d\d)", text)
        if not lim:
            sys.exit(f"{name}: no positions: {text[-300:]}")
        day = datetime.strptime(lim[2].title(), "%Y-%b-%d").date()
        if lim[1] == "after":
            stop = day
        else:
            start = day + timedelta(days=1)
    sys.exit(f"{name}: no positions after three tries")


if __name__ == "__main__":
    t, out = time.time(), {}
    for name, (cmd, step) in BODIES.items():
        if cmd:
            out[name] = path(name, cmd, step)
            last = date.fromisoformat(out[name]["start"]) + timedelta(days=step * (len(out[name]["pts"]) // 2 - 1))
            print(f"{name}: {out[name]['start']} to {last}")
    p = Path(__file__).resolve().parent.parent / "data/solar-map/long-paths.json"
    p.write_text(json.dumps({"fetched": str(date.today()), "paths": out}, separators=(",", ":"), ensure_ascii=False) + "\n")
    print(f"wrote {p.name}, {p.stat().st_size // 1024} KB, {time.time() - t:.0f} s")
