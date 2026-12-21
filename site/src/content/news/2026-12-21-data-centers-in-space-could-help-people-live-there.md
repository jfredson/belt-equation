---
title: "Data centers in space need almost no people. They could still help people live there"
date: 2026-12-21
kind: explainer
records: [M-paying-customer-for-work-done-in-orbit, E-megawatt-spacecraft-operates-in-orbit, E-megawatt-heat-rejected-for-thirty-days-in-vacuum, L-launch-price-below-200-dollars-per-kg, M-hundred-people-working-off-earth-for-pay]
summary: Computers built for AI began working in orbit over the past fourteen months, and companies now plan satellites that would run on far more power than the International Space Station makes. If those get built, computing could pay for the power, the cooling and the cheap launches that people will need to live and work beyond Earth. So far the hardware in orbit is small, the cost is unproven, and no number on the tree moves.
sources:
  - label: Google's post of October 30th, 2026, on the first answer from its Project Suncatcher satellite
    url: https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/
  - label: Google's post of October 1st, 2026, on the launch of that satellite
    url: https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/
  - label: Google Research's post of November 4th, 2025, introducing Project Suncatcher, for the launch price it needs
    url: https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/
  - label: Starcloud's page for its first satellite
    url: https://starcloud.com/starcloud-1
  - label: Orbit Economics, a count of the computing satellites in orbit, last checked December 12th, 2026
    url: https://orbiteconomics.com/orbital-data-centers/
  - label: Data Center Dynamics on SpaceX's AI1 satellite, June 9th, 2026
    url: https://www.datacenterdynamics.com/en/news/spacex-details-ai1-satellite-data-center-claims-150kw-peak-compute/
  - label: SatNews on Cowboy Space's one-megawatt satellites, May 18th, 2026
    url: https://satnews.com/2026/05/18/cowboy-raises-275m-and-files-for-20000-orbital-data-centers-forcing-the-odc-thesis-into-view/
  - label: NASA on the space station's finished power upgrade, November 5th, 2026
    url: https://www.nasa.gov/blogs/spacestation/2026/11/05/spacewalkers-install-final-roll-out-solar-array/
  - label: "Slava Turyshev's study of April 2026, Orbital Data Centers: Spacecraft Constraints and Economic Viability"
    url: https://arxiv.org/abs/2604.27197
  - label: "Boston Consulting Group, August 27th, 2026, Space-Based Data Centers: More Than Hype, but Not a Revolution"
    url: https://www.bcg.com/publications/2026/space-based-data-centers-cost-outlook
  - label: "Bain & Company, July 17th, 2026, on orbital data centers"
    url: https://www.bain.com/insights/orbital-data-centers-beyond-the-grid
---

In late October 2026, [Google](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/) asked a small satellite for a haiku about being in space, and an AI model running on board wrote one. The satellite, part of a Google project called [Suncatcher](https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/), had [launched on October 1st](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/) to find out whether the chips Google uses in its data centers can survive in space.

It is an early test of a large idea: putting data centers in orbit, where sunlight is close to constant and nobody has to find land or a connection to the power grid. A data center in orbit needs almost no people, so it may seem an odd thing to follow on a site about people living and working beyond Earth. I follow it because of what it could pay for.

## What is in orbit now

