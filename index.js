// Flyt Wingsuit — JS API. Works in Node and in the browser (ES module, no dependencies).
//
//   import { findAirline, logoUrl } from 'flyt-wingsuit';
//   findAirline('JQ')            // { slug: 'jetstar-jst', name: 'Jetstar', iata: 'JQ', icao: 'JST', ... }
//   logoUrl('JQ')                // '<package>/logos/tail/jetstar-jst.svg'
//   logoUrl('boeing')            // '<package>/logos/full/boeing.svg'
import { rows, orgRows, vaRows, iata, icao, generated } from './lib/airlines.js';

export { generated };
export const VARIANTS = ['tail', 'symbol', 'logo'];
const DIR = { tail: 'tail', symbol: 'symbol', logo: 'full', full: 'full' };

// flags: 1 logo svg · 2 symbol svg · 4 tail svg · 8 real symbol · 16 real tail · 32 light artwork · 64 has logo · 128 has tail
const entry = (base, f) => Object.freeze({
  ...base, featured: !!(f & 256), hasLogo: !!(f & 64), hasTail: !!(f & 128), light: !!(f & 32), realSymbol: !!(f & 8), realTail: !!(f & 16),
  svg: Object.freeze({ logo: !!(f & 1), symbol: !!(f & 2), tail: !!(f & 4) }),
});

/** Every airline in the catalogue (all of them have a logo). */
export const airlines = rows.map(([slug, name, iataCode, icaoCode, country, active, color, ratio, f]) => entry({
  slug, name, category: 'airline', subcategory: null, iata: iataCode || null, icao: icaoCode || null, country: country || null,
  active: !!active, color: color || null, ratio: ratio || null,
}, f | (f & 64 ? 128 : 0)));

/** Featured airlines: the main airlines of every country, the largest in the world and every active member of Star Alliance, oneworld and SkyTeam. */
export const featured = airlines.filter(a => a.featured);

/**
 * Other aviation brands: manufacturers, air forces, alliances, authorities, groups, services, space.
 * Logo and symbol (air forces: the roundel), no codes and no tail. Look them up by slug or name.
 */
export const organizations = orgRows.map(([slug, name, category, subcategory, country, active, color, ratio, f]) => entry({
  slug, name, category, subcategory: subcategory || null, iata: null, icao: null, country: country || null, active: !!active, color: color || null, ratio: ratio || null,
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
 * code, the active one that has a logo wins; findAll() returns every holder.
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

/** Every airline holding an IATA or ICAO code, active ones first. */
export function findAll(code) {
  const up = String(code ?? '').trim().toUpperCase();
  return airlines.filter(a => a.iata === up || a.icao === up).sort((x, y) => Number(y.active) - Number(x.active) || Number(y.hasLogo) - Number(x.hasLogo));
}

/**
 * Path of a logo file inside the package, e.g. "logos/tail/jetstar-jst.svg", or null when nothing matches.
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

// Files are served next to this module by default: the package folder in node_modules, a CDN copy of
// the package, or (in Node) a file:// URL that fs.readFile accepts. Bundlers move this module, so a
// bundled app must call setBase() with the URL where the package files are served.
const PACKAGE_BASE = new URL('./', import.meta.url).href;
let currentBase = PACKAGE_BASE;
/** Set where the package files are served from, e.g. "/assets/flyt-wingsuit/" or a CDN URL. setBase() with no argument restores the default. */
export function setBase(url) { currentBase = url ? String(url).replace(/\/?$/, '/') : PACKAGE_BASE; }
/** The base URL logoUrl() uses when none is given. */
export function getBase() { return currentBase; }

/** Full URL of a logo file (base + logoPath), or null. */
export function logoUrl(query, { base, ...opts } = {}) {
  const p = logoPath(query, opts);
  if (!p) return null;
  return (base != null ? String(base).replace(/\/?$/, '/') : currentBase) + p;
}
