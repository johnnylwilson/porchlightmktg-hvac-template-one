import { site, primaryOffice } from '../config/site';

/** Fill {city}, {region}, {company}, {phone} placeholders in content strings with client data. */
export function fill(text: string, ctx: { city?: string; region?: string } = {}): string {
  const values: Record<string, string> = {
    city: ctx.city ?? primaryOffice.city,
    region: ctx.region ?? primaryOffice.region,
    company: site.name,
    phone: site.phone.display,
  };
  return text.replace(/\{(city|region|company|phone)\}/g, (_m, key: string) => values[key]);
}
