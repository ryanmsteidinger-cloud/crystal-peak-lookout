import type { ImageMetadata } from 'astro';
import altText from './alt-text.json';

const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', {
  eager: true,
});

export type PhotoUsage = 'public' | 'unconfirmed' | 'model-release';

export interface Photo {
  id: string;
  src: ImageMetadata;
  alt: string;
  category: string;
  usage: PhotoUsage;
  /** Long edge is 1280px or under. Fine in a column. Not a full-bleed hero. */
  limited: boolean;
  note?: string;
}

const SNOWCAT_NOTE =
  'Earlier-season photo of a tracked snow vehicle. Winter access is not confirmed, and a ride is not included with a stay.';

const FIREPIT_NOTE =
  'Earlier photo. Recent guest reports say this deck fire pit was removed, so it is not listed as a current amenity.';

const meta: Record<string, { category: string; usage?: PhotoUsage; note?: string }> = {
  'crystal-peak-fire-lookout-tower-snowy-forest-winter': { category: 'Tower' },
  'crystal-peak-fire-lookout-tower-snow-laden-trees-portrait': { category: 'Tower' },
  'crystal-peak-fire-tower-rental-winter-wide-portrait': { category: 'Tower' },
  'crystal-peak-lookout-snowshoe-approach-fire-tower': { category: 'Tower' },
  'crystal-peak-fire-tower-steel-legs-detail': {
    category: 'Tower',
    usage: 'model-release',
    note: 'A person is visible on the deck. Held until a model release is confirmed.',
  },
  'crystal-peak-fire-lookout-summer-forest-tower': { category: 'Tower' },
  'crystal-peak-fire-lookout-wildflower-meadow-summer': { category: 'Tower' },
  'crystal-peak-lookout-wraparound-deck-snow': { category: 'Deck', usage: 'model-release' },
  'crystal-peak-fire-lookout-deck-railing-winter-view': { category: 'Deck', usage: 'model-release' },
  'crystal-peak-lookout-deck-golden-hour-forest-view': { category: 'Deck' },
  'crystal-peak-fire-lookout-sunset-deck-view': { category: 'Deck' },
  'crystal-peak-fire-tower-stairs-climb': { category: 'Tower' },
  'crystal-peak-lookout-winter-sunset-ridgeline': { category: 'Deck' },
  'crystal-peak-fire-lookout-interior-wood-stove-windows': { category: 'Interior' },
  'crystal-peak-lookout-interior-wood-stove-firewood-storage': {
    category: 'Interior',
    usage: 'model-release',
  },
  'crystal-peak-lookout-bed-striped-blanket-windows': { category: 'Interior' },
  'crystal-peak-lookout-bed-summer-light-forest-views': { category: 'Interior' },
  'crystal-peak-fire-lookout-cab-stove-kitchen-summer': { category: 'Interior' },
  'crystal-peak-lookout-kitchen-window-chemex-cocoa-tea': { category: 'Details' },
  'crystal-peak-lookout-pour-over-coffee-mountain-morning': { category: 'Details' },
  'crystal-peak-lookout-fireplace-embers-foil-dinner': { category: 'Details' },
  'crystal-peak-fire-lookout-glowing-at-night': { category: 'Night' },
  'crystal-peak-fire-lookout-milky-way-stargazing': { category: 'Night' },
  'crystal-peak-lookout-milky-way-over-pines': { category: 'Night' },
  'crystal-peak-wood-fired-cedar-sauna-interior': { category: 'Sauna' },
  'crystal-peak-cedar-sauna-stove-doorway': { category: 'Sauna' },
  'crystal-peak-sauna-cabin-forest-sunbeam': { category: 'Sauna' },
  'crystal-peak-sauna-cedar-wall-salt-lamps-thermometer': { category: 'Sauna' },
  'crystal-peak-fire-pit-adirondack-chairs-deck': {
    category: 'Sauna',
    usage: 'unconfirmed',
    note: FIREPIT_NOTE,
  },
  'crystal-peak-lookout-winter-snowcat-access': {
    category: 'Winter access',
    usage: 'unconfirmed',
    note: SNOWCAT_NOTE,
  },
  'crystal-peak-snowcat-trail-snowy-road': {
    category: 'Winter access',
    usage: 'unconfirmed',
    note: SNOWCAT_NOTE,
  },
  'crystal-peak-log-outhouse-snow-winter': { category: 'Off-grid' },
  'crystal-peak-log-outhouse-forest-path': { category: 'Off-grid' },
  'crystal-peak-huckleberries-enamel-mug-woodpile': { category: 'Details' },
  'crystal-peak-lookout-reading-nook-books-windows': { category: 'Interior' },
  'crystal-peak-snowcat-cozy-plaid-blanket-winter-ride': {
    category: 'Winter access',
    usage: 'model-release',
    note: SNOWCAT_NOTE,
  },
  'crystal-peak-couple-lookout-bed-mountain-getaway': {
    category: 'Interior',
    usage: 'model-release',
  },
  'crystal-peak-lookout-guest-relaxing-bed-snowy-windows': {
    category: 'Interior',
    usage: 'model-release',
    note: 'A guest is identifiable. Used on the homepage afternoon card only, until a model release is confirmed.',
  },
};

