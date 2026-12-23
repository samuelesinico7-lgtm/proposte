// Terre emerse come griglia di punti → src/data/carta.json (un solo tracciato SVG).
import fs from 'node:fs'; import { feature } from 'topojson-client'; import { geoNaturalEarth1, geoContains } from 'd3-geo';
const t = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json')), land = feature(t, t.objects.land), W = 1000, P = geoNaturalEarth1().scale(178).translate([500, 268]); let d = '', n = 0;
for (let y = 6, r = 0; y < 470; y += 8.4, r++) for (let x = r % 2 ? 4.85 : 0; x < W; x += 9.7) { const g = P.invert([x, y]); if (!g || Math.abs(g[0]) > 180 || g[1] < -56 || g[1] > 80) continue; const b = P(g); if (Math.hypot(b[0] - x, b[1] - y) > .5) continue; if (geoContains(land, g)) { d += `M${x.toFixed(1)} ${y.toFixed(1)}h0`; n++; } }
const posti = Object.fromEntries([...fs.readFileSync('src/data/dati.ts', 'utf8').match(/export const posti[^=]*= \{(.*)\};/)[1].matchAll(/'?([^':,\]]+?)'?: \[([-\d.]+), ([-\d.]+)\]/g)].map(([, a, x, y]) => [a.trim(), P([+x, +y]).map((v) => +v.toFixed(1))]));
fs.writeFileSync('src/data/carta.json', JSON.stringify({ d, posti })); console.log(n, Object.keys(posti).length, d.length);
