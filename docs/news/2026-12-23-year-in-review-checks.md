# The year-end post for 2026: sources and checks

The post: `site/src/content/news/2026-12-23-spaceflight-in-2026-and-what-to-watch-in-2027.md`, kind
`year-in-review` (new; see below). Drafted 2026-11-15 by Claude, asked for by John the same day: an
end-of-year post on each of the five trackers with the year's most important findings and the events to
watch in 2027, published in the week of 2026-12-28. It is held: merging it deploys it, and its date is
2026-12-29, so merge only in that week.

## The new kind

Ruled by John on 2026-11-15, the same on all five trackers: a news kind `year-in-review`, shown as "the
year in review". It may name no record and no mission. Two rules of its own replace the fourteen-day
window: at most one such post in a calendar year, and every record the post names must show a dated
change in the post's own calendar year, so it still cannot announce what the record does not show.
Touched: `site/src/content.config.ts`, `site/src/lib/news.ts`, `scripts/check_news.py`,
`scripts/social-image.mjs` (card label), `scripts/test_news.py` (seven tests, including the kind being
accepted, a second post in one year refused, and a named record with no change that year refused). The
shared tracker rules (rule 4.11 in sentient-horizons) gain the kind in a separate change.

This post names no record, so the calendar-year rule has nothing to check in it today.

## The site's own numbers (read 2026-11-15)

- Headline A2, baseline: 0.465 percent by 2071 (`data/headline.json`, computed 2026-10-11; the home page
  shows "0.5%"). Weakest link on the home page: "a reason to go, at 5.9%".
- Headline history (`data/snapshots/`): 0.38 percent on 2026-09-20 (step-27, the first reviewed run;
  `compute.py score 2026` names it the year's first reviewed run), 0.47 on 2026-09-25, 0.59 after the
  function-over-route pass the same day, 0.465 on 2026-10-02, unchanged in the runs of 2026-10-04 and
  2026-10-11.
- Story page: "44 entries so far, across 9 runs of the tree". Ledger kinds: 22 structure, 17 revision,
  3 resolution (events of 2022, 2025 and June 2026, before the tree), 2 held-steady.
- Radar: 11 scan records, 289 step checks (export count), none moved or resolved. The post says "nearly
  three hundred".
- Step numbers quoted: both stages recovered, 95 percent by 2071 (step page).
- The yearly review of 2027-01-03 and what it settles: `docs/roadmap.md` step 18; `CHANGELOG.md`
  2026-10-03 (the Belt tier and off-Earth material by either route, held for the review);
  `docs/proposal-computing-as-off-earth-product-2026-10-31.md` (agreed in principle 2026-11-09, lands at
  the review, with the solar-cell gate); `data/B-biology.toml` (the year of food made on site, re-estimate
  due by the review); `docs/methodology.md` (the score is computed each January).

## Sources opened on 2026-11-15, each with what it confirmed

- https://www.nasa.gov/mission/artemis-ii/ : launched April 1, 2026; splashdown April 10, 2026.
- https://en.wikipedia.org/wiki/Artemis_II : the only crewed flight beyond low Earth orbit since Apollo 17 in 1972.
- https://en.wikipedia.org/wiki/List_of_Starship_launches : flights 12 (May 22), 13 (July 24), 14 (September 28, first orbit) in 2026; Flight 15 from the earlier post.
- https://www.cbsnews.com/news/spacex-catch-starship-rocket/ : "the first such recovery of a Starship from orbit"; 22 hours in space; booster's catch attempt.
- https://www.fool.com/earnings/call-transcripts/2026/10/20/spacex-spcx-q3-2026-earnings-call-transcript/ : "refly the second stage by early next year"; "We'll attempt an on-orbit refueling early next year"; Musk: "We expect Starship to fly weekly at some point in the first half next year".
- https://en.wikipedia.org/wiki/Starship_HLS : "An uncrewed lunar landing demonstration originally planned for 2025 has been delayed."
- https://www.nasa.gov/mission/artemis-iii/ : objectives in low Earth orbit, launch 2027, test one or both landers.
- https://en.wikipedia.org/wiki/Artemis_III : revised on February 27, 2026 to a crewed demonstration in low Earth orbit; launch NET June 2027.
- https://en.wikipedia.org/wiki/Haven-1 : until January 20, 2026 scheduled for late 2026, delayed to the first quarter of 2027.
- https://www.vastspace.com/haven-1 : "targeted to launch in 2027".
- https://www.news4jax.com/tech/2026/08/23/china-abruptly-postpones-ambitious-change-7-lunar-mission-launch/ : AP, August 23, 2026, Chang'e 7 postponed.
- https://en.wikipedia.org/wiki/Tianwen-2 : arrival at Kamoʻoalewa 4 July 2026; departure 24 April 2027; capsule landing 29 November 2027.
- https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-spacecraft-in-rectangular-orbit-around-target-asteroids : Hera's arrival (and the earlier post's checks).
- https://global.jaxa.jp/press/2026/10/20261020-1_e.html : MMX launched 04:41:03 JST on October 20, 2026.
- https://www.dlr.de/en/latest/news/2026/off-to-the-moons-of-mars-mmx-mission-and-idefix-rover-ready-for-launch : MMX reaches Mars in the second half of 2027.
- https://science.nasa.gov/blogs/lucy/2026/10/28/nasas-lucy-reaches-trojan-asteroid-region-5-years-after-launch/ : Lucy the first spacecraft to enter the Jupiter Trojans.
- https://science.nasa.gov/mission/lucy/ : next flyby Aug. 11, 2027 (Eurybates per the missions record).
- https://en.wikipedia.org/wiki/ESCAPADE : Mars orbital insertion September 2027 (planned).
- https://www.astroforge.com/deepspace-2 : the page says both "LAUNCHING 2027" and "Launching in the fourth quarter of 2026"; rendezvous with a near-Earth asteroid and imaging.
- https://en.wikipedia.org/wiki/AstroForge : Odin launched 27 February 2025 and failed.
- Pages for names, opened and loading: spacex.com, spacex.com/vehicles/starship, nasa.gov, esa.int, ESA's Hera and Euclid mission pages, rubinobservatory.org, mmx.jaxa.jp/en, vastspace.com, astroforge.com, science.nasa.gov/mission/escapade, Wikipedia on Gwynne Shotwell, Elon Musk, Kamoʻoalewa, Phobos, Apollo 17 (not linked in the end), 3548 Eurybates, Jupiter trojans, Chang'e 7.
- This site's pages linked: home, About#story, Radar, the four step pages, the four earlier posts. All load.

