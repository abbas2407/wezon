/** Edit this file to change brand, contacts, colours and map coverage. */
export const brand = {
  name: 'we.zon',
  tagline: 'Your vision, our zone',
  description: 'We build digital experiences, intelligent systems and technology solutions that help businesses grow.',
  email: 'hello@wezon.in',
  /** Leave empty until real. Digits only, with country code, e.g. 919876543210 */
  whatsapp: '',
  /** Leave empty until real, e.g. +91 98765 43210 */
  phone: '',
  location: 'Hyderabad, India',
  /** Add your real profile URLs. Empty entries are hidden. */
  social: [
    { label: 'LinkedIn', href: '' },
    { label: 'Instagram', href: '' },
    { label: 'X', href: '' },
  ],
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? '',
}

/** Keep in sync with the CSS variables in styles/base.css */
export const palette = {
  accent: '#4D7CFF',
  accentSoft: '#9DB7FF',
  accentDeep: '#2C4FC4',
  white: '#F0F0F0',
  coral: '#FF7A59',
}

export const coverage = {
  hq: { name: 'Hyderabad HQ', lat: 17.385, lng: 78.487 },
  regions: [
    { name: 'Dubai', lat: 25.2, lng: 55.27 },
    { name: 'London', lat: 51.5, lng: -0.12 },
    { name: 'New York', lat: 40.71, lng: -74.0 },
    { name: 'Singapore', lat: 1.35, lng: 103.82 },
    { name: 'Sydney', lat: -33.87, lng: 151.21 },
    { name: 'Bengaluru', lat: 12.97, lng: 77.59 },
  ],
}
