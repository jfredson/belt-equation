#!/usr/bin/env python3
"""Fetch each spacecraft's and planet's path over the four months before a date, from NASA's Horizons
system, for scripts/solar-map.mjs. Writes data/solar-map/<date>-paths.json: name -> [[au, longitude], ...],
oldest first, ending on the date.   python3 scripts/solar_map_paths.py 2026-12-31"""
import json, math, re, sys, urllib.parse, urllib.request
from datetime import date, timedelta
from pathlib import Path

IDS = {"Mercury": "199", "Venus": "299", "Earth": "399", "Mars": "499", "Jupiter": "599", "Saturn": "699",
       "Uranus": "799", "Neptune": "899", "JUICE": "-28", "Psyche": "-255", "Juno": "-61",
       "Tianwen-2": "469219;", "Europa Clipper": "-159", "MMX": "-239", "ESCAPADE": "-9", "OSIRIS-APEX": "-64",
       "Hayabusa2": "-37", "Hera": "-91", "Lucy": "-49", "STEREO-A": "-234", "Solar Orbiter": "-144",
       "Parker Solar Probe": "-96", "BepiColombo": "-121", "New Horizons": "-98", "Voyager 2": "-32", "Voyager 1": "-31"}
end = date.fromisoformat(sys.argv[1])
START = {"MMX": date(2026, 10, 21)}
out = {}
for name, cmd in IDS.items():
    q = urllib.parse.urlencode({"format": "json", "COMMAND": f"'{cmd}'", "OBJ_DATA": "NO", "MAKE_EPHEM": "YES",
        "EPHEM_TYPE": "VECTORS", "CENTER": "'500@10'", "START_TIME": f"'{START.get(name, end - timedelta(days=120))}'",
        "STOP_TIME": f"'{end}'", "STEP_SIZE": "'1d'", "OUT_UNITS": "AU-D", "VEC_TABLE": "1", "CSV_FORMAT": "YES"})
    r = json.load(urllib.request.urlopen("https://ssd.jpl.nasa.gov/api/horizons.api?" + q, timeout=20))
    m = re.search(r"\$\$SOE\s*\n(.*?)\$\$EOE", r.get("result", ""), re.S)
    if not m:
        sys.exit(f"{name}: no positions: {(r.get('error') or r.get('result', ''))[-300:]}")
    pts = []
    for line in m[1].strip().splitlines():
        x, y, z = (float(v) for v in line.split(",")[2:5])
        pts.append([round(math.sqrt(x * x + y * y + z * z), 4), round(math.degrees(math.atan2(y, x)) % 360, 2)])
    out[name] = pts
p = Path(__file__).resolve().parent.parent / "data/solar-map" / f"{end}-paths.json"
p.write_text(json.dumps(out, separators=(",", ":")) + "\n")
print("wrote", p.name, {k: (len(v), v[-1]) for k, v in out.items()})
