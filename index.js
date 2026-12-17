// Flyt Wingsuit: the JS API. Works in Node and in the browser (ES module, no dependencies).
//
//   import { findAirline, logoUrl } from 'flyt-wingsuit';
//   findAirline('JQ')            // { slug: 'jetstar-jst', name: 'Jetstar', iata: 'JQ', icao: 'JST', ... }
//   logoUrl('JQ')                // '<flyt-wingsuit-tail>/logos/tail/jetstar-jst.svg'
//   logoUrl('boeing')            // '<flyt-wingsuit-logo>/logos/full/boeing.svg'
//
// The images are in three packages of their own, installed with this one: flyt-wingsuit-tail,
// flyt-wingsuit-symbol and flyt-wingsuit-logo. Each keeps the folder logos/<tail|symbol|full>/, so the
// three copied into one folder give the whole logos/ tree.
import { rows, orgRows, vaRows, iata, icao, generated } from './lib/airlines.js';

export { generated };
export const VARIANTS = ['tail', 'symbol', 'logo'];
const DIR = { tail: 'tail', symbol: 'symbol', logo: 'full', full: 'full' };
/** The npm package that holds each variant's files. */
export const PACKAGES = Object.freeze({ tail: 'flyt-wingsuit-tail', symbol: 'flyt-wingsuit-symbol', logo: 'flyt-wingsuit-logo' });
const PACKAGE_OF_DIR = { tail: PACKAGES.tail, symbol: PACKAGES.symbol, full: PACKAGES.logo };

// flags: 1 logo svg · 2 symbol svg · 4 tail svg · 8 real symbol · 32 light artwork · 64 has logo · 128 has tail · 256 featured
const entry = (base, f) => Object.freeze({
  ...base, featured: !!(f & 256), hasLogo: !!(f & 64), hasTail: !!(f & 128), light: !!(f & 32), realSymbol: !!(f & 8),
  svg: Object.freeze({ logo: !!(f & 1), symbol: !!(f & 2), tail: !!(f & 4) }),
});

/** Every airline in the catalogue (all of them have a logo). */
export const airlines = rows.map(([slug, name, iataCode, icaoCode, country, active, color, ratio, f]) => entry({
  slug, name, category: 'airline', subcategory: null, iata: iataCode || null, icao: icaoCode || null, country: country || null,
  active: !!active, color: color || null, ratio: ratio || null,
}, f | (f & 64 ? 128 : 0)));

/** Featured airlines: the main airlines of every country, the largest in the world and the active members of Star Alliance, oneworld and SkyTeam (not their subsidiaries that fly under the parent's brand). */
export const featured = airlines.filter(a => a.featured);

/**
 * Other aviation brands: manufacturers, air forces, alliances, authorities, groups, services, space.
 * Logo and symbol (air forces: the roundel), with ICAO designators where assigned.
 */
export const organizations = orgRows.map(([slug, name, category, subcategory, country, active, color, ratio, f, icaoCode]) => entry({
  slug, name, category, subcategory: subcategory || null, iata: null, icao: icaoCode || null, country: country || null, active: !!active, color: color || null, ratio: ratio || null,
}, f));

/** Virtual airlines of the IVAO and VATSIM networks. Their ICAO codes often copy real airlines, so they are found by slug or name only. */
export const virtualAirlines = vaRows.map(([slug, name, network, code, country, color, ratio, f]) => entry({
  slug, name, category: 'virtual', subcategory: network, network, iata: null, icao: null, code: code || null, country: country || null, active: true, color: color || null, ratio: ratio || null,
}, f));

const fold = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const all = [...airlines, ...organizations, ...virtualAirlines];
const bySlug = new Map(all.map(a => [a.slug, a]));
const byName = new Map();
for (const a of all) if (!byName.has(fold(a.name))) byName.set(fold(a.name), a);

/**
 * Find one entry by IATA code, ICAO code, slug or exact name (case and accents ignored).
 * A 2-character value is read as IATA, a 3-letter value as ICAO. When several airlines share a
 * code, the indexed primary holder wins. findAll() includes other and former holders.
 */
