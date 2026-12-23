# The solar system map post: sources and checks

The post: `site/src/content/news/2026-12-23-solar-system-map-47-working-spacecraft.md`. The picture is drawn by
`node scripts/solar-map.mjs 2026-12-31 2026-12-23-solar-system-map-47-working-spacecraft` from
`data/solar-map/2026-12-31.json`. Merging to `main` publishes both.

**Positions.** Distance and direction from the Sun on 2026-12-31 (00:00), read from NASA's Horizons system on
2026-12-22. The tails are each craft's own path since
2026-09-02 from the same system (`python3 scripts/solar_map_paths.py 2026-12-31`). The belt and the Trojan swarms are
drawn as specks in the right places, not from a catalog. Tianwen-2 has no entry in Horizons, so it is drawn at its asteroid, Kamoʻoalewa.

**The count, 47:** the Moon 8, Mars 7, the balance points on the Sun's side of Earth 8 and on the far side 4, solar
orbit 3, Mercury 2, Jupiter 1, past the planets 3, and the ten followed missions in flight 11 (ESCAPADE is two).

**Weakest evidence among those counted:** CAPSTONE (NASA's part ended in June 2026, the owner keeps flying it; last
tracking July), DRO-A (August), Tianwen-1 (radio amateurs, August), Queqiao-2 (secondary source, December).

**Left out, status unclear:** Queqiao-1, the Chang'e 3 and Chang'e 4 landers, Yutu-2, Tiandu-1 and Tiandu-2, DRO-B, the
Chang'e 5 and Chang'e 6 orbiters, ICUBE-Q, and BioSentinel (tracked to 2026-11-04, approved only to September 2025).

**Ended, so not shown:** Mars Odyssey (2026-12-08), MAVEN (2026-06-03), Akatsuki (2025-09-18), Gaia (2025-03-27).

**Check again before publishing:** Solar Orbiter flies past Venus on 2026-12-24, and ESA is to report on
BepiColombo's stuck sunshield by mid-January 2027.