const alts = altText as Record<string, string>;

function build(): Photo[] {
  return Object.entries(modules).map(([path, mod]) => {
    const id = path.split('/').pop()!.replace(/\.jpg$/, '');
    const info = meta[id];
    if (!info) throw new Error(`Missing photo meta for ${id}`);
    const alt = alts[id];
    if (!alt) throw new Error(`Missing alt text for ${id}`);
    const src = mod.default;
    const longEdge = Math.max(src.width, src.height);
    return {
      id,
      src,
      alt,
      category: info.category,
      usage: info.usage ?? 'public',
      limited: longEdge <= 1280,
      note: info.note,
    };
  });
}

const order = [
  'crystal-peak-fire-lookout-tower-snowy-forest-winter',
  'crystal-peak-fire-lookout-tower-snow-laden-trees-portrait',
  'crystal-peak-fire-tower-rental-winter-wide-portrait',
  'crystal-peak-fire-lookout-summer-forest-tower',
  'crystal-peak-fire-lookout-wildflower-meadow-summer',
  'crystal-peak-fire-tower-steel-legs-detail',
  'crystal-peak-fire-tower-stairs-climb',
  'crystal-peak-lookout-snowshoe-approach-fire-tower',
  'crystal-peak-lookout-winter-sunset-ridgeline',
  'crystal-peak-lookout-deck-golden-hour-forest-view',
  'crystal-peak-fire-lookout-sunset-deck-view',
  'crystal-peak-lookout-wraparound-deck-snow',
  'crystal-peak-fire-lookout-deck-railing-winter-view',
  'crystal-peak-fire-lookout-interior-wood-stove-windows',
  'crystal-peak-lookout-bed-striped-blanket-windows',
  'crystal-peak-lookout-bed-summer-light-forest-views',
  'crystal-peak-fire-lookout-cab-stove-kitchen-summer',
  'crystal-peak-lookout-interior-wood-stove-firewood-storage',
  'crystal-peak-lookout-reading-nook-books-windows',
  'crystal-peak-lookout-kitchen-window-chemex-cocoa-tea',
  'crystal-peak-lookout-pour-over-coffee-mountain-morning',
  'crystal-peak-lookout-fireplace-embers-foil-dinner',
  'crystal-peak-couple-lookout-bed-mountain-getaway',
  'crystal-peak-lookout-guest-relaxing-bed-snowy-windows',
  'crystal-peak-sauna-cabin-forest-sunbeam',
  'crystal-peak-wood-fired-cedar-sauna-interior',
  'crystal-peak-cedar-sauna-stove-doorway',
  'crystal-peak-sauna-cedar-wall-salt-lamps-thermometer',
  'crystal-peak-fire-pit-adirondack-chairs-deck',
  'crystal-peak-fire-lookout-glowing-at-night',
  'crystal-peak-fire-lookout-milky-way-stargazing',
  'crystal-peak-lookout-milky-way-over-pines',
  'crystal-peak-huckleberries-enamel-mug-woodpile',
  'crystal-peak-log-outhouse-forest-path',
  'crystal-peak-log-outhouse-snow-winter',
  'crystal-peak-lookout-winter-snowcat-access',
  'crystal-peak-snowcat-trail-snowy-road',
  'crystal-peak-snowcat-cozy-plaid-blanket-winter-ride',
];

export const allPhotos: Photo[] = build().sort((a, b) => {
  const ai = order.indexOf(a.id);
  const bi = order.indexOf(b.id);
  return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
});

const byId = new Map(allPhotos.map((photo) => [photo.id, photo]));

export function photo(id: string): Photo {
  const found = byId.get(id);
  if (!found) throw new Error(`Unknown photo ${id}`);
  return found;
}

export function photosByUsage(usage: PhotoUsage): Photo[] {
  return allPhotos.filter((item) => item.usage === usage);
}

/** Widths for srcset. Never request a file wider than the source. */
export function widthsFor(image: ImageMetadata): number[] {
  const candidates = [480, 800, 1200, 1600, 2400];
  const widths = candidates.filter((width) => width < image.width);
  widths.push(image.width);
  return [...new Set(widths)].sort((a, b) => a - b);
}
