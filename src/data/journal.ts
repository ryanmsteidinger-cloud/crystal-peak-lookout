export interface JournalIdea {
  title: string;
  summary: string;
  href?: string;
  status: 'published' | 'planned';
}

/** The history page is the hub. Full essays stay off the site until they are written. */
export const journalIdeas: JournalIdea[] = [
  {
    title: 'What it’s really like to stay in a fire lookout',
    summary: 'A first-timer’s honest guide: stairs, stove, outhouse, and the quiet once you are up.',
    href: '/the-lookout/',
    status: 'published',
  },
  {
    title: 'The $1 fire lookout: how a 1959 Washington cab ended up in Idaho',
    summary: 'The documented move from Stranger Mountain to this ridge, with sources.',
    href: '/history/',
    status: 'published',
  },
  {
    title: 'How a fire lookout works',
    summary: 'Smoke, a fire finder, radio calls, and why the cab is glass on every side.',
    href: '/history/#how-a-historic-fire-lookout-worked',
    status: 'published',
  },
  {
    title: 'A winter night in a fire lookout',
    summary: 'Snow, a wood stove, a sauna, and access that depends on the weather.',
    href: '/seasons/#winter',
    status: 'published',
  },
  {
    title: 'Sauna and cold air in the forest',
    summary: 'How the wood-fired cedar sauna works and how to use it carefully.',
    href: '/sauna/',
    status: 'published',
  },
  {
    title: 'Stargazing in North Idaho',
    summary: 'Milky Way season, a dark deck, and what to do before you lose cell service.',
    href: '/stargazing/',
    status: 'published',
  },
  {
    title: 'Fire lookout rentals in Idaho: Forest Service lookouts and private lookouts',
    summary: 'How the two kinds of stays differ, and where to book each.',
    status: 'planned',
  },
  {
    title: 'The story of the Stranger Mountain lookouts, 1929 to 2008',
    summary: 'A Stevens County, Washington fire-tower history beyond this one cab.',
    status: 'planned',
  },
  {
    title: 'Huckleberry season in North Idaho',
    summary: 'When the berries ripen around the tower, and the best way to eat them.',
    status: 'planned',
  },
  {
    title: 'Ten things to do near Fernwood and St. Maries',
    summary: 'The St. Joe River, Heyburn State Park, and the Trail of the Coeur d’Alenes. Each stop will be checked before it is published.',
    status: 'planned',
  },
  {
    title: 'Packing list for an off-grid cabin weekend',
    summary: 'Water, layers, a headlamp, and the things that are easy to forget.',
    href: '/the-lookout/#what-to-bring',
    status: 'published',
  },
  {
    title: 'Fire lookouts you can stay in around Idaho, Washington, and Montana',
    summary: 'A roundup that links out to the official listings.',
    status: 'planned',
  },
  {
    title: 'Leave No Trace at an off-grid cabin',
    summary: 'Outhouse, water, fire, and wildlife etiquette.',
    status: 'planned',
  },
  {
    title: 'Wood stove 101 for first-time guests',
    summary: 'A small stove, dry wood, and why you never leave it alone.',
    status: 'planned',
  },
];
