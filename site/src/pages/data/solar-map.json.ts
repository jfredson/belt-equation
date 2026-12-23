// The interactive map's data, fetched by the browser when the map comes into view.
import { solarMap } from '../../lib/solarMap';
export const GET = () => new Response(JSON.stringify(solarMap), { headers: { 'Content-Type': 'application/json' } });
