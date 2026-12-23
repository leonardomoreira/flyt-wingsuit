export type AircraftColor = 'yellow' | 'natural' | 'white' | 'black';
export interface Aircraft {
  code: string;
  slug: string;
  name: string;
  category: string;
  class: string;
  kind: string;
  engines: number;
  engine: string;
  wake: 'L' | 'M' | 'H' | 'J' | 'L/M';
  length?: number;
  /** Wingspan or rotor diameter in metres. */
  span?: number;
  dimensionSource?: string;
  planSource?: string;
  note?: string;
  drawing: 'type' | 'approximate';
  models: string[];
  wikipedia?: string;
}

export const aircraft: Aircraft[];
export const categories: Record<string, { label: string; count: number }>;
export const colors: AircraftColor[];
export function findAircraft(code: string): Aircraft | null;
export function aircraftPath(code: string, options?: { color?: AircraftColor }): string | null;
export function aircraftUrl(code: string, options?: { color?: AircraftColor; base?: string | URL }): string | null;
