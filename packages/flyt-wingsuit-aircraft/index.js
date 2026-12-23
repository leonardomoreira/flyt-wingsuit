import catalogue from './data/aircraft.json' with { type: 'json' };

export const aircraft = catalogue.aircraft;
export const categories = catalogue.categories;
export const colors = catalogue.themes;
const byCode = new Map(aircraft.map(type => [type.code, type]));

/** Look up an ICAO type designator, ignoring case and surrounding spaces. */
export function findAircraft(code) {
  return typeof code === 'string' ? byCode.get(code.trim().toUpperCase()) ?? null : null;
}

/** Relative to the package root. All four palettes are SVG files. */
export function aircraftPath(code, { color = 'yellow' } = {}) {
  const type = findAircraft(code);
  if (!type || !colors.includes(color)) return null;
  return `logos/aircraft/${color}/${type.slug}.svg`;
}

/** The package URL by default, or a site directory containing logos/aircraft/. */
export function aircraftUrl(code, { color, base } = {}) {
  const file = aircraftPath(code, { color });
  if (!file) return null;
  if (base === undefined) return new URL(file, import.meta.url).href;
  const prefix = String(base);
  return prefix && !prefix.endsWith('/') ? prefix + '/' + file : prefix + file;
}