## Left out, and why

- The 2026 calibration score's result. The brief says not to pre-empt the review. The post says only that
  the review gives the first score.
- The profit step's "about 6 percent once everything under it is counted" (the Flight 15 post): the
  post quotes the home page's 5.9 percent for the weakest link instead, which a reader can see.
- Hera's two small satellites in early 2027: ESA's Hera page as opened gives no 2027 date.
- ESA's MMX page cited on the Missions page now answers 404; DLR is used instead (follow-up below).

## Update of 2026-12-10

Asked for in the master session of 2026-12-10, from the year-in-news report of that day
(`timeassembler/docs/drafts/year-in-news-2026/belt-equation.md`). `origin/main` was merged into this
branch first (the weekly readings of 2026-11-15, 2026-11-22 and 2026-11-29, the Flight 15 ledger entry,
the wider site check and the search titles); only `CHANGELOG.md` conflicted, and main's lines were kept
with this post's line beneath them. The post keeps its title, address and date (2026-12-29) and its main
claim, because the record still supports it: no reading has moved or resolved a step, and the headline is
still 0.465 percent. Its visible text grew from 1,422 to 1,894 words, inside a third more than before
(1,896).

### Re-check after Starship Flight 16 (no earlier than 2026-12-16)

**The post must be checked again after Starship's Flight 16, which is set for no earlier than
2026-12-16** (TeslaNorth, 2026-12-03, from an air-traffic planning slide; SpaceX has given no date or
flight plan: https://teslanorth.com/2026/12/03/starship-flight-16-december-16-target). If it flies before
2026-12-29, "Starship flew four times" (the heading of the Starship bullet) becomes five and the flight
gets a sentence. **If it brings both stages back and SpaceX says both can fly again**, it meets
`L-fully-reusable-heavy-launcher-recovers-both-stages`, a reading will record it, the headline is
recomputed, and these sentences change:

1. The summary: "Starship reached orbit and then caught its own upper stage coming home" and "None of it
   moved my estimate ... and every change to that estimate since September came from rethinking my own
   reasoning."
2. The opening paragraph: "None of it moved my estimate of the chance that I will one day live and work
   out past Mars." and "Every change to that number since I started The Belt Equation in September came
   from checking and rethinking my own reasoning, not from the news." The main claim of the post, and so
   its framing, would change, since a world event would then have moved the number.
3. "on October 2nd it settled at 0.465 percent, where it has stayed", and the counts after it (45 entries,
   10 runs, 39 changes on reflection, "Another three record news that ... moved nothing").
4. "across 340 of those checks, up to the reading of November 29th, none has met a test or moved a number."
5. In the Starship bullet: "and it has not happened yet, as I set out in the post on the catch."
6. The closing line of the world section: "each bear on an event in the tree, but none of them met an
   event's test."
7. In "Coming up": "A flight that brings both halves home, with SpaceX confirming both can fly again,
   would meet the event in the tree about the rocket coming home whole."

The title ("What 2026 did to my odds ...") survives either way. Whatever Flight 16 does, recount the
entries, runs and checks in the week of 2026-12-28 from `data/ledger.toml`, `data/snapshots/` and
`data/scans/`, because a reading on 2026-12-06, 12-13, 12-20 or 12-27 adds 17 checks each.

### The site's own numbers, recounted from `data/` on 2026-12-10

- Headline A2, baseline: 0.00465 (`data/headline.json`, computed 2026-11-15, snapshot
  `2026-11-15-scan`, last reading 2026-11-29). The weakest link at baseline is still a reason to go,
  0.0591 (`site/src/data/tree.json`, chain M), shown as 5.9 percent. Both stages back: 0.95.
- Ledger: 45 entries (22 structure, 17 revision, 3 resolution, 3 held-steady). Runs: 10 snapshots, as the
  About page counts them ("45 entries so far, across 10 runs of the tree"). The three resolutions
  occurred on 2022-04-25 (passenger over 65 to orbit), 2025-07-30 (fusion plant with a customer) and
  2026-06-09 (first person dosed with a cell-rejuvenation treatment). The three held-steady entries:
  Starship reaching orbit (2026-10-04), a batch of machine-made mathematics results not peer reviewed
  (2026-10-11), and the Flight 15 catch (2026-11-15).
- Readings: 14 scan records, 340 step checks (13 with steps; the record of 2026-10-27 has none), none
  moved or resolved. The post had "nearly three hundred" and "44 entries" and "two" held-steady entries.

### What changed in the post

- Summary and opening: the turn toward a Moon base and China's sample added.
- Numbers: 45 entries across 10 runs; three entries for news that moved nothing; 340 checks to the
  reading of 2026-11-29. The resolved step of June 2026 is now named as an event of this year (it had
  been grouped with "events that happened before the tree existed", which is true of when the tree was
  built but hid that one was a 2026 event). "The site keeps" and "The site groups" became "I keep" and
  "I group".
- World: a new bullet on NASA's Moon base plan and SpaceX's turn to the Moon; the Starship bullet now
  says the boosters of the first two flights were lost and Flight 14 brought neither half back, that the
  caught upper stage is kept for display, and that China recovered its first orbital boosters; "Plans
  slipped" gains New Glenn's grounding and explosion and the empty year for Moon landers; the small-bodies
  bullet gains Tianwen-2's sample (and its arrival date, now 1 July from the agency, not Wikipedia's
  4 July) and Hera's pictures of 2026-11-25. The closing line of the section is rewritten: it said none of
  these bore on the tree apart from Starship, which was no longer true.
