import type { FaqItem } from '../data/faq';
import { site } from '../data/site';
import { absUrl } from './paths';

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbLd(origin: URL, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absUrl(origin, crumb.path),
    })),
  };
}

export function faqLd(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function websiteGraph(origin: URL) {
  const url = origin.href.endsWith('/') ? origin.href : `${origin.href}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${url}#website`,
        url,
        name: site.name,
        description: site.positioning,
        inLanguage: site.locale,
        publisher: { '@id': `${url}#organization` },
      },
      {
        '@type': 'Organization',
        '@id': `${url}#organization`,
        name: site.name,
        url,
        logo: {
          '@type': 'ImageObject',
          url: absUrl(origin, '/logo.png'),
        },
      },
    ],
  };
}

const amenity = (name: string) => ({
  '@type': 'LocationFeatureSpecification',
  name,
  value: true,
});

/** Lodging markup without ratings, price, phone, pets, or check-in times. */
export function lodgingLd(origin: URL, images: string[]) {
  const url = absUrl(origin, '/');
  return {
    '@context': 'https://schema.org',
    '@type': ['VacationRental', 'LodgingBusiness'],
    '@id': `${url}#lodging`,
    name: site.name,
    description:
      'A restored 1959 fire lookout cab near Fernwood, Idaho, with a wood-fired sauna, a wood stove, glass on every side, and dark skies. Sleeps two. Off-grid: outhouse, bring drinking water, no Wi-Fi.',
    url,
    image: images,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    numberOfRooms: 1,
    amenityFeature: [
      amenity('Wood stove'),
      amenity('Wood-fired sauna'),
      amenity('Mountain view'),
      amenity('Free parking'),
    ],
    containsPlace: {
      '@type': 'Accommodation',
      additionalType: 'EntirePlace',
      name: '1959 fire lookout cab',
      numberOfBedrooms: 1,
      floorSize: {
        '@type': 'QuantitativeValue',
        value: 196,
        unitCode: 'FTK',
      },
      occupancy: {
        '@type': 'QuantitativeValue',
        maxValue: 2,
        unitText: 'guests',
      },
      amenityFeature: [amenity('Wood stove'), amenity('Kitchen'), amenity('Deck')],
    },
  };
}

export function articleLd(origin: URL, opts: {
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
}) {
  const pageUrl = absUrl(origin, opts.path);
  const org = absUrl(origin, '/#organization');
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: pageUrl,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    image: opts.image,
    author: { '@type': 'Organization', name: site.name, url: absUrl(origin, '/') },
    publisher: {
      '@id': org,
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: absUrl(origin, '/logo.png') },
    },
    inLanguage: site.locale,
  };
}

export function imageGalleryLd(
  origin: URL,
  images: { url: string; caption: string; width: number; height: number }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Crystal Peak Lookout photos',
    url: absUrl(origin, '/gallery/'),
    image: images.map((image) => ({
      '@type': 'ImageObject',
      contentUrl: image.url,
      name: image.caption,
      caption: image.caption,
      width: image.width,
      height: image.height,
    })),
  };
}
