# The Vast Haven Station post: sources and checks

The post: `site/src/content/news/2026-12-19-vast-proposes-haven-station-to-replace-the-space-station.md`, a
mission news post on the Haven-1 mission record (`data/missions.toml`, id `haven-1`). Drafted 2026-12-19 at
John's request ("I'd particularly like to cover the new Vast news"). Not yet published: merging it to `main`
deploys it.

## What was read, and when

All read on 2026-12-19.

- Vast, 2026-12-15, "Vast Submits Proposal to NASA's Commercial LEO Destinations (CLD) Program"
  (https://www.vastspace.com/updates/vast-submits-proposal-to-nasas-commercial-leo-destinations-cld-program).
  Read in full. Source for: the proposal and its date; Haven Station as a free-flying station of common
  self-sufficient modules sharing one primary structure and core bus, fitted for habitation or science;
  regenerative life support phased in over time; ISS-heritage laboratory equipment; "over 40 memoranda of
  understanding and letters of intent"; Haven Demo flown November 2025 and deorbited February 2026; the
  Haven-1 progress (life support subsystems integrated and ready for system-level testing; Hull 3 built and
  proof-tested in five months, scheduled for environmental testing at NASA's Neil Armstrong Test Facility in
  Sandusky, Ohio); the France and ESA two-mission partnership including Haven-1's first crewed mission with
  Arnaud Prost; the NASA-awarded private astronaut mission; two crewed Haven-1 missions on SpaceX Dragon.
  The announcement gives no module count, size, crew number, orbit, launch date or cost for Haven Station,
  and does not mention artificial gravity, spin or rotation anywhere.
- NASA, the contract's page (https://www.nasa.gov/johnson/jsc-procurement/cldc/). Its milestone table gives
  industry proposals due 12/08/2026 planned, 12/14/2026 actual, and contract award planned "Spring 2027";
  the source selection authority is "TBD", and no award is listed.
- Vast, 2022-09-12, "Vast Launches with Mission to Develop the World's First Artificial-Gravity Space
  Stations". Source for: the founding aim of spinning artificial-gravity stations; McCaleb's "millions of
  people are living across the solar system"; the reason given (muscle atrophy, bone loss; astronauts must
  limit their visits).
- Wikipedia, Commercial LEO Destinations program: a NASA public/private partnership to help build private
  commercial stations; the ISS deorbit planned for the early 2030s; the program reuses the formula of the
  commercial cargo and crew programs.
- Wikipedia, Vast-PAM-1: Vast's first private astronaut mission to the ISS, on Crew Dragon, no earlier than
  summer 2027. Wikipedia, 2022 European Space Agency Astronaut Group: Prost named in June as the first
  confirmed Vast-1 crew member (used as the link for his name, since he has no article of his own).
- Wikipedia, Haven-1: launch no earlier than the first quarter of 2027, as already on the Missions page.

Not used: a single secondary report (neoteo.com) that matched Vast's post, and a search snippet saying Blue
Origin decided not to propose in this round, which was not opened. The post says NASA has not named the
other companies that applied, which is true of NASA's page.

## Does any step or estimate change under its own written test? No.

- `B-crewed-spin-gravity-demonstration` (a crew lives thirty days in a spinning spacecraft at a sixth of
  Earth's gravity or more). The proposal adds no spinning spacecraft and no flight date; the 2026-12-13
  reading already found none. Untouched.
- `M-hundred-people-working-off-earth-for-pay`. A proposal, with no award and no station, adds no one off
  Earth. Untouched.

## The Missions page

- Haven-1 gets a milestone marked done on 2026-12-15: Vast proposes Haven Station to NASA. The operator
  announced it, so it is within what a session may add (`data/missions.toml`, "Who may change what"). This
  is the record the post names; the news check needs a mission change within fourteen days.
- The file's `checked` date and Haven-1's moved to 2026-12-19, because a done milestone must not start after
  the file's `checked` day (the same step the Tianwen-2 draft took on 2026-12-10). `scripts/missions.py`
  reports no planned milestone that fell due between 2026-12-13 and 2026-12-19.

## Links

Every link in the post was opened on 2026-12-19 and answered; the Wikipedia pages for Arnaud Prost and the
Neil Armstrong Test Facility under those exact names do not exist, so the facility links to NASA's own page
and Prost to the ESA astronaut group article. The post was checked for a link beside every figure, American
spelling, plain language, no betting language, and no mention of the tools used to make it.