- "Coming up in 2027", rebuilt: the review (now with the xAI takeover beside the computing question);
  Hera's two small satellites in January; New Glenn's return in January; the Starship item now says the
  caught stage is going on display, and gives NASA's October schedule for the refuelling test (early 2027)
  and the uncrewed Moon landing (late 2027); Artemis III's window (mid-2027, May to September) in place of
  "no earlier than June 2027"; the five Moon landers now due in 2027. Cut to make room: Musk's
  weekly-flights aim, and the August-to-November slip of the first upper-stage catch.

### New sources, opened on 2026-12-10, each with what it confirmed

- Astronomy, Jack Daleo, published 2026-02-09 (https://www.astronomy.com/space-exploration/musk-in-about-face-says-spacex-shifted-focus-from-mars-to-moon/):
  Musk on X: SpaceX has "already shifted focus" to a "self-growing city" on the Moon; Mars in parallel,
  as early as 2031.
- Spaceflight Now, 2026-03-25 (https://spaceflightnow.com/2026/03/25/nasa-outlines-ambitious-20-billion-plan-for-moon-base/):
  announced Tuesday 2026-03-24; "approximately $20 billion over the next seven years"; near the south
  pole; Gateway paused and repurposed for the surface; "crewed landings every six months"; at least one,
  possibly two, crewed landings in 2028 (Artemis IV and V). The post says "as early as 2028".
- Universe Today (https://www.universetoday.com/articles/elon-musk-lays-out-a-new-vision-of-ai-satellites-as-spacex-acquires-xai):
  SpaceX acquired xAI; orbital data centres; an FCC request for up to a million satellites. The page gives
  its date only through its links (2026-02-02), so the post says "in February".
- TechCrunch, 2026-05-22 (https://techcrunch.com/2026/05/22/spacex-launches-starship-v3-for-the-first-time-but-loses-booster-on-return/):
  first Starship flight since October 2025; the booster failed to relight and was lost in the Gulf.
- TechCrunch, 2026-07-24 (https://techcrunch.com/2026/07/24/spacex-launches-new-v3-starlink-satellites-but-suffers-another-booster-failure):
  Flight 13; the booster could not fire all its landing engines and exploded on hitting the water.
- Flight 14 brought neither stage back: this site's own ledger entry of 2026-10-04 ("neither stage was
  caught"); the post links Wikipedia's list of launches there, as before.
- The Daily Galaxy, Kouceila Rekik, 2026-11-23 (https://dailygalaxy.com/2026/11/starship-spacexs-caught-chopsticks-retired/):
  Musk on X, 2026-11-15, "Ship 42 could probably be reflown with a few weeks of refurbishment"; at the
  TomorrowX Summit, 2026-11-18, "not take any chances with the ship and just kind of leave it for public
  display". No place for the display is announced. This is a secondary source: Space.com's report refused
  the fetch (403), and Musk's post was not opened.
- Astronomy, published 2026-07-27 (https://www.astronomy.com/space-exploration/china-catches-its-first-reusable-booster/):
  2026-07-10, a Long March 10B first stage caught by a net on the ship Linghangzhe in the South China Sea,
  "China's first successful recovery of an orbital-class booster".
- Spaceflight Now, 2026-08-19 (https://spaceflightnow.com/2026/08/19/landspace-becomes-first-commercial-chinese-company-to-land-an-orbital-class-booster/):
  LandSpace's ZhuQue-3, second flight, landed in Minqin County, Gansu; first Chinese commercial company to
  land an orbital-class booster.
- OPB carrying NPR, 2026-05-29 (https://www.opb.org/article/2026/05/29/blue-origin-rocket-explodes-on-the-launch-pad-during-an-engine-firing-test/):
  New Glenn exploded during an engine-firing test on 2026-05-28 at Cape Canaveral; no one hurt; grounded
  in April after an engine failure left a satellite in the wrong orbit, on its third flight.
- Universe Magazine, 2026-11-06 (https://universemagazine.com/en/blue-origin-postpones-the-new-glenn-launch-until-january-2027/):
  New Glenn's next launch postponed until January 2027; Blue Moon Mark 1 to the first quarter of 2027.
- Wikipedia, 2026 in spaceflight (https://en.wikipedia.org/wiki/2026_in_spaceflight): no spacecraft landed
  on the Moon in 2026; five uncrewed landers expected in 2026 (Blue Moon Pathfinder Mission 1, IM-3, Blue
  Ghost Mission 2, Griffin Mission One, Chang'e 7) "were eventually delayed into 2027".
- Wikipedia, Artemis III (https://en.wikipedia.org/wiki/Artemis_III): "Planned for mid-2027"; at the
  October 2026 briefing, "a window between May and September 2027"; the infobox still says NET June 2027.
- Wikipedia, Starship HLS (https://en.wikipedia.org/wiki/Starship_HLS): NASA's October 2026 schedule puts
  the propellant transfer demonstration in early 2027 and the uncrewed landing in late 2027.
- ESA, 2026-11-25 (https://www.esa.int/articles/about-us/directorates/operations/space-safety/hera/hera-reveals-stadium-sized-asteroid-crater-left-after-spacecraft-impact):
  the struck face "the size of a sports stadium" across the asteroid's full width; Dimorphos "tumbling
  wildly"; hundreds of orbiting boulders; Hera to about 13 km in December; in January 2027 two
  shoebox-sized satellites, Juventas (radar inside an asteroid for the first time, eventually a landing)
  and Milani. It also gives Didymos as about 730 m; the published Hera post of 2026-11-14 says about
  780 m, from ESA's release of 2026-11-11. That is a question for the published post, not this one.
- Tianwen-2's sample: Xinhua, CGTN and EarthSky, read for the Tianwen-2 post of 2026-12-10 (branch
  `claude/tianwen-2-sample-2026-12-10`, checks in `docs/news/2026-12-10-tianwen-2-sample-checks.md`).
  CGTN gives the agency's 1 July for the arrival.
- Names linked, opened and loading: Wikipedia on Blue Origin, New Glenn, xAI, LandSpace, Long March 10 and
  Lunar Gateway. Blue Origin's and xAI's own sites refused the fetch (429 and 403), so Wikipedia is used.

### Left out, and why

- SpaceX's share listing on 2026-06-12 (Euronews, opened: about $75 billion raised, about $1.78 trillion
  valuation, the largest listing ever). It bears on no step, and a sentence on it risks reading as
  financial comment. A choice for John; one sentence would fit in the Starship bullet.
- SpaceX's March 2027 target for the uncrewed Moon landing (AIAA, summarising the Wall Street Journal):
  the AIAA page was not opened in this run; NASA's late 2027, from Wikipedia, is used.
- The Tiangong rice harvest, Varda's capsule returns, Psyche's Mars flyby, Hayabusa2's flyby of Torifune,
  the 2024 YR4 result and Europa Clipper's Earth flyby: each bears on no step's test, or only as
  background, and the post is at its length limit.
- Hera's close pass in December: it may have happened by 2026-12-29; check in that week.
- Links to the Tianwen-2 post: it is not yet published, so the post links outside sources for the
  sample. If the Tianwen-2 post is published first, the small-bodies bullet could link it.

### Checks run, 2026-12-10

`python3 scripts/export.py` OK; `python3 scripts/check_news.py` OK (6 posts); every `scripts/test_*.py`
passes; `npm run build` in `site/` OK (106 pages); `python3 scripts/check_site.py` OK. The share card was
regenerated and is unchanged, since the title is unchanged.


## 2026-12-11: the display line re-sourced

The caught stage's display rested only on The Daily Galaxy, because Space.com refused the automated fetch on 2026-12-10. On 2026-12-11 Space.com's article (Mike Wall, 2026-11-21) was read in the browser pane: Musk said at the TomorrowX Summit on 2026-11-18, of Ship 42, "we're going to, I think, not take any chances with the ship and just kind of leave it for public display". The post now cites Space.com, and both sentences carry Musk's "I think": "would, he thought, leave" and "is likely to be the first to fly twice".


## 2026-12-11: trimmed at John's ruling

Cut from about 1,900 to about 1,360 words. Removed: the three past events in the story so far, Gateway, the boosters of May and July (now "lost on all four flights"), China's two booster recoveries (now one linked sentence), the detail of Hera's pictures, the Rubin and Euclid finds, Hera's two small satellites, New Glenn's return, NASA's refuelling schedule, and AstroForge's two launch dates. No fact was changed; the Flight 16 list above still applies.


## Update of 2026-12-16

`origin/main` was merged into this branch first (14 commits, no conflicts), so the post was checked
against the tree as it stands after the change of 2026-12-13. Still held for 2026-12-29.

### The headline changed on 2026-12-13, and how the post handles it

- `data/headline.json` on main (computed 2026-12-13, snapshot `2026-12-13-scan`): A2, baseline, 0.0032,
  so 0.32 percent by 2071. The saved runs give 0.00465 from 2026-10-02 to 2026-11-15 and 0.0032 in both
  runs of 2026-12-13. The fall comes from the Belt tier's new test, a site at least 2.1 astronomical
  units from the Sun crewed without a break for a year, in place of a site that a base at Mars met.
- The post states 0.32 percent as today's figure. It gives the history in one short paragraph: 0.38
  on 2026-09-20, 0.47 from 2026-10-02, then 0.32 after the test was tightened on 2026-12-13, and it says
  that nothing in the world became less likely that day and that the two figures do not measure quite
  the same thing. The change of definition is not presented as news: it is not in the title, the
  summary or the opening, and the post's main claim (no event of the year moved the number) is kept,
  because the record still supports it.
- "Out past Mars" is gone from the post, as it is from the home page since 2026-12-13: the rotation can
  be anywhere off Earth once people work in the belt. The title changed for that reason, from "... my
  odds of working out past Mars ..." to "... my odds of working off Earth ...", and the share card was
  made again. The file name and address are unchanged. The title is John's to confirm.
- The weakest link changed with the definition. `site/src/data/tree.json`, chain, baseline: fast ships
  (D) 0.03395, a reason to go (M) 0.05495. The post had "a reason to go, at 5.9 percent"; it now gives
  fast ships at 3.4 percent and a reason to go at 5.5 percent, as the home page does.
- Counts, from `data/`: 48 ledger entries (24 structure, 17 revision, 3 resolution, 4 held-steady),
  12 saved runs, 15 scan records holding 404 step checks, the last on 2026-12-13. No reading ran in the
  week of 2026-12-06, so "every week" became "most of them a week apart". Both stages back: my estimate
  is still 0.95 (`data/L-launch.toml`).

### Starship Flight 16 has not flown (read 2026-12-16)

- Wikipedia's list of Starship launches: "Flight 16 is scheduled for no earlier than December 20, 2026,
  with the Starlink 31-3 mission. It is expected to be a repeat of Flight 15 mission."
  https://en.wikipedia.org/wiki/List_of_Starship_launches
- SpacePolicyOnline's calendar, last updated 2026-12-15: SpaceX is targeting 2026-12-20, pending
  regulatory approval, with 2026-12-21 and 2026-12-22 as backups.
  https://spacepolicyonline.com/events/spacex-starship-ift-16-dec-20-2026-starbase-tx-window-opens-400-pm-et/
- SpaceX's own launches page returned no readable text to the fetch, so SpaceX's date is secondhand.
- The post says nothing about Flight 16. "Starship flew four times" is true today and becomes five if
  the flight goes before 2026-12-29. The list of sentences that change if both stages come back, in the
  update of 2026-12-10 above, still applies, with the new figures (0.32 percent, 48 entries, 12 runs,
  404 checks). **Check again after the flight and in the week of 2026-12-28**, and recount the entries,
  runs and checks then, because the readings of 2026-12-20 and 2026-12-27 add to them.

### Facts changed or removed because the source no longer supports them

- Artemis III "mid-2027, in a window from May to September": Wikipedia's article no longer says this
  (it now reads "Planned for 2027", "late 2027" in one section and "NET June 2027" in the box). The post
  now says "planned for 2027" and links NASA's own page, which gives 2027.
- Hera "arrived on November 11th": ESA's release is dated 2026-11-11 and says Hera "has arrived", with
  no arrival day. The post now says "arrived in November".
- "Its boosters were lost on all four flights": Wikipedia records controlled splashdowns for the
  boosters of Flights 14 and 15, and CBS says Flight 15's ran out of fuel and exploded just before the
  water. The post now says no booster was recovered on any of the four flights, which every source supports.
- Two sources left the list because the post no longer uses them since the trim of 2026-12-11:
  Wikipedia on Starship HLS and Universe Magazine on New Glenn's return.

### Other changes

- Musk's display remark now carries its link to Space.com in the text (the page opened, with the quote
  as recorded on 2026-12-11). Links added to the Tianwen-2 post of 2026-12-10, the new step for a crewed
  site in the belt, and the Missions page. American spelling (refueling, centers), after the site's
  switch of 2026-12-13. A missing full stop in the Starship bullet.
- Every link in the post was opened on 2026-12-16. All load. Each source in the list was read again for
  the fact it carries, apart from the two TechCrunch reports and the home pages linked for names, which
  were opened only to see that they load.

### Checks run, 2026-12-16

`python3 scripts/export.py` OK; `python3 scripts/check_news.py` OK (7 posts); every `scripts/test_*.py`
passes; `npm run build` in `site/` OK (108 pages); `python3 scripts/check_site.py` OK.

### Retitled to ask about people in general (2026-12-16)

John asked for the title to go through the title rules (`sentient-horizons/editorial/title-rules.md`)
and to be "less about me and more about the average person / humanity's chances". He chose the title
"SpaceX's Starship reached orbit and astronauts flew around the Moon. Did 2026 make it any likelier
that people will work in the asteroid belt by 2071?". Earlier notes in this file that quote the old
title describe the post as it was then.

- The file name, the address and the share card's file name changed with the title, which the title
  rules allow until a piece is published. Nothing links to the old address.
- The summary, the opening and the first paragraph under "Where the chance stands" now lead with the
  chance for the world: `data/headline.json`, tiers, T3, baseline, 0.005, which the home page shows as
  0.5% beside the words "Human industry reaches beyond Earth and Mars, with or without me". John's own
  number (A2, 0.0032) is given once as the second, smaller number, with the reason the site counts to
  2071.
- T3's test is its list in `data/tiers.toml`: a crewed site in the asteroid belt or farther out, fast
  transit in routine use, an off-Earth product sold at a profit, and five more. "People living and
  working in the asteroid belt" is the plain wording for it.
- The history paragraph still follows the second number, because the story so far records the
  headline (A2). The post says so. The world's figure on the saved runs was 0.00785 from 2026-10-02 and
  0.005 from 2026-12-13; the post says only that it fell that day for the same reason, and gives no
  earlier figure for it, because no public page shows one.
- "Odds" is gone from the title and the post. The home page still says "These are my odds, in my
  lifetime", which is John's to change.
- Not yet done: a cold read of the whole post, and the share copy.

## Made ready for John's read (2026-12-19)

Revised against the cold reader's report of 2026-12-16
(`timeassembler/docs/drafts/year-end-2026-share-kits/belt-equation-cold-read.md`), after main was merged in
(the reader-information cleanup and the home card change of 2026-12-19). No source added or dropped.

- **Title:** "The year in review: spaceflight in 2026, and what to watch in 2027" (title rule 8). File, address and
  card renamed to fit; nothing had linked the old address.
- **One description of what the 0.5 percent measures,** given once in the second paragraph from the Belt tier's
  definition in `data/tiers.toml` (tens of thousands off Earth, a crewed site in the belt or farther out, transit
  fast enough to work there, something made off Earth sold at a profit). The summary uses the same words.
- **The history is now told in the world figure,** read from the saved runs in `data/snapshots/`: 0.61 percent on
  2026-09-20 (`2026-09-20-step-27`), 0.785 on 2026-10-02 (`2026-10-02-estimates-ruled`) through 2026-11-15, 0.5 on
  2026-12-13 (`2026-12-13-drift-review`). The personal figure's fall (0.47 to 0.32) is given beside it. The world
  figure's fall on 2026-12-13 was not stated before; the cold reader could not find it.
- **Explained:** how the chance is worked out (20,000 runs, `data/headline.json`), why 2071 (life expectancy, about 85,
  from the home page), the booster and upper stage, why the seven links' figures do not multiply to the headline
  (the world setting that makes events rise and fall together, described on the About page since 2026-12-13), and
  that none of the 2027 missions is itself an event in the tree (no event in `data/*.toml` names any of them).
- **Cut:** the paragraph counting 48 entries, 12 runs and 41 changes on reflection, the cold reader's first cut.
- **Late news, 2026-12-19:** Starship Flight 16 is set for 2026-12-20, with backups on 12-21 and 12-22, and will try
  to catch both halves. A success with SpaceX saying both can fly again would meet the event
  `L-fully-reusable-heavy-launcher-recovers-both-stages`. The post should not go up before that flight; its Starship
  bullet and the 2027 Starship item need rewriting from the result.
- **Checks:** `npm run build` exited 0 (export, news check, build), `scripts/check_site.py` passed, all ten test
  scripts passed. About 1,800 words of prose, up from about 1,640.


## Refresh of 2026-12-20

`origin/main` was merged into this branch first (16 commits: the Vast post and its fixes, the
spin-gravity step's Gemini 11 correction, the held-news folder; no conflicts). The post is still dated
2026-12-29 and held. Starship Flight 16 had not flown when this refresh was done (the afternoon of
2026-12-20, Pacific); Wikipedia's list of Starship launches still read "scheduled for no earlier than
December 20, 2026".

### The site's own numbers, read again from `data/` on main

- The world figure: `data/headline.json`, tiers, T3, baseline, 0.005, shown as 0.5 percent. The post
  says 0.5 percent. Unchanged.
- The personal figure: `data/headline.json`, headline (A2), baseline, 0.0032. The post says 0.32
  percent. Unchanged.
- The history the post tells, from `data/snapshots/` (T3, baseline): 0.0061 on 2026-09-20
  (`2026-09-20-step-27`), 0.00785 on 2026-10-02 (`2026-10-02-estimates-ruled`) and in every run to
  2026-11-15, 0.005 in both runs of 2026-12-13. The post's 0.61, 0.79 and 0.5 match.
- The weakest link, from the chain in `data/snapshots/2026-12-13-scan.json` (baseline): fast ships (D)
  0.03395, a reason to go (M) 0.05495. The post's 3.4 and 5.5 percent match.
- Both halves of the rocket back: still 0.95 (`data/L-launch.toml`), status open.
- Readings: the last is still 2026-12-13 (`data/headline.json`, `last_reading`); no scan record for
  2026-12-20 yet. 15 scan records; the post's 404 checks to 2026-12-13 still stands. If a reading is
  filed on 2026-12-20 or 2026-12-27, the count and the end date in "Across 404 of those checks from
  September 19th to December 13th" change; recount from `data/scans/` in the week of 2026-12-28.
- The story so far: 48 entries (`data/ledger.toml`). The post no longer gives the count.
- The yearly review: still due 2027-01-03 (`docs/roadmap.md`, step 18). Nothing it was holding has
  been settled sooner: no commit on main since 2026-12-13 changes the Belt tier's test, the computing
  proposal or the year of food made on site.

### Dates, each source opened on 2026-12-20

- Haven-1: Vast's page, "targeted to launch in 2027", with progress notes to 2026-12-08; Wikipedia,
  "planned to be launched in the first quarter of 2027". The post says 2027. Unchanged.
- Artemis III: NASA's page, "LAUNCH 2027", crewed demonstration; Wikipedia, "Planned for 2027",
  infobox "NET June 2027", body "late 2027". The post says "planned for 2027". Unchanged.
- AstroForge DeepSpace-2: **changed.** The mission page now says only "Launching in the fourth quarter
  of 2026" (no longer also 2027), rendezvous with a near-Earth asteroid and "high-resolution imagery";
  its target box says a near-Earth metallic, M-type asteroid. The company's home page says "LAUNCHING
  MARCH 2027" and calls DeepSpace-2 "The first ever commercial mission to land on a body outside of the
  planetary gravity well". Wikipedia says it rides on Intuitive Machines' IM-3, no earlier than the
  first quarter of 2027, and will "land/dock" with the asteroid. See "Changes in meaning" below.
- Chang'e 7: Wikipedia, launch "2027 (planned)"; the AP report via News4JAX still loads. Unchanged.
- Tianwen-2: Wikipedia, departure 24 April 2027, capsule separation and landing 29 November 2027;
  arrival 4 July 2026 there, 1 July in CGTN's report, which the post follows. Xinhua's report of the
  first sample, 2026-12-05, loads. Unchanged.
- The five Moon landers: Wikipedia, 2026 in spaceflight, "all these missions were eventually delayed
  into 2027"; "The only lunar mission of 2026 was the crewed flyby performed by Artemis II". Unchanged.
- Hera's pictures: ESA's release of 2026-11-25 ("stadium-sized asteroid crater") and of 2026-11-11
  ("has arrived at its target asteroids") both load; Wikipedia, arrival November 2026. Unchanged.
- Europa Clipper: Wikipedia gives the Earth flyby of 2026-12-03 ("allowed the spacecraft to fly by
  Earth on December 3, 2026, gaining additional speed"). It is on the Missions page and not in the
  post; nothing to change.
- Lucy: NASA's page, "Next flyby Aug. 11, 2027", Eurybates. ESCAPADE: Wikipedia, Mars orbit September
  2027. MMX: DLR, "will reach Mars in the second half of 2027". All unchanged.

### Every link opened on 2026-12-20

All 65 addresses in the post (body and sources) were fetched. 63 answered 200. The two Spaceflight Now
reports refuse automated fetches (403) and were opened in the browser pane: the Moon-base report
gives "$20 billion over the next seven years ... near the lunar south pole" and landings in 2028; the
LandSpace report loads under its own title. Facts re-read on the page for each quoted or dated claim:
Astronomy ("already shifted focus", "self-growing city"), Space.com (Musk's "I think, not take any
chances with the ship and just kind of leave it for public display", 2026-11-18), the Motley Fool
transcript ("refly the second stage by early next year", "We'll attempt an on-orbit refueling early
next year"), CBS ("the first such recovery of a Starship from orbit"), Astronomy on China ("China's
first successful recovery of an orbital-class booster", 2026-07-10), OPB/NPR (New Glenn explodes on
the pad), NASA on Artemis II (launched 2026-04-01, splashdown 2026-04-10), the Lucy blog ("the first
spacecraft to enter" the Trojans), JAXA (MMX launch result), CGTN ("Since reaching the asteroid on July
1"), EarthSky (the third country, after the US and Japan, in an embedded post on its page), Universe
Today (SpaceX acquires xAI, 2026-02-03). One new link, Wikipedia on Apollo 17, opened and loads.

### Changes in meaning made today

1. **DeepSpace-2.** Before: "Some time in 2027 ... says its next one, DeepSpace-2, will fly out to a
   metal-rich asteroid and photograph it." After: "March 2027 ... will launch in March 2027 and fly out
   to a metal-rich asteroid. The mission's page says the spacecraft will photograph the asteroid, and
   the company's home page, which gives the March date, says it will land on it." The bullet moved up
   to follow the early-2027 Starship item, so the list stays in date order. Reason: AstroForge's own
   pages now give March 2027 and two different aims; the post had only one of them.
2. **Apollo 17** gets its own link (it was named inside the Artemis II link). No change in meaning.

### Starship Flight 16: which sentences change, and the wording for each result

Flight 16 was set for 2026-12-20, backups 12-21 and 12-22, and was to repeat Flight 15 and try to
catch both halves. The tree's event is `L-fully-reusable-heavy-launcher-recovers-both-stages`, at 95
percent by 2071, status open. Its test, in `data/L-launch.toml`: on one flight that reached orbit, both
stages physically retrieved (caught or landed), **confirmed by the operator as able to fly again
without structural rebuild**, and confirmed by independent observation. A catch alone does not meet
it; SpaceX's statement that both can fly again is needed.

If a reading marks the event met, the headline is recomputed. A trial on a copy of the data with the
event certain gave the world figure 0.5 to 0.6 percent and the personal figure 0.3 to 0.4 percent
across seeds, the same spread as the tree as it stands, so the change is smaller than the noise of the
runs and the shown figures probably stay 0.5 and 0.32. Use whatever `data/headline.json` says after
the reading, and do not publish a new figure that the reading has not recorded.

The sentences that depend on the result, as they stand in the post today:

- S1, summary: "SpaceX's Starship reached orbit and its launch tower caught the rocket's upper stage,
  ..." and "None of it moved my estimate of the chance that ... That chance stands at 0.5 percent, and
  every change to it since September came from rethinking my own reasoning."
- S2, opening paragraph 1: "and in November its launch tower caught the rocket's upper stage as it came
  home, the first time any part of a Starship has been brought back from orbit."
- S3, opening paragraph 2: "I put the chance of all that at 0.5 percent, and none of the year's news
  moved it. Every change to the estimate since I started the site in September came from checking and
  rethinking my own reasoning, not from the news. That is the main thing the year showed: what would
  move the estimate is not a launch or a landing but things further down the road, ..."
- S4: "Across 404 of those single-event checks from September 19th to December 13th, none found an
  event's test met or a reason to change an estimate."
- S5, Starship bullet heading: "Starship flew four times, and its upper stage came home."
- S6: "No booster was recovered on any of the four flights."
- S7: "Before the catch I already put the chance of that event by 2071 at 95 percent. The catch brought
  back only one half, so the event has not happened yet (the post on the catch)."
- S8, closing lines of the world section: "Of the year's news, Starship's flights came nearest to
  meeting an event's test: the event asks for both halves of the rocket back from one flight, and
  Starship brought back one. Even so, none of the year's news met any event's test."
- S9, "Coming up" introduction: "Only two items below could change my estimates: my yearly review, and
  a Starship flight that brings both halves home and so meets an event's test."
- S10, the early-2027 Starship item: "so a different one is likely to be the first to fly twice" and "A
  flight that brings both halves home, with SpaceX confirming both can fly again, would meet the event
  about the rocket coming home whole."

**Case A1: both halves caught, and SpaceX says both can fly again (the test is met).** The post's main
claim changes, because a world event has met a test. This is a change to John's stated view, so the
draft below goes to him with the post and is not put in without his yes.
- S1: "SpaceX's Starship reached orbit, its launch tower caught the rocket's upper stage, and in December
  it brought both halves home from one flight; ..." and "That chance stands at [figure] percent. The
  December flight met one of the events I count, but I had already put that event at 95 percent, so it
  [left the chance where it was / moved it from 0.5 to X]. Every other change since September came
  from rethinking my own reasoning."
- S2: add "On December [N]th, Flight 16 brought both halves home from one flight, the first time a
  rocket this size has done so."
- S3: "I put the chance of all that at [figure] percent. One event of the year met a test in the tree:
  Starship bringing both halves home. I had already counted on it, at 95 percent, so it [barely moved
  / did not move] the estimate. Every other change since I started the site in September came from
  checking and rethinking my own reasoning. That is the main thing the year showed: what would move the
  estimate is not a launch or a landing but later events, ..." (rest unchanged).
- S4: "Across [N] of those checks from September 19th to [date], one found an event's test met:
  Starship's, in December. None found a reason to change an estimate."
- S5: "Starship flew five times, and in December both halves came home."
- S6: "The booster was lost on each of the first four flights; on Flight 16, on December [N]th, both
  halves were caught, and SpaceX said both can fly again."
- S7: "Before the catches I already put the chance of that event by 2071 at 95 percent, and Flight 16
  met it (the post on the flight)." Link the Flight 16 post if one is published.
- S8: "Starship's December flight met one event's test: both halves of the rocket back from one flight,
  ready to fly again. None of the rest of the year's news met any event's test."
- S9: "Only one item below could change my estimates: my yearly review. The rest are steps toward events
  further in the future."
- S10: drop "A flight that brings both halves home ... coming home whole." Keep the reflight and
  refueling sentences, and add "A first reflight of a caught stage is the next thing to watch."

**Case A2: both halves caught, but SpaceX has not yet said both can fly again by publication.** The test
is not met yet, so the main claim survives.
- S2: add "On December [N]th, Flight 16 caught both halves, the first time it has brought both home from
  one flight."
- S5: "Starship flew five times, and in December both halves came home."
- S6: "The booster was lost on each of the first four flights, and caught on the fifth."
- S7: "Before the catches I already put the chance of that event by 2071 at 95 percent. Flight 16 has
  not met it yet,
  because the test also needs SpaceX to say that both halves can fly again, and it had not said so by
  the time of writing (the post on the catch)."
- S8: "Of the year's news, Starship's flights came nearest to meeting an event's test: in December they
  brought both halves of the rocket back from one flight, but the test also asks SpaceX to say both can
  fly again. So none of the year's news met any event's test." S1 to S4 unchanged. S10: "A statement from SpaceX that both halves of Flight 16 can fly again,
  or a flight that brings both home and says so, would meet the event about the rocket coming home
  whole."

**Case B: one half caught.**
- B-upper (the upper stage caught again, booster lost): S5 "Starship flew five times, and its upper stage
  came home twice." S6 "No booster was recovered on any of the five flights." Add to the bullet: "Flight
  16, on December [N]th, caught the upper stage again." In S7 and S8, "brought back only one half" and
  "brought back one" stay true. Everything else unchanged.
- B-booster (booster caught, upper stage lost): S5 "Starship flew five times, and both halves came home,
  though not on the same flight." S6 "No booster was recovered on the first four flights; Flight 16's
  was caught on December [N]th, but its upper stage was lost." S7: "No flight has brought back both
  halves, so the event has not happened yet." S8: "...the event asks for both halves of the rocket back
  from one flight, and each Starship flight brought back one at most." Everything else unchanged.

**Case C: neither half caught, or the rocket lost.** S5 "Starship flew five times, and its upper stage
came home once." S6 "No booster was recovered on any of the five flights, and Flight 16, on December
[N]th, [brought back neither half / was lost before reaching orbit]." Everything else unchanged. A loss
changes no estimate in the post; any change would come from a reading and wait for John.

**Case D: delayed past 2026-12-22.**
- If it flies between 2026-12-23 and the day of publishing, use A1, A2, B or C with the date.
- If it has not flown by publishing: S5 and S6 stay. Add to S10, after the refueling sentence: "The next
  flight, Flight 16, was set for December 20th and [has slipped to (date) / has no new date yet]; it is
  to try to catch both halves." John decides whether the post waits for the flight, since the
  2026-12-19 note said to publish after it.

### Rules checked on the whole post (2026-12-20)

- Betting words: none of "bet", "wager", "win", "lose", "pay out" or "gamble" about John's estimate.
  "Lost" appears twice for real events (AstroForge lost Odin; TechCrunch's headline in the sources).
- "Odds": does not appear in the post, in John's voice or otherwise. (The home page still says "These are
  my odds, in my lifetime"; that is outside this post and John's to change.)
- The tracker by name: "The Belt Equation" once, linked; never "my tracker".
- American spelling: none of -ise, -our, -tre, "tonnes", "metres", "programme" found; "refueling",
  "centers" and "metric tons" already American.
- Links on named things: every named project, mission, company, agency and person is linked at its first
  mention. Fixed today: Apollo 17. Not linked, and left so: Jupiter, Mars, the Moon, China, Japan, the
  United States (places, not projects); Odin is linked through Wikipedia's AstroForge article.
- Plain language: the cold read and the fixes from it are below.

### Length (rule 4.19)

Rule 4.19 as amended on 2026-12-18 lets a year in review run past the 400 to 800 words of a news post,
"because it covers a year and looks ahead to the next one", and notes the first drafts ran about 1,100
to 1,750 words. Counted today, link addresses removed: the body was 1,815 words before the cold-read
fixes and is **1,957 words** after them (opening 248, where the chance stands 604, the world 572, coming
up 533), plus a summary of 119 words. The trim of
2026-12-11 brought it to about 1,360; the cold-read rewrite of 2026-12-19 added most of the difference
(how the chance is worked out, why 2071, the history in the world figure, why the links do not
multiply). This is over the drafts' range and well over 1,400. Proposed cuts, not made, about 440
words in all, each keeping the post's claims:

1. The paragraph on the seven links and why the two lowest do not multiply to the headline (about 110
   words). Keep one sentence: "The least likely of the things that all have to go right is ships fast
   enough to make the trip routine, at 3.4 percent by 2071." The multiplication point is on the About
   page, which the post links.
2. The paragraph on how the computer plays the future out (about 60 words of the first paragraph under
   "Where the chance stands"): keep the tree, the tests and the estimates, and link "how it is worked
   out" to the About page.
3. The yearly review item (about 170 words): name the three questions in one sentence each, without the
   xAI history and the solar-cell event (saves about 80 words).
4. The Plans-slipped bullet: drop New Glenn's pad explosion (about 25 words), which bears on no event.
5. The small-bodies bullet: drop Lucy and MMX here (about 50 words), since both reappear under 2027.
6. The 2027 arrivals bullet and the Tianwen-2 bullet: merge into one bullet of dated arrivals and
   departures (saves about 40 words).
7. The early-2027 Starship item: drop the display remark and its source (about 35 words), unless John
   wants it kept as the reason a different stage flies first.

Cuts 1 to 7 come to about 470 words of today's text (cut 1 is now about 130, since the cold read
lengthened it), which would bring the body to about 1,490 words; cutting the history paragraph to one
sentence as well (about 60 words) would bring it near 1,430.

### The cold read, and what changed from it (2026-12-20)

A reader who had not written the post read it as a lay reader and listed 17 plain-language faults. Fixed,
with no fact or claim changed: the multiplying sentence (now says the overall chance is higher than the
two links multiplied, and why); the sentence on how the computer plays out the future (no "drawing";
"all of that" now "all four things listed above"); "the chance for the world" and "my own" (now the
chance, and "the second number, the chance that I am out there working when it happens"); "my test"
(now "the written test"); why the fast-ships link counts the crewed site; the 404 checks (now
"single-event checks", so they don't read as 404 weekly readings); "comes closest" (now says what was
met and what was not); "the question" (now The Belt Equation's question, split in three); why the
catch left the 95 percent event unmet; "With it goes"; "move a number"; the summary's "every event";
"later events"; "run the tree"; two long sentences split (Tianwen-2, Lucy and MMX); "the asteroid NASA
struck" (now "deliberately crashed a spacecraft into"); "recovered from orbit" (now "any part of a
Starship ... brought back from orbit", which is what CBS says); "Third, a fresh estimate for" (now "of
the chance of"). Not taken: a gloss on low orbit ("a few hundred miles up"), which would add a fact, and
wording that used "odds".

## Re-check after Starship Flight 16 (2026-12-22)

- Both halves were caught (booster 2026-12-21, upper stage 2026-12-22). The event's test also needs SpaceX to confirm that both can fly again without being rebuilt, and it has not, so nothing on the tree changed. This follows the post on the flight, published 2026-12-22.
- Rewritten: the summary's first sentence, the opening, the Starship bullet, the paragraph under the list, the line on what could change an estimate in 2027, and the 2027 Starship item. No estimate changed.
- 404 checks to December 13th is now 421 to December 20th (the Radar page). 0.5, 0.32, 3.4 and 5.5 percent match the live home page.
- `year-in-review` is now the eleventh kind of post, because main took the tenth for `explainer`.
- Held for John to see before publishing. The date 2026-12-29 is a placeholder.
- John asked for the map of the solar system (post of 2026-12-23) to be in the review. It opens "Coming up in 2027", using the same picture file, with a link to the post that gives it in words.

## Published

Published on the evening of 2026-12-22 on John's word ("Publish it now"), dated 2026-12-23 like the map post it links to. The changes from the last held version are in the section above.
