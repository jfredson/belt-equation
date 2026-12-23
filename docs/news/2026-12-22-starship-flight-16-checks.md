# The Starship Flight 16 post: sources and checks

The post: `site/src/content/news/2026-12-22-spacex-catches-both-halves-of-starship.md`, a
mission news post on the Starship mission record (`data/missions.toml`, id `starship`). Drafted 2026-12-22 at
John's request of 2026-12-19 ("Draft after the flight"). Published 2026-12-22 on John's go ("Let's go ahead and publish this one").

## Written three times on the same day

The first version was written on the morning of 2026-12-22 with the upper stage still in orbit, the second at about
4 p.m. Eastern with the outcome, and the third that evening after a check of every source, a blind title test and a
cold read. The address changed before publishing, because the outcome was known: it had been "tries to bring both
halves home".

What the evening check changed:

- **Liftoff time.** Spaceflight Now says 3:13 p.m. Central; Wikipedia says 3:14:56. The post now says "shortly after
  3 p.m."
- **SpaceX's page was rewritten after the landing.** It no longer says that three boosters were caught and two
  reflown, or that more fuel was held in reserve. Those facts now rest on two Space.com reports (2026-11-21 and
  2026-12-22). The page now says "Humanity now has a fully reusable rocket", which the post quotes.
- **Ars Technica was dropped as a source,** because its page could not be opened in the evening check. The engine that failed to
  restart now rests on CNBC, and "as soon as the spring" for refueling is gone; SpaceX's Dan Huot named the
  propellant transfer among the plans for 2027 (Space.com).
- **Added:** Musk said on 2026-11-18 that the upper stage caught in November "could probably be reflown with a few
  weeks of refurbishment", but it will go on display (Space.com, 2026-11-21).
- **The cold read** found that the post described the event in words that made it sound as if it had already happened.
  The description now carries both parts of the test. It also asked why the 95 percent does not rise; the
  answer given is the one in the November post, that a catch adds little to a number already that high.
- **The blind title test** ranked the title first of six and asked for a shorter summary line, which was rewritten.

## Facts, each against its source (read 2026-12-22)

- Spaceflight Now, Will Robinson-Smith, updated 2026-12-21 4:41 p.m. Eastern (opened in a browser): liftoff
  3:13 p.m. Central from Pad 2 on 2026-12-21; the booster caught about 6.5 minutes later; the first
  third-generation booster recovered; a one-day delay after a "significant leak" in the propellant loading
  system on 2026-12-20; 24 Starlink V3 satellites "deployed without issue"; "SpaceX hasn't said whether or
  not they would attempt to refurbish and re-fly either Booster 23 or Ship 43".
- CNBC, 2026-12-22, updated 3:08 p.m. Eastern: Ship 43 caught at about 1:45 p.m. local time; the first time ship
  and booster were recovered in the same flight; SpaceX, "This flight marks the first time an orbital launch
  vehicle was fully recovered back on the launch pad"; one booster engine failed to relight.
- FlightGlobal, 2026-12-22: "the first time a vertically-launched two-stage orbital vehicle has been fully
  recovered"; about 14 orbits; total flight time 22 h 31 min. The post uses this wording for the "first",
  because the Space Shuttle also came home, but threw away its fuel tank.
- Space.com's live updates, entry of 2026-12-22 19:49 UTC: "TOWER CATCH!".
- Elon Musk on X, 2026-12-22, as quoted by Fox Weather (also Starlust and Clash Report): "Both ship and booster
  are in good shape and will be reflown." The post on X itself was not opened.
- Ars Technica, 2026-12-22 (read for the second version; not used in the published post): one of the booster's three center engines did not ignite for the landing burn and
  "the rocket compensated"; the refueling demonstration is next year, "perhaps as soon as the spring".
- Spaceflight Now had not been updated with the second catch when read at 3:37 p.m. Eastern, and its line that
  SpaceX "hasn't said" whether it would refly either half was overtaken by Musk's statement.
- Space.com's live updates, as read that morning, last entry read 2026-12-22 04:37 UTC: the check about seven hours in was passed
  and the team "polled 'go'" for the return; last check about 12:45 p.m. Eastern; catch about 2:45 p.m.
  Eastern; SpaceX has recovered each stage before "but never both stages on the same mission".
