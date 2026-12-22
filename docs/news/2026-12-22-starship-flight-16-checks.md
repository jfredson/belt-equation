# The Starship Flight 16 post: sources and checks

The post: `site/src/content/news/2026-12-22-starship-flight-16-tries-to-bring-both-halves-home.md`, a
mission news post on the Starship mission record (`data/missions.toml`, id `starship`). Drafted 2026-12-22 at
John's request of 2026-12-19 ("Draft after the flight"). Not published: merging it to `main` deploys it.

## The flight was not over when this was written

Written on the morning of 2026-12-22. The booster had been caught; the upper stage was still in orbit, due
at the tower at about 2:45 p.m. Eastern the same day. The title, the summary, the opening, "What it does to
the tree", the first item of "What to watch for" and the second Flight 16 milestone all say so, and all
must be updated with the outcome before the post goes up. The address is worded to stay true either way.

## Facts, each against its source (read 2026-12-22)

- Spaceflight Now, Will Robinson-Smith, updated 2026-12-21 4:41 p.m. Eastern (opened in a browser): liftoff
  3:13 p.m. Central from Pad 2 on 2026-12-21; the booster caught about 6.5 minutes later; the first
  third-generation booster recovered; a one-day delay after a "significant leak" in the propellant loading
  system on 2026-12-20; 24 Starlink V3 satellites "deployed without issue"; "SpaceX hasn't said whether or
  not they would attempt to refurbish and re-fly either Booster 23 or Ship 43".
- Space.com's live updates, last entry read 2026-12-22 04:37 UTC: the check about seven hours in was passed
  and the team "polled 'go'" for the return; last check about 12:45 p.m. Eastern; catch about 2:45 p.m.
  Eastern; SpaceX has recovered each stage before "but never both stages on the same mission".
- SpaceX's page for the flight, opened in a browser, still its pre-launch text: three V1 boosters caught, two
  reflown; Flight 15's booster aborted because of "low fuel mass"; more propellant held in reserve for the
  boostback and landing burns.
- SpaceX's earnings call of 2026-10-20 (The Motley Fool's transcript): Shotwell, "refly the second stage by
  early next year" and "We'll attempt an on-orbit refueling early next year".
- Flights in 2026: 12, 13, 14, 15 and 16, so five, from Wikipedia's list of launches; flights 14, 15 and 16
  reached orbit.
- The tree's figures (95 percent, and 85 percent if the first event has happened): `data/L-launch.toml`,
  baseline, 2071.

## Left out, with the reason

- Wikipedia's article says one engine failed to relight in the booster's landing burn and another took its
  place. The sentence carries no citation, and none of the news reports read says it.
- Yahoo Finance says the booster was caught "for the first time". That is true only of the newest design;
  boosters were caught on Flights 5, 7 and 8.
- Elon Musk's words after the catch, on people becoming "a multiplanet species": not needed for the news.
- No picture: none with a checked license was looked for.

## Does any step, stage or the headline number move? No.

- `L-fully-reusable-heavy-launcher-recovers-both-stages`: needs both stages retrieved from one orbital flight
  **and** the operator's confirmation that both can fly a second time without structural rebuild. The second
  part is not met whatever happens to the upper stage, unless SpaceX says so.
- `L-heavy-launcher-100-per-year`: the third orbital Starship flight of 2026, against a hundred.
- `L-orbital-propellant-transfer-at-scale` and `L-launch-price-below-200-dollars-per-kg`: no bearing.

## The Missions page

Two Flight 16 milestones are added, both announced by SpaceX: the booster's catch (done, 2026-12-21) and the
upper stage's return (plan, 2026-12-22). The count of booster catches goes from three to four.

## Title

Checked against `sentient-horizons/editorial/title-rules.md`: names SpaceX and Starship, makes a plain claim,
uses no coined phrase, and does not open like the site's recent titles.

## Links

Every link in the post answered on 2026-12-22. Spaceflight Now refuses a plain fetch and was opened in a
browser.
