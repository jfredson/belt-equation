# The Tianwen-2 first-sample post: sources and checks

The post: `site/src/content/news/2026-12-10-tianwen-2-takes-first-asteroid-sample.md`, a mission news post
on the Tianwen-2 mission record (`data/missions.toml`, id `tianwen-2`). Drafted 2026-12-10 from candidate 1
of the recent-news review (`timeassembler/docs/drafts/news-review-2026-12-10/belt-equation.md`). Not yet
published: merging it to `main` deploys it. Share card: `site/public/news/2026-12-10-tianwen-2-takes-first-asteroid-sample-card.png`,
made with `node scripts/social-image.mjs --posts 2026-12-10-tianwen-2-takes-first-asteroid-sample.md`.

## The agency's own report

Every English source in the review was secondhand. China's space agency's own site
(https://www.cnsa.gov.cn/) did not answer on 2026-12-10 (the connection was reset), so its statement was not
read there. Xinhua's own report, which carries the agency's account, was opened and read in Chinese:

- Xinhua, 2026-12-05 18:47, "天问二号首次成功开展小行星采样"
  (https://www.news.cn/photo/20261205/d185107c11894294a97021c392f2e3f6/c.html). The agency reports that
  Tianwen-2 made its first sampling of asteroid 2016HO3 on 5 December and obtained material; at about 30 m
  it used autonomous navigation and control to match the asteroid's rotation and attitude and line up on
  the site; it came down vertically, touched at 11:59, took material with its 激励采样装置 (a sampling
  device the English reports call an "excitation sampler") and climbed away; the monitoring camera's
  video shows the sampling succeeded; before leaving for Earth in April 2027 it will go on sampling and
  observing while keeping the spacecraft safe. The three pictures are credited to Xinhua with the
  pictures supplied by the space agency. No amount is given.

The post cites Xinhua for the account itself. CGTN's English report of the same day carries the same
statement and adds the parts the post also uses (see below).

## Does any step or estimate change under its own written test? No.

Checked 2026-12-10:

- The mission record already says no step turns on Tianwen-2 (`step_note`): a sample of grams is science,
  not the off-Earth mining a step would need.
- `L-asteroid-material-delivered-to-orbit-at-scale` (a hundred tonnes of asteroid material delivered to
  orbit around Earth or the Moon in one year, received and used by a customer, reported by the operator
  with independent confirmation). Tianwen-2's sample is undisclosed and small (sources disagree on the
  target, see below), goes to a laboratory, not a customer, and lands on Earth in a capsule rather than
  staying in orbit. Untouched.
- `D-fast-transit-in-routine-use`: Kamoʻoalewa stays near Earth, well inside 2.1 astronomical units, and
  the trip took over a year. Untouched.

The post says so in its section "What it does to the tree". No change is proposed.

## Title

| Candidate | Rule 1 | Rule 2 | Rule 3 | Rule 4 | Note |
|---|---|---|---|---|---|
| **"China's Tianwen-2 lands on a tiny asteroid near Earth and takes its first sample"** (in the file) | yes | China, Tianwen-2 | yes | yes | Chosen by John 2026-12-11: the drafted title with "spacecraft" dropped and "touches down" made "lands". |
| "China's Tianwen-2 spacecraft touches down on a tiny asteroid near Earth and takes its first sample" | yes | China, Tianwen-2 | yes | yes | The first draft; accurate but long. |
| "China becomes the third country to take a sample from an asteroid" | yes | China | yes | yes | Shorter; leads with the rank, which comes from the English press, not the agency. |
| "Tianwen-2 samples Kamoʻoalewa, an asteroid that may be a piece of the Moon" | partly | yes | yes | yes | The asteroid's name means nothing to most readers, and "may be a piece of the Moon" is a hypothesis in a title. |

## John's read, 2026-12-11

- Title: the shorter one above.
- Cut "That is the part I find most important." The point that any work at an asteroid needs machines that can land and leave under their own control stays, no longer framed as his view.
- Kept the paragraph on what it would mean if the asteroid is a piece of the Moon.

## Facts, each against its source (all opened 2026-12-10)

- Xinhua, above: the date, 30 m, the matched spin and tilt, the vertical descent, the touch, the sampler, the
  climb away, the camera, the plan to keep sampling until departure in April 2027.
- CGTN, 2026-12-05 (https://news.cgtn.com/news/2026-12-05/China-s-Tianwen-2-probe-collects-its-first-asteroid-samples-1SD2q20uXnO/p.html):
  CNSA as source; reached the asteroid on 1 July; months of images, spectra and heat measurements; "the
  smallest celestial body ever sampled by a spacecraft"; its "complex rotation made the operation
  especially difficult and risky"; the team tracked the rotation, ran ground simulations and tested
  descents to different heights. People's Daily's copy of Guangming Daily's report
  (https://finance.people.com.cn/n1/2026/1206/c1004-40846359.html) gives the same, in Chinese: 7月1日 for
  the meeting, and 国际上开展采样的最小天体.
- EarthSky, 2026-12-06, by Kelly Kizer Whitt
  (https://earthsky.org/space/asteroid-sample-china-2016-ho3-kamooalewa/): China "the 3rd country on Earth
  to collect a sample of an asteroid in space", after the United States and Japan.
- Gizmodo, 2026-12-07, by Passant Rabie
  (https://gizmodo.com/this-asteroid-may-be-a-missing-chunk-of-our-moon-and-china-just-grabbed-samples-2000849953):
  about 20 m wide from Tianwen-2's close-up images; a sample in a laboratory can settle whether it is from
  the Moon.
- Sharkey and colleagues, *Communications Earth & Environment*, 2021-11-11, open access
  (https://www.nature.com/articles/s43247-021-00303-7): first author Benjamin N. L. Sharkey, Lunar and
  Planetary Laboratory, University of Arizona; rotation 28.3 minutes; the best match for the spectrum is
  lunar-like silicates, which "raises the prospect that Kamo'oalewa could comprise lunar material".
- Wikipedia, Tianwen-2 (https://en.wikipedia.org/wiki/Tianwen-2): leaves the asteroid 24 April 2027; the
  return capsule lands 29 November 2027; meets 311P/PanSTARRS 24 January 2035; first samples 5 December 2026,
  more planned.
- Wikipedia, Kamoʻoalewa (https://en.wikipedia.org/wiki/469219_Kamo%CA%BBoalewa): a quasi-satellite of Earth.

## Left out, with the reason

- **The amount, and the target amount.** The agency gave none. The targets in the sources disagree: Gizmodo
  says 20 to 100 milligrams, Wikipedia's infobox says at least 100 grams, and a Chinese report of 2026-07-07
  (Tencent News) says a goal of 100 grams. The post says only that no amount was given.
- **Brushes and jets of gas** (EarthSky, and the review's lead): Gizmodo describes a flexible sampling head
  and the agency names only a sampling device, so the post says "its sampling device".
- **The size, beyond Gizmodo's 20 m.** EarthSky and Wikipedia give about 27 m (an older estimate), and
  Wikipedia also cites a 2026 telescope study at 18 ± 2 m. The post uses the figure taken from Tianwen-2's
  own pictures, as Gizmodo reports it.
- **The Apollo comparison.** Gizmodo says the 2021 study matched rocks from the Apollo missions; Wikipedia
  attributes the comparison with Apollo 14 and Luna 24 soils to a later study (Jiao and colleagues, 2024).
  The post says only what the 2021 paper's abstract says.
- **The time of touchdown (11:59).** The sources do not say which time zone.
- **The names of the earlier asteroid sample missions** (Hayabusa, Hayabusa2, OSIRIS-REx) and their
  asteroids: each would need its own link for a clause; the post says "after Japan and the United States".
- **The Gobi Desert as the landing site**: seen only in a search extract.
- **The Herald Business (Korea) report**: superseded by Xinhua's own.

## Missions page (`data/missions.toml`)

- The file's `checked` date and Tianwen-2's moved to 2026-12-10 (the done milestone of 2026-12-05 must not
  start after the file's `checked` day).
- Link label: was "Wikipedia (China's space agency has posted nothing since the launch)", which is now
  wrong, since the agency announced the sample. It now reads "Wikipedia (China's space agency gives the
  mission's news through the state press)". The link stays on Wikipedia, because the agency's site would
  not open and no mission page of its own was found.
- Arrival: corrected from 2026-07-04 (Wikipedia) to 2026-07-01, the date the agency gives (CGTN; Guangming
  Daily), with a note keeping Wikipedia's 4 July and 7 June. This is a correction of a date to the
  operator's own word, not a slip, so it carries no `was`/`moved_on`.
- "Studies the asteroid and collects a sample" (2026-07 to 2027-04, planned) is now "Collects its first
  sample from the asteroid", 2026-12-05, done, sourced to Xinhua and CGTN.
- New planned milestone, announced by the agency in the same report: "Goes on taking samples and studying
  the asteroid, as long as the spacecraft stays safe", 2026-12 to 2027-04.
- The "why I follow it" line is untouched (still a draft for John to rewrite).

## Checks run, 2026-12-10

`python3 scripts/missions.py` OK (16 missions, 66 milestones; one note, not caused by this change: Europa
Clipper's Earth flyby of 2026-12-03 is still marked planned, for the next reading); `python3
scripts/export.py` OK; `python3 scripts/check_news.py` OK (6 posts); every `scripts/test_*.py` passes;
`npm run build` in `site/` OK (106 pages); `python3 scripts/check_site.py` OK.

## Still to do before publishing

- John's read, and his choice of title.
- The sentence in "How you land on something this small" that begins "That is the part I find most
  important" and the closing paragraph of "Why the sample matters" speak for John; they are his to keep,
  change or cut.
- The Voice Calibration and Cold Reader passes were not run as full passes; the draft was written to the
  plain-language rule and checked for a link beside every figure.
- No picture: the agency's pictures, carried by Xinhua, show no open licence, and none was looked for further.
- The share kit and outreach task every news post gets.
