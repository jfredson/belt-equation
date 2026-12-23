# Weekly scan procedure

The standalone instruction for the scheduled Radar scan (docs/scan-plan.md, step 36). A fresh Claude session with no memory of any earlier conversation follows this file from top to bottom. Written 2026-09-19. When this file and the plan disagree, this file wins for the scan and the disagreement is a flag for John.

## 0. Orient

- Get the date in John's timezone before anything else: `TZ=America/Los_Angeles date +%F`. That is the scan's `date`; every date you write is absolute (YYYY-MM-DD), never "today" or "last week".
- The repository is already cloned if you are reading this; if not: `git clone https://github.com/jfredson/belt-equation` in the cloud workspace and `cd` into it. Never work in the linked computer's copy at ~/Code/belt-equation; John's own sessions run there.
- Switch to main and bring it up to date with GitHub before anything else, in one command: `git fetch origin && git checkout -B main origin/main`. Two reasons. The cloud workspace clones onto a session branch named `claude/...`, and the publish command in step 6 refuses to push from any branch but main; the scans of 2026-09-27 and 2026-10-04 each had to work this out on their own, and the second lost 39 hours to it (added 2026-10-08). And the workspace's copy of main can be days old: the scan of 2026-10-11 started five commits behind GitHub, so its push was refused as not a fast-forward and the scan sat on its fallback branch until John found it a day later (added 2026-10-12). `checkout -B` makes main point at GitHub's main whatever the clone had; nothing in a fresh clone is worth keeping. The publish command now checks this too and refuses to commit on a main that is behind.
- Record `git rev-parse --short HEAD` as `commit_before`.
- Save the headline as it stands, for the article check in step 3b: `python3 scripts/headline.py save /tmp/belt-headline-before.json` (about twenty seconds). Keep the file outside the repository; the publish command commits everything inside it.
- Read docs/node-schema.md (the record you will edit), docs/ledger-plan.md (the "Ledger entries" table, for the entry you may write), and this file. Skim data/README.md.
- Scope: if this is the first scan of the calendar month (no file in data/scans/ dated this month), scope is `monthly` and you check every eligible node; otherwise scope is `weekly` and you check eligible leaves only.
- Eligible: `kind = "world"`, `status = "open"`, factor in W, L, E, D, B, M, R, C. Never the A branch. Never choice nodes.
- Load the tree with Python's `tomllib` to get the list; do not parse by hand.

## 1. Read each node against the world

For each eligible node, in file order:

1. Compose two to four web searches from the node's `name`, `resolution` and `source`, plus every term in its `watch` list if it has one. Two is a floor, not a suggestion: at least one search aimed at the source the node names and at least one at wider reporting, worded differently, and both listed in the item's `queries`. The export refuses a record dated 2026-10-04 or later in which a searched node lists only one (added 2026-10-03, after the scans of 2026-09-20 and 2026-09-27 ran barely more than one search a node). Ask for the past week (or the past five weeks on a monthly scope for mid and root nodes). Prefer the source the node names: a launch log, an agency announcement, a journal, a regulator's register. A search counts toward a node's two only if it was aimed at that node. If you list a search you first ran for another node (a parent and its child often share one), add a `reused` line for it to the item, naming the search as it is written in `queries`, the node it was first run for, and in one line why it bears on this node's criterion; a search borrowed only to make up the number does not count, so run another (added 2026-10-06, ruled by John at the first audit, after the scan of 2026-10-04 used another node's search as the second search for C5). If the node has a `verify` list, read it before composing searches: give each claim in it at least one search of its own, aimed at the record it names (these may take the node past four, and count toward the total), and say in `found` what the record shows for each claim; you may not edit or clear the list, so a claim the record settles either way is a `flagged` item with the finding in `for_john` (added 2026-10-06, ruled by John at the first audit, after the scan of 2026-10-04 never read C1's list).
2. Read the results that bear on the criterion. Read the criterion literally; the standard is "two people reading it would agree whether it has happened", so a target date, a plan, a funding round or a press claim is not the event.
3. Give one verdict:
   - `quiet`: nothing in the window bears on the criterion.
   - `noted`: something relevant happened and no number moves. `found` says what and why not. If it was widely reported (major outlets, not trade press alone), you will also write a `held-steady` ledger entry in step 3.
   - `moved`: the evidence changes the probability. Decide the new value per scenario, capped at 0.10 absolute from the current value in each scenario, in the same direction in all scenarios unless the evidence says otherwise. Sources required.
   - `resolved`: the criterion is met on the plain reading and two independent public records agree (the operator plus an independent observer; a journal plus a registry). Sources required, both listed.
   - `flagged`: anything you may not do (a move over the cap, a criterion that no longer fits the world, a node you think is missing, a resolve-no, anything in the A branch or in tiers, scenarios, definitions, methodology). `for_john` states the move you would have made and the evidence. Make no edit.

Search results are leads, not records. A search summary is never enough for a `flagged` item that proposes correcting a `verify` claim or a node's wording: open the primary page with WebFetch and quote what it says in `for_john`. If the page cannot be fetched (moved, blocked), say so in `for_john` and report what you could not check; do not propose a correction from a summary (added 2026-10-15, after the scan of 2026-10-11 flagged a CAS "over 100 days" reading that the CAS pages themselves contradict: they say 120 days).

Search economy: no fewer than two searches per node aimed at it, and no more than four, plus one for each claim on the node's `verify` list (item 1). If a search tool fails twice, mark the node `quiet` with `found = "search unavailable"` and move on.

## 2. Edit the tree (moved and resolved only)

Edit the TOML by text, keeping the file's formatting (one field per line, the existing key order). After every file edit run `python3 -c "import tomllib,sys; tomllib.load(open(sys.argv[1],'rb'))" data/X.toml` and then `python3 scripts/compute.py validate`. If validation fails, revert that file (`git checkout -- data/X.toml`), mark the node `flagged` with the error in `for_john`, and continue.

For `moved`:
- Set `probability` to the new values, `estimated_on` to the scan date, and rewrite `rationale` in one line.
- Append to `revisions` (create the list if absent) one table per changed field, `{ date = <scan date>, field = "probability", old = "<old table as text>", new = "<new table as text>", why = "[scan YYYY-MM-DD] <one sentence with the source>" }`. Match the style of an existing `revisions` entry in data/R-regime.toml.

For `resolved`:
- Set `status = "resolved-yes"`, `resolved_on` to the date it happened in the world (from the sources), `resolved_by` to the record that settled it, and `resolved_links` to a list of one or more URLs for that record (required; the validator refuses a resolved node without one).
- Append a `revisions` entry for `status` with the same `[scan YYYY-MM-DD]` prefix.

Never edit any other field. Never edit a node you did not mark `moved` or `resolved`.

## 3. Write the ledger entries (only if `data/ledger.toml` exists)

If data/ledger.toml does not yet exist (ledger plan step 30 not landed), skip this step and say so in the commit message; the scan record still carries the verdicts. Otherwise append one `[[entry]]` per moved, resolved and widely-reported noted node, per the ledger plan's table, newest last, with these particulars:
- `id = "YYYY-MM-DD-<slug>"` using the scan date; `date` the scan date; `occurred_on` the world date when it differs.
- `source` is a primary record (the operator, agency, journal or registry) or a major outlet's report, never an aggregator or a blog. If only an aggregator carries the story, mark the node `noted` and write no ledger entry; say so in `found` (added 2026-10-15, after the 2026-10-11 entry cited an aggregator).
- `kind` is `event` for moved, `resolution` for resolved, `held-steady` for the noted ones (with `checked_against`, no `nodes`).
- `author = "scan"`.
- `title` one plain sentence in the chain's vocabulary (link names, not factor letters); `body` two to five sentences; `source` the public record.
- `snapshot` is the key of the snapshot the publish command takes in step 6 (`YYYY-MM-DD-scan`), even though you write it before running.

## 3b. Article prompts

Added 2026-10-03, ruled by John the same day: John writes articles about big moves, and the scan tells him when one happens. Give an item an `article` field when any of these holds, and only then:

1. **A step came true.** Every `resolved` item. A step that has become impossible is never resolved by the scan; it is `flagged`, and it earns an article under rule 4.
2. **The headline moved a lot.** If anything moved or resolved, run `python3 scripts/headline.py compare /tmp/belt-headline-before.json` after the edits in step 2. If its last line starts "BIG MOVER" (the 2080 headline moved by 5% of itself or more, either way), put the `article` on the moved or resolved item that did most of the moving, and name any others that contributed in the same field. If nothing moved, skip the command.
3. **Big news on a high-stakes step.** A `noted` item that was widely reported (the same test that earns a `held-steady` ledger entry in step 3) on a step listed by `python3 scripts/headline.py stakes` (worth 10% or more of the 2080 headline if it came true). Starship's first orbital flight on 2026-09-28 is the example: nothing moved, but the step it bears on is worth about 12%.
4. **A move too big for the scan to make.** A `flagged` item whose `for_john` proposes a move larger than the 0.10 cap, or proposes that a step can no longer happen.

The field is one or two plain sentences: which of the four reasons applies, and the story in it for a general reader (what happened, why it matters to the question, what the tree now says). Never on a `quiet` item. If `headline.py` fails, say so in the report and still apply rules 1, 3 and 4.

## 3c. The missions (added 2026-10-21)

Ruled by John on 2026-10-21 (tracker pattern rule 4.20; docs/proposal-missions-to-watch-2026-10-20.md, part 4). After the tree is read and before the scan record is written, read the missions in `data/missions.toml`, the Missions page:

1. For each mission with a milestone in the next sixty days, or a milestone in the past thirty days still marked `plan`, run one or two searches aimed at the operator's own pages (the agency or the company), and one at wider reporting. `python3 scripts/missions_watch.py --list 60` prints that list.
2. Mark what happened, in `data/missions.toml`: a milestone that happened gets `state = "done"`, its date as the source gives it, and the source; one that has moved gets its new date in `when` (or `from` and `to`), the old date in `was` and in `moved_on` the day it moved, as the source gives it (the day the operator or a reliable report first gave the new date, not the day the scan reads it; ruled by John 2026-11-09, matching data/README.md), with a source; one that failed gets `state = "failed"` and a source. Never sharpen a date the source gives only as a month, a season or a year. Set the mission's `checked` and the file's `checked` to today.
3. On the first scan of each month, also check every future milestone of every mission once, so a slip announced far ahead is caught.
4. Write each change as a `[[mission]]` item in the scan record (docs/scan-plan.md, "The scan record"), and one `checked` item for each mission read with no change.
5. For each event on the fixed list (a launch; an arrival in orbit, or a flyby that returns pictures; a first picture of somewhere never seen; a landing; a sample or crew coming home; a crew flying; a failure or loss; a cancellation; a slip of more than a year in the mission's main milestone, marked `main = true`), add a line headed "Article idea (mission news):" to the report in step 7. No more than two mission news posts go up in a week; when more events land, say which is biggest.
6. On the first scan of each month, open the operator's own page for each mission whose `url` falls back to Wikipedia (the missions with a `url_label`). If that page now loads and gives the mission's news or dates in text, set `url` to it, remove `url_label`, and say so in the report in step 7; if it still gives nothing, leave both as they are. Added 2026-11-09, ruled by John, after Starship's link was found still pointing at Wikipedia weeks after SpaceX's own pages had text again.
7. On the first scan of each month, refresh the interactive map (docs/solar-map.md), added 2026-12-22. Run `python3 scripts/solar_map_long_paths.py`, then `python3 scripts/test_solar_map.py`. For the spacecraft in `data/solar-map/spacecraft.json` that are not followed missions, run one or two searches in all for any reported lost, ended or newly arrived. Take out one whose operator says it has ended, add one only when its operator says it is working, and set the file's `checked` to today. If the test names a milestone that no longer matches, correct the words in `spacecraft.json`.

A mission that bears on a step is still read against that step in step 1, in the ordinary way. This step never replaces the tree reading and never moves a number.

## 3d. The discovery watch (added 2026-10-27)

Decided by John on 2026-10-27, the day the Rubin Observatory announced its first dwarf planet candidate: the site also keeps readers up to date on discoveries in our own solar system. After the missions (step 3c) and before the scan record is written, read the fixed list of primary sources in docs/discovery-sources.md for the past week. No web searches in this step, no aggregators, no Reddit: a feed is the same every week, so a quiet week is a real finding and not a search that happened to miss.

1. Run `python3 scripts/discoveries.py --week-ending <the scan date>` (about half a minute, no cost, standard library only). It fetches every source on the list and prints what each published in the seven days ending on the scan date, grouped by source: the Minor Planet Center's circulars with the routine new asteroid designations folded into one line, the observatory and agency releases with their first line, and the week's planetary science papers whose titles carry a discovery word (it says how many it left out). A source it could not read is marked "COULD NOT READ"; say so in the record's `note`, and open that source's page by hand if a browser tool can.
2. Keep the lines that are a discovery or a first in our own solar system: a new body (a dwarf planet candidate, a comet, an interstellar object, a moon), a first image of somewhere never seen, a first measurement, a mission arriving somewhere. Leave out launches (step 3c's business), anniversaries, schedules, funding, explainers, and exoplanets (another star's system is not ours). A routine new near-Earth asteroid is not a discovery for this list unless an observatory or agency announced it in its own words.
3. Open each kept line's primary page before writing it (the observatory's or agency's release, the circular, the paper's abstract page), and write it as a `[[discovery]]` item in the scan record (docs/scan-plan.md, "The scan record"): `title`, one line in plain words; `date`, the day it happened or was announced; `source`, the primary page you opened, an https address; `found`, one plain sentence with absolute dates; `node`, the id of the step it touches, or `"none"` (most touch none, and a thin link is "none"); and `via`, which source on the list surfaced it. A find that two sources carry (the body that found it and the register that recorded it) gets the finder's page as `source` and both named in `via`.
4. Set `discovery_sources` in the `[scan]` table to the number of sources the script read, the failed ones left out, so a week that found nothing is still on the record as a week read.
5. For each item, add a line headed "Discovery:" to the report in step 7, with the title and `found`. A post of the `discovery` kind (site/src/content/news/) is written only when John says so; the scan writes none. The items show on the Radar page in their own list until then.

This step never moves a number. A discovery that bears on a step's criterion is still read against that step in step 1, in the ordinary way.

## 4. Write the scan record

Write `data/scans/YYYY-MM-DD.toml` (create the folder if absent) exactly in the shape given in docs/scan-plan.md under "The scan record": a `[scan]` table with `date`, `ran_at` (UTC, from `date -u +%Y-%m-%dT%H:%M:%SZ`), `scope`, `nodes_checked`, `searches`, `commit_before`, then one `[[item]]` per node checked, in the order checked, with `node`, `verdict`, `queries`, `found` (one to three sentences, plain English, absolute dates), `sources` for every verdict but quiet, `ledger` for moved and resolved when an entry was written, `for_john` for flagged, `article` where step 3b gave one, `reused` where step 1 asked for it; then the `[[mission]]` items from step 3c; then `discovery_sources` in the `[scan]` table and one `[[discovery]]` per item step 3d kept. Validate it with tomllib. If the folder already has a file with today's date, suffix `-2`.

## 5. Changelog

Add one line under a `## YYYY-MM-DD` heading at the top of CHANGELOG.md (create the heading if today's is absent): "Weekly scan (scheduled task, YYYY-MM-DD): N nodes read, M moved, K resolved, F flagged for John; record at data/scans/YYYY-MM-DD.toml." Name each moved or resolved node and its before and after in the same line, and end it with the discovery watch's count from step 3d ("D discoveries in the solar system", naming each, or "no discoveries").

## 6. Publish: one command

The last step is one command, `scripts/publish.py` (website step 26, 2026-09-25). It checks the tree, takes the snapshot when asked, redraws the tree picture, writes the site's data (which also checks the ledger and the scan record you just wrote), builds the site, prints what changed with the headline before and after, then commits everything as one commit and pushes main. The deploy action on GitHub builds and deploys the site from that push; the script does not deploy by any other road. Replace the capitals with the scan's own date and counts:

    python3 scripts/publish.py --push \
      --message "Weekly scan YYYY-MM-DD: N read, M moved, K resolved, F flagged" \
      --message "<one line per move, with before and after; or 'Nothing moved.'>" \
      --message "<the attribution lines this session was given>" \
      --fallback-branch claude/scan-YYYY-MM-DD

- If anything moved or resolved, or if step 3 wrote any ledger entry of any kind (a `held-steady` entry names the snapshot too, and the export refuses a ledger entry whose snapshot does not exist; found on 2026-10-11), add `--snapshot scan`. That writes `data/snapshots/YYYY-MM-DD-scan.json`, the key the ledger entries from step 3 name. It adds about ten minutes, longer than a foreground command may run: start the publish command in the background and wait for it to finish rather than giving it a timeout, because killing it mid-snapshot wastes the run.
- The publish command also writes `data/headline.json` (added 2026-10-17), the small file the Sentient Horizons Projects page reads: the headline from the newest snapshot and the date of the newest scan record as the last reading. It does this on every run, with or without `--snapshot`, so a quiet week still moves the reading date. Nothing is needed from you; do not edit the file by hand.
- The story snapshots in data/story/ are refreshed only where the TimeAssembler key is present. A cloud session has none, and the script leaves them alone and says so; that is expected.
- If the script stops at steps 1 to 5 of its own output, the scan's edits broke a rule: read the message, fix the edit or revert that file and mark the node `flagged` (as in step 2), and run it again.
- If it stops at step 6 of its own output (building the site) for a reason that is not the scan's data, such as Node missing or the site's packages not downloading, do not fight it: run `python3 scripts/export.py --check`, then `git add -A && git commit` with the same message and `git push origin main` (falling back to the branch below), and put the build error in the report. The deploy action builds the site on its own after the push.
- A refused push: with `--fallback-branch`, the script pushes the same commit once to `claude/scan-YYYY-MM-DD` (routines always accept `claude/` branches) and says so. If the script instead stops before committing because main is behind GitHub, step 0 was skipped: run `git stash && git merge --ff-only origin/main && git stash pop` to bring main up to date with your edits kept, then run the publish command again (added 2026-10-12). Report the branch name and the refusal message so John can merge it; the site does not update until he does. If that push is refused too, do not retry: put the scan record's contents in the report and stop. (Rule amended 2026-09-19 after the dress rehearsal, which lost a 44-node scan to a refused push.)

## 7. Report

Send John one short message, a numbered list and nothing else: first each article idea from step 3b, then each mission news idea from step 3c, headed "Article idea:" with the step's plain name and the `article` line; then each discovery from step 3d, headed "Discovery:" with its title and `found` (he decides whether it gets a post); then what he needs to do (each flagged item with its `for_john` line, and the push refusal if there was one), then one line per moved or resolved node with before and after, then one line with the counts. No prose, no summary of quiet nodes.

## Standing rules

- Commas rather than em dashes; absolute dates; plain English with any shorthand explained on first use.
- Read, do not infer: a node moves on evidence about its criterion, not on mood about the field.
- One scan, one commit, made by the publish command in step 6. Never force-push, never rebase, never touch a branch other than main (and the one fallback branch in step 6).
- The missions (step 3c): the scan may change a milestone's date and mark it done, moved or failed, with a source. It may not add or remove a mission, add a milestone the operator has not announced, or change why a mission is on the list. Those are John's; flag them in the report.
- The discovery watch (step 3d): the scan reads the sources in docs/discovery-sources.md and writes `[[discovery]]` items. It may not add or remove a source, write a post, or move a number on the strength of a discovery. A source it thinks is missing goes in the report.
- If anything in this file cannot be followed as written, do the parts that can, flag the rest for John in the report, and never improvise an edit outside the limits in docs/scan-plan.md.

## 8. Book log line (only if something moved or resolved)

Added 2026-09-25. If this scan moved a probability or resolved a step, write one line for John's private book log, docs/private/book/book-log.md: under "What I got wrong" when the move shows an earlier number or wording was off, or under "Moments" when it is simply a thing that happened worth remembering. Shape: `- YYYY-MM-DD. <one plain sentence>. [scan] (source: data/scans/YYYY-MM-DD.toml)`. If nothing moved or resolved, skip this step.

docs/private/ is ignored by git, so a cloud session's clone does not have the file. In that case do not create it: add the line as the last item of the step 7 report, headed "For the book log", and John pastes it in. On the Mac, where the file exists, append the line under the right heading.
