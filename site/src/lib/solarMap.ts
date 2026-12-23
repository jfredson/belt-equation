// What the interactive map on the Missions page draws, put together at build time from three files:
// data/solar-map/spacecraft.json (which spacecraft, kept by hand), data/solar-map/long-paths.json
// (NASA's paths) and the missions themselves. Arrival dates are read from data/missions.toml, so a
// date the weekly reading moves there moves on the map too. docs/solar-map.md explains the upkeep.
import fleet from '../../../data/solar-map/spacecraft.json';
import paths from '../../../data/solar-map/long-paths.json';
import { missions, plain } from './missions';
import { longDate } from './dates';

interface RawStay { body: string; at?: string; from: string; until?: string; after?: string }
interface RawCraft { name: string; mission?: string; path: string | null; url?: string; note?: string; count?: number; stay?: RawStay }
interface Listed { name: string; url: string; count?: number }
export interface Place { name: string; near: string; note?: string; list: Listed[] }
export interface Event { date: string; words: string; what: string; done: boolean; craft: string }
export interface Craft {
  name: string; follow: boolean; count: number; path: string | null; href: string; note: string;
  stay: { body: string; at: string; from: string; full: string; until: string | null; after: string | null } | null;
  events: Event[];
}

const ISO = /^\d{4}-\d\d-\d\d$/;
const DAY = 86400000;
const raw = fleet as unknown as { checked: string; start: string; end: string; craft: RawCraft[]; places: Place[] };

/** A date written in the file, or the dates of the one milestone whose text starts with these words. */
function resolve(c: RawCraft, ref: string): { start: string; end: string } | null {
  if (ISO.test(ref)) return { start: ref, end: ref };
  const found = missions.missions.find((m) => m.id === c.mission)?.milestones.filter((s) => plain(s.what).startsWith(ref)) ?? [];
  return found.length === 1 && found[0].state !== 'failed' ? found[0] : null;
}

export const problems: string[] = [];

const craft: Craft[] = raw.craft.flatMap((c) => {
  const m = missions.missions.find((x) => x.id === c.mission);
  if (c.mission && (!m || m.status === 'ended')) {
    problems.push(`${c.name}: mission "${c.mission}" is not being followed; left off the map`);
    return [];
  }
  let stay: Craft['stay'] = null;
  if (c.stay) {
    const from = resolve(c, c.stay.from);
    const until = c.stay.until ? resolve(c, c.stay.until) : null;
    if (from && (until || !c.stay.until)) stay = { body: c.stay.body, at: c.stay.at ?? c.stay.body, from: from.start, full: from.end, until: until?.start ?? null, after: c.stay.after ?? null };
    else problems.push(`${c.name}: a milestone named in spacecraft.json ("${c.stay.from}" or "${c.stay.until}") is not in missions.toml`);
  }
  // Only milestones dated to a day or a month can be a stop on the slider.
  const events = (m?.milestones ?? [])
    .filter((s) => s.state !== 'failed' && Date.parse(s.end) - Date.parse(s.start) <= 31 * DAY)
    .map((s) => ({
      date: s.start === s.end ? s.start : new Date((Date.parse(s.start) + Date.parse(s.end)) / 2).toISOString().slice(0, 10),
      words: s.start === s.end ? longDate(s.start) : s.words, what: plain(s.what), done: s.state === 'done', craft: c.name,
    }));
  return [{ name: c.name, follow: !!m, count: c.count ?? 1, path: c.path, href: m ? `#${m.id}` : c.url!, note: plain(m ? m.what : c.note), stay, events }];
});

for (const p of problems) console.warn(`solar map: ${p}`);

const listed = (l: Listed[]) => l.reduce((n, x) => n + (x.count ?? 1), 0);
export const solarMap = { checked: raw.checked, start: raw.start, end: raw.end, craft, places: raw.places, paths: paths.paths };
export const workingCount = craft.reduce((n, c) => n + c.count, 0) + raw.places.reduce((n, p) => n + listed(p.list), 0);
export const placeCount = (p: Place) => listed(p.list);