- SpaceX's page for the flight, opened in a browser that morning, still its pre-launch text: three V1 boosters caught, two
  reflown; Flight 15's booster aborted because of "low fuel mass"; more propellant held in reserve for the
  boostback and landing burns. (Morning text, since replaced; see above.)
- SpaceX's earnings call of 2026-10-20 (The Motley Fool's transcript): Shotwell, "refly the second stage by
  early next year" and "We'll attempt an on-orbit refueling early next year".
- Flights in 2026: 12, 13, 14, 15 and 16, so five, from Wikipedia's list of launches; flights 14, 15 and 16
  reached orbit.
- The tree's figures (95 percent, and 85 percent if the first event has happened): `data/L-launch.toml`,
  baseline, 2071.

## Left out, with the reason

- Yahoo Finance says the booster was caught "for the first time". That is true only of the newest design;
  boosters were caught on Flights 5, 7 and 8.
- Elon Musk's words after the catch, on people becoming "a multiplanet species": not needed for the news.
- No picture: none with a checked license was looked for.

## Does any step, stage or the headline number move? Not in this pull request; one step is John's to rule on.

- `L-fully-reusable-heavy-launcher-recovers-both-stages`. Its test: on one orbital flight, both stages physically
  retrieved, "and confirmed by the operator as capable of a second flight without structural rebuild,
  confirmed by independent observation of the recoveries". The retrieval is met and widely observed. The
  confirmation is close: Musk says both "are in good shape and will be reflown".
  - For marking it as having happened: SpaceX's chief executive has said in public that both will fly again,
    and a stage that will be reflown is not one "written off", which is what the test rules out.
  - For waiting: the statement came within about an hour of the landing, before any inspection could be
    finished, and says nothing about rebuilding.
  - The post waits. The saved run of 2026-12-20 puts the headline at 0.27 percent if this step comes true,
    against 0.32 percent now. A step coming true cannot lower the real chance, so that gap is the scatter
    between runs, and settling the step would leave the headline about where it is.
- `L-heavy-launcher-100-per-year`: the third orbital Starship flight of 2026, against a hundred.
- `L-orbital-propellant-transfer-at-scale` and `L-launch-price-below-200-dollars-per-kg`: no bearing.

## The Missions page

Two Flight 16 milestones are added, both marked done: the booster's catch (2026-12-21) and the upper stage's
catch (2026-12-22). The count of booster catches goes from three to four.

## Title

Checked against `sentient-horizons/editorial/title-rules.md`: names SpaceX and Starship, makes a plain claim,
uses no coined phrase, and does not open like the site's recent titles.

## Links

Every link in the post was requested again on the evening of 2026-12-22; Spaceflight Now, SpaceX and the two Space.com
reports were read in a browser.

## Revised the same evening: how soon a hundred flights a year

John, 2026-12-22, after publishing: giving the 2071 chance for the hundred-flight year is "a little out of focus for this article"; the post
should say "how soon it is likely to happen now" and what the ramp-up looks like. Sources, read that evening:

- SpaceX's call of 2026-10-20 (The Motley Fool): Musk, "We expect Starship to fly weekly at some point in the first half next year", "twice
  weekly or maybe even more frequently than that by the end of next year", "a little bit of refurbishment that's needed between each flight".
- SpaceQ, 2026-10-14: 25 launches a year from Starbase now, 100 in the first phase of the request under review; 44 from Launch Complex 39A;
  76 from Space Launch Complex 37, approved by the Air Force, pending an FAA airspace review.
- Space.com, 2026-12-22: the first Florida flight is expected in late January 2027; SpaceX wants about 100,000 of its newest satellites.
- Wikipedia's Falcon list: first booster landing December 2015; 96 Falcon launches in 2023 (91 Falcon 9), 132 Falcon 9 launches in 2024.
- Worked out here: November 13th to December 21st is 38 days, so about ten flights a year. One a week from mid-year at the latest, rising to two a week
  by December, comes to fewer than a hundred in 2027.
- "2029 or 2030" is a judgment, proposed by the session and approved by John on 2026-12-22 ("Publish it"). It changes no probability in the tree.