export function findAirline(query) {
  if (query && typeof query === 'object') return query.slug ? bySlug.get(query.slug) || null : null;
  const raw = String(query ?? '').trim();
  if (!raw) return null;
  const up = raw.toUpperCase();
  const slug = (up.length === 2 && iata[up]) || (up.length === 3 && icao[up]) || raw.toLowerCase();
  return bySlug.get(slug) || byName.get(fold(raw)) || null;
}
export const find = findAirline;

const holders = new Map();
function addHolders(entries, data, altColumn) {
  for (const [i, a] of entries.entries()) {
    for (const code of [a.iata, a.icao, ...(data[i][altColumn] || [])]) {
      if (!code) continue;
      if (!holders.has(code)) holders.set(code, []);
      holders.get(code).push(a);
    }
  }
}
addHolders(airlines, rows, 9);
addHolders(organizations, orgRows, 10);

/** Primary and alternate holders, in the same order of priority as the code index. */
export function findAll(code) {
  const up = String(code ?? '').trim().toUpperCase();
  const first = iata[up] || icao[up];
  const rank = a => (a.slug === first ? 4 : 0) + (a.iata === up || a.icao === up ? 2 : 0) + Number(a.active);
  return [...(holders.get(up) || [])].sort((x, y) => rank(y) - rank(x));
}

/**
 * Path of a logo file inside its package (flyt-wingsuit-tail, -symbol or -logo: see PACKAGES), e.g.
 * "logos/tail/jetstar-jst.svg", or null when nothing matches.
 *   variant: 'tail' | 'symbol' | 'logo'. Default: 'tail' for airlines, 'logo' for everything else.
 *            Asking for a tail where there is none (manufacturers, air forces…) gives the symbol.
 *   format:  'auto' (default: SVG when the artwork is a vector, PNG otherwise) | 'svg' | 'png'
 */
export function logoPath(query, { variant, format = 'auto' } = {}) {
  const a = findAirline(query);
  if (!a || !a.hasLogo) return null;
  let v = variant || (a.hasTail ? 'tail' : 'logo');
  if (v === 'full') v = 'logo';
  if (!DIR[v]) return null;
  if (v === 'tail' && !a.hasTail) v = 'symbol';
  const vector = a.svg[v];
  if (format === 'svg' && !vector) return null;
  return `logos/${DIR[v]}/${a.slug}.${format === 'png' || !vector ? 'png' : 'svg'}`;
}

// By default each file is served from its own package, next to this one: in node_modules
// (node_modules/flyt-wingsuit-tail/…), on a CDN (…/npm/flyt-wingsuit-tail@1/…, the same version as this
// module) or, in Node, as a file:// URL that fs.readFile accepts. Bundlers move this module, so a bundled
// app copies the logos to one folder and calls setBase() with its URL.
/** The default folder of a package next to this module: same parent, and on a CDN the same version. */
export function packageBase(name, moduleUrl = import.meta.url) {
  const here = new URL('./', moduleUrl);
  const m = here.pathname.match(/\/flyt-wingsuit(@[^/]+)?\/$/);
  return new URL(`../${name}${m?.[1] ?? ''}/`, here).href;
}
let currentBase = null;
/**
 * Serve every logo from one folder that has logos/ inside (logos/tail, logos/symbol, logos/full), e.g.
 * "/assets/flyt-wingsuit/". setBase() with no argument goes back to the default: each variant's package.
 */
export function setBase(url) {
  currentBase = url ? String(url).replace(/\/?$/, '/') : null;
  for (const fn of baseListeners) fn(currentBase);
}
const baseListeners = new Set();
/** Call fn(base) whenever setBase() changes the base (the <airline-logo> tags use it to load their image again). Returns a function that stops it. */
export function onBaseChange(fn) { baseListeners.add(fn); return () => baseListeners.delete(fn); }
/** The folder set with setBase(), or null when each variant comes from its own package. */
export function getBase() { return currentBase; }

/** Full URL of a logo file, or null. `base`: a folder that has logos/ inside (overrides setBase()). */
export function logoUrl(query, { base, ...opts } = {}) {
  const p = logoPath(query, opts);
  if (!p) return null;
  if (base != null) return String(base).replace(/\/?$/, '/') + p;
  return (currentBase ?? packageBase(PACKAGE_OF_DIR[p.split('/')[1]])) + p;
}
