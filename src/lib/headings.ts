import { site } from '../config/site';
import { industry } from '../config/industry';

/**
 * Home H1 formula (docs/SEO-STRATEGY.md §3), based on OFFICE (GBP) cities:
 *   1 office city   → "{Category} Company in {City}, {ST}"
 *   2 office cities → "{Category} Company in {City A} & {City B}" (no state)
 *   3+              → "{Category} Company" (no cities)
 */
export function homeH1(): { prefix: string; location: string; text: string } {
  const cities = [...new Set(site.offices.map((o) => o.city))];
  const base = `${industry.category} Company`;
  let location = '';
  if (cities.length === 1) location = `${cities[0]}, ${site.offices[0].region}`;
  else if (cities.length === 2) location = `${cities[0]} & ${cities[1]}`;
  const prefix = location ? `${base} in ` : base;
  return { prefix, location, text: prefix + location };
}

/** Service page H1: "{Service} in {City}, {ST}" (primary office). */
export function serviceH1(serviceName: string): { prefix: string; location: string } {
  const o = site.offices[0];
  return { prefix: `${serviceName} in `, location: `${o.city}, ${o.region}` };
}

/** Service-area page H1: "{industry.areaH1Label} in {City}, {ST}" — e.g. "AC Services in Winter Park, FL". */
export function areaH1(city: string, region: string): { prefix: string; location: string; text: string } {
  const prefix = `${industry.areaH1Label} in `;
  const location = `${city}, ${region}`;
  return { prefix, location, text: prefix + location };
}
