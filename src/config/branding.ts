/**
 * BRANDING — colors and fonts per client. Values become CSS custom properties that
 * override the defaults in src/styles/global.css. Leave a value out to keep the default.
 */
export const branding = {
  fonts: {
    /** Google Fonts stylesheet URL. Set to '' to self-host or use system fonts. */
    googleFontsHref:
      'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap',
    heading: '"Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif',
    body: '"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  colors: {
    '--color-navy-900': '#0B2F4E', // dark brand surface (heroes, footer)
    '--color-navy-800': '#0D3B62',
    '--color-blue-700': '#0E4A7E', // primary brand color (buttons, links)
    '--color-blue-600': '#1A5D96',
    '--color-blue-100': '#E4EDF5',
    '--color-accent': '#BFE35A', // accent (highlights, primary CTA on dark)
    '--color-accent-strong': '#A9D13A',
  } as Record<string, string>,
  themeColor: '#0B2F4E',
};

export function brandingCss(): string {
  const vars = Object.entries(branding.colors).map(([k, v]) => `${k}:${v}`);
  vars.push(`--font-heading:${branding.fonts.heading}`, `--font-body:${branding.fonts.body}`);
  return `:root{${vars.join(';')}}`;
}