The satellites flying today are small. [One count](https://orbiteconomics.com/orbital-data-centers/), last checked on December 12th, finds 32 of them that carry computers for this kind of work, most of them Chinese. The company [Starcloud](https://starcloud.com/starcloud-1) launched one in November 2025 that weighs about 60 kilograms and carries a single NVIDIA H100, a chip that data centers on the ground use by the thousand.

The plans are much bigger. SpaceX has described a satellite called [AI1](https://www.datacenterdynamics.com/en/news/spacex-details-ai1-satellite-data-center-claims-150kw-peak-compute/) that would give its computers 120 kilowatts of power on average, and 150 at its peak. [Cowboy Space](https://satnews.com/2026/05/18/cowboy-raises-275m-and-files-for-20000-orbital-data-centers-forcing-the-odc-thesis-into-view/) has raised $275 million toward satellites that would each make a megawatt, or 1,000 kilowatts, and wants to launch the first before the end of 2028. For comparison, the International Space Station can generate [about 215 kilowatts](https://www.nasa.gov/blogs/spacestation/2026/11/05/spacewalkers-install-final-roll-out-solar-array/), after an upgrade that took 18 spacewalks and was finished in November.

## What it could pay for

A town on the Moon or a mine on an asteroid would need a great deal of electricity, a way to get rid of heat, and a cheap ride up from Earth. Data centers in orbit would need all three as well, and they would have customers on Earth to pay for them. Four steps on [the tree](https://beltequation.com/tree/) show where that would help. Each figure is my estimate of the chance that the step happens by 2071.

- **A paying customer.** [A private customer pays for work done in orbit](https://beltequation.com/tree/motive/M-paying-customer-for-work-done-in-orbit/), at least $10 million of it in one year: 85 percent. Computing is the likeliest way I see for this to happen.
- **Power.** [One spacecraft makes and uses a megawatt](https://beltequation.com/tree/energy/E-megawatt-spacecraft-operates-in-orbit/) for a month: 85 percent. Solar arrays that large could also [drive cargo ships toward the asteroid belt](https://beltequation.com/tree/drive/D-high-power-solar-electric-propulsion-in-routine-use/).
- **Cooling.** [A radiator gets rid of a megawatt of heat](https://beltequation.com/tree/energy/E-megawatt-heat-rejected-for-thirty-days-in-vacuum/) in space for a month: 80 percent. Space is cold, but it has no air to carry heat away, so a spacecraft has to give off its heat as infrared light from large panels.
- **Cheap launch.** [A kilogram reaches low orbit for under $200](https://beltequation.com/tree/launch/L-launch-price-below-200-dollars-per-kg/): 60 percent, if a reusable heavy rocket is already flying a hundred times a year. Google's researchers named [the same price](https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/) as the point where launching and running a data center in space could cost about as much as the energy for one on the ground, and they think launch could get there by the mid-2030s.

None of this puts people in space by itself. The step for [a hundred people working off Earth at the same time](https://beltequation.com/tree/motive/M-hundred-people-working-off-earth-for-pay/) stands at 50 percent, and one reason it is not higher is that computing in orbit needs so few workers. What computing could do is build and pay for the equipment, so that it already exists when people have a reason to go.

## What could stop it

The first problem is size. [One study](https://arxiv.org/abs/2604.27197) by the physicist Slava Turyshev works out that a megawatt of computing in orbit would need about 5,600 square meters of solar panels and 2,500 square meters of radiator. That much radiator would make a square 50 meters on a side.

The second is cost. Two consulting firms have compared data centers in orbit with data centers on the ground, and they disagree. [Bain](https://www.bain.com/insights/orbital-data-centers-beyond-the-grid) puts the cost in orbit at roughly 50 percent more per kilowatt today, and says orbit could start to win by the mid-2030s if launch gets far cheaper. [Boston Consulting Group](https://www.bcg.com/publications/2026/space-based-data-centers-cost-outlook) puts it at two and a half to three times as much today, and still about one and a half times as much in ten years. It expects orbit to be used for particular jobs, such as processing satellite pictures where they are taken, and not to replace data centers on the ground.

If Boston Consulting Group is right, the business may still be large enough to build megawatt spacecraft. If the cost never comes down far enough even for those particular jobs, then the power and the cooling will have to wait for someone else to pay for them.

## What to watch for

No number moves today, because every one of these steps asks for something far larger than what has flown. These are the events that would tell us more:

- **How long the chips last.** Google says its satellite will now [test how the chips handle heat and radiation](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/), and it plans to fly two connected satellites in 2027.
- **Whether the bigger satellites fly.** Starcloud lists [its second satellite for 2027](https://starcloud.com/starcloud-1).
- **Whether anyone reports real income.** The step for a paying customer asks for [money earned and shown in a company's accounts](https://beltequation.com/tree/motive/M-paying-customer-for-work-done-in-orbit/), and the site's weekly check has [not found any yet](https://beltequation.com/radar/).
