# The interactive map on the Missions page

The map at the top of `/missions/` shows every spacecraft confirmed working beyond Earth orbit, on any date from
December 1st, 2026 to December 31st, 2031. It never feeds the number.

- `data/solar-map/spacecraft.json`: which spacecraft, kept by hand. `checked` is the day their working status was
  last read, and the page prints it. `stay` puts a spacecraft at a planet or an asteroid between two moments, each
  a date or the opening words of a milestone in `data/missions.toml`. When the weekly reading moves that
  milestone's date, the map follows. When a milestone is reworded, the site still builds, but the spacecraft loses
  its stay until the words here are changed to match; `scripts/test_solar_map.py` finds that.
- `data/solar-map/long-paths.json`: NASA's paths, fetched by `python3 scripts/solar_map_long_paths.py` (about
  twenty seconds, no key, no cost). Never edited by hand.
- `site/src/lib/solarMap.ts` puts those together at build time; `site/src/scripts/solar-map.ts` draws the map.

**Where a path stops, the spacecraft comes off the map** and its panel says why. Nothing is estimated. As of
2026-12-22: Hera's path stops 2027-01-12, MMX's 2027-01-16, Hayabusa2's 2027-03-05, STEREO-A's 2027-03-29 and
Psyche's 2029-02-26. The agencies publish longer ones from time to time.

**Hera** is shown at Didymos until 2027-06-30: Wikipedia, citing ESA, puts the end of its main work in mid-2027
(read 2026-12-22; ESA's own pages were not reached). **Psyche** is shown at its asteroid until 2031-08-01, about two
years after arrival. **Tianwen-2** has no entry in Horizons, so it is drawn at its asteroid until it leaves.
The evidence for the other spacecraft is in docs/news/2026-12-23-solar-system-map-47-working-spacecraft-checks.md.

**On the first weekly reading of each month:** see step 3c, point 7, of docs/scan-procedure.md.
