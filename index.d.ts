export type Variant = 'tail' | 'symbol' | 'logo';
export type Format = 'auto' | 'svg' | 'png';

export interface Airline {
  /** 'airline', 'virtual', or the organisation category */
  readonly category: string;
  readonly subcategory: string | null;
  /** Unique id, also the file name: logos/<variant>/<slug>.svg */
  readonly slug: string;
  readonly name: string;
  readonly iata: string | null;
  readonly icao: string | null;
  /** ISO 3166-1 alpha-2 country code */
  readonly country: string | null;
  /** false = the airline no longer operates */
  readonly active: boolean;
  /** Main brand colour as #RRGGBB */
  readonly color: string | null;
  /** Width / height of the logo-with-name artwork */
  readonly ratio: number | null;
  readonly hasLogo: boolean;
  /** One of the featured airlines (main airlines of each country, the largest, alliance members) */
  readonly featured: boolean;
  /** Airlines and virtual airlines have a tail; other brands do not */
  readonly hasTail: boolean;
  /** The artwork is light and needs a dark background */
  readonly light: boolean;
  /** symbol is the brand's real icon (otherwise the full logo fitted to a square) */
  readonly realSymbol: boolean;
  /** The tail depicts a real airline livery. */
  readonly realTail: boolean;
  /** The tail is an original design inspired by the airline’s branding. */
  readonly originalTail: boolean;
  /** Which variants exist as SVG; the others are PNG only */
  readonly svg: { readonly logo: boolean; readonly symbol: boolean; readonly tail: boolean };
}

export interface LogoOptions {
  variant?: Variant | 'full';
  format?: Format;
}

export const generated: string;
export const VARIANTS: readonly Variant[];
/** The npm package that holds each variant's files: flyt-wingsuit-tail, flyt-wingsuit-symbol, flyt-wingsuit-logo. */
export const PACKAGES: Readonly<Record<Variant, string>>;
export const airlines: readonly Airline[];
/** The featured airlines: the main airlines of every country, the largest in the world and the active members of Star Alliance, oneworld and SkyTeam (not their subsidiaries that fly under the parent's brand). */
export const featured: readonly Airline[];
export type OrganizationCategory = 'manufacturer' | 'airforce' | 'alliance' | 'authority' | 'group' | 'services' | 'space';
/** Manufacturers, air forces, alliances and other aviation brands: logo and symbol only, no codes, no tail. */
export interface Organization extends Airline { readonly category: OrganizationCategory }
export const organizations: readonly Organization[];
/** Virtual airlines of flight-simulation networks. Found by slug or name, never by code. */
export interface VirtualAirline extends Airline { readonly category: 'virtual'; readonly network: string; readonly code: string | null }
export const virtualAirlines: readonly VirtualAirline[];
export function findAirline(query: string | Airline): Airline | null;
export const find: typeof findAirline;
export function findAll(code: string): Airline[];
/** Path of the file inside its package (see PACKAGES), e.g. 'logos/tail/jetstar-jst.svg'. */
export function logoPath(query: string | Airline, options?: LogoOptions): string | null;
/**
 * Serve every logo from one folder that has logos/ inside (logos/tail, logos/symbol, logos/full).
 * No argument goes back to the default: each variant from its own package, next to this one.
 */
export function setBase(url?: string): void;
/** Call fn(base) whenever setBase() changes the base. Returns a function that stops it. */
export function onBaseChange(fn: (base: string | null) => void): () => void;
/** The folder set with setBase(), or null when each variant comes from its own package. */
export function getBase(): string | null;
/** The default folder of a package next to this module (same parent; on a CDN, the same version). */
export function packageBase(name: string, moduleUrl?: string): string;
/** Full URL of a logo file. `base`: a folder that has logos/ inside (overrides setBase()). */
export function logoUrl(query: string | Airline, options?: LogoOptions & { base?: string }): string | null;
