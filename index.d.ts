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
  /** tail is the real livery (otherwise generated from the logo in the brand colour) */
  readonly realTail: boolean;
  /** Which variants exist as SVG; the others are PNG only */
  readonly svg: { readonly logo: boolean; readonly symbol: boolean; readonly tail: boolean };
}

export interface LogoOptions {
  variant?: Variant | 'full';
  format?: Format;
}

export const generated: string;
export const VARIANTS: readonly Variant[];
export const airlines: readonly Airline[];
/** The featured airlines: the main airlines of every country, the largest in the world and every active member of Star Alliance, oneworld and SkyTeam. */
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
export function logoPath(query: string | Airline, options?: LogoOptions): string | null;
/** Where logoUrl() and <airline-logo> load files from. No argument restores the default (the package folder). */
export function setBase(url?: string): void;
export function getBase(): string;
export function logoUrl(query: string | Airline, options?: LogoOptions & { base?: string }): string | null;
