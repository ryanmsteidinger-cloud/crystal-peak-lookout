/**
 * Site-wide facts that are safe to publish.
 * The public URL and base path live in astro.config.mjs (`site`, `base`),
 * read from SITE and BASE. Do not put a street address, gate code, lock
 * code, phone number, or caretaker name here.
 */
import { absUrl } from '../lib/paths';

export { absUrl };
export const site = {
  name: 'Crystal Peak Lookout',
  locale: 'en-US',
  ogLocale: 'en_US',
  themeColor: '#1c2822',
  tagline: 'Climb up. Slow down.',
  positioning:
    'A restored 1959 fire lookout, about 25 feet up in the Idaho forest, with a wood-fired sauna below. Climb up, slow down.',
  /** Fernwood town, rounded to two decimals. Not the property entrance. */
  geo: {
    latitude: 47.11,
    longitude: -116.39,
  },
  address: {
    addressLocality: 'Fernwood',
    addressRegion: 'ID',
    postalCode: '83830',
    addressCountry: 'US',
  },
  ogImage: '/og/crystal-peak-lookout.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    'Crystal Peak Lookout badge on cream: a fire lookout tower, Fernwood, Idaho, established 1959',
  email: null as string | null,
  phone: null as string | null,
};

export const nav = [
  { href: '/the-lookout/', label: 'The Lookout' },
  { href: '/history/', label: 'History' },
  { href: '/seasons/', label: 'Seasons' },
  { href: '/getting-here/', label: 'Getting here' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/reviews/', label: 'Reviews' },
  { href: '/what-people-are-saying/', label: 'Seen & Said' },
] as const;
