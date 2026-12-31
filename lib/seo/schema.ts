import { SEO_BRAND, absoluteUrl } from '@/lib/seo/config';
import type { ServicePageData } from '@/lib/seo/services';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildLocalBusinessSchema() {
  return {
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': SEO_BRAND.businessId,
    name: SEO_BRAND.legalName,
    alternateName: ['Vikasa Services', 'Vikasa Interiors', SEO_BRAND.domain],
    url: SEO_BRAND.url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SEO_BRAND.logoPath),
      width: 512,
      height: 512,
    },
    image: [
      absoluteUrl('/showcase/modular_kitchen_erode.webp'),
      absoluteUrl('/showcase/custom_wardrobe_erode.webp'),
      absoluteUrl('/showcase/living_room_erode.webp'),
    ],
    telephone: SEO_BRAND.phoneE164,
    email: SEO_BRAND.email,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Bank Transfer',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SEO_BRAND.phoneE164,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil'],
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SEO_BRAND.address.streetAddress,
      addressLocality: SEO_BRAND.address.addressLocality,
      addressRegion: SEO_BRAND.address.addressRegion,
      postalCode: SEO_BRAND.address.postalCode,
      addressCountry: SEO_BRAND.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SEO_BRAND.geo.latitude,
      longitude: SEO_BRAND.geo.longitude,
    },
    areaServed: [
      ...SEO_BRAND.localServiceAreas.map((name) => ({ '@type': 'City', name })),
      ...SEO_BRAND.extendedInteriorAreas.map((name) => ({ '@type': 'City', name })),
      { '@type': 'AdministrativeArea', name: 'Erode District' },
      { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '20:00',
      },
    ],
    knowsAbout: [
      'Interior Design',
      'Carpentry & Plywood Work',
      'Painting & Wall Finish',
      'Electrical & Lighting',
      'Plumbing',
      'AC & Appliances',
      'Deep Cleaning',
      'Other Services',
      'Modular Kitchen Design',
      'Turnkey Interior Design',
      'Custom Plywood Wardrobes',
      'Living Room TV Entertainment Units',
      'False Ceiling Design',
      'IS:710 Marine Grade Plywood',
      'Carpentry & Woodwork',
      'Residential Electrical Repairs',
      'Plumbing & Leak Repair',
      'Interior & Exterior Wall Painting',
      'AC Service & Maintenance',
      'Washing Machine Repair',
      'Home Deep Cleaning',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Vikasa Services & Interior Solutions',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Turnkey Interior Design',
            url: absoluteUrl('/services/interior-design'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Modular Kitchen Design & Installation',
            url: absoluteUrl('/services/modular-kitchen'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Plywood Wardrobes',
            url: absoluteUrl('/services/custom-wardrobes'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'TV Unit Design & Wall Paneling',
            url: absoluteUrl('/services/tv-unit-design'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'False Ceiling Design & Lighting',
            url: absoluteUrl('/services/false-ceiling'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Carpentry & Woodwork Services',
            url: absoluteUrl('/services/carpentry'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Plywood Work',
            url: absoluteUrl('/services/plywood-work'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Electrical & Lighting Services',
            url: absoluteUrl('/services/electrical'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Plumbing & Pipe Repair Services',
            url: absoluteUrl('/services/plumbing'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Interior & Exterior Painting',
            url: absoluteUrl('/services/painting'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AC Service & Repair',
            url: absoluteUrl('/services/ac-service'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Washing Machine Repair',
            url: absoluteUrl('/services/washing-machine-repair'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Home Deep Cleaning Services',
            category: 'Deep Cleaning',
            url: absoluteUrl('/services/cleaning'),
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Other Services',
            category: 'Other Services',
            description:
              'Custom or unlisted home service requests in Erode confirmed directly by our operations coordinator.',
            url: absoluteUrl('/request?cat=other'),
          },
        },
      ],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': SEO_BRAND.websiteId,
    url: SEO_BRAND.url,
    name: SEO_BRAND.shortName,
    alternateName: SEO_BRAND.legalName,
    inLanguage: 'en-IN',
    publisher: {
      '@id': SEO_BRAND.businessId,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildHomepageGraph(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildLocalBusinessSchema(),
      buildWebSiteSchema(),
      {
        '@type': 'WebPage',
        '@id': `${SEO_BRAND.url}/#webpage`,
        url: SEO_BRAND.url,
        name: 'Interior Designers & Home Services in Erode | Vikasa',
        isPartOf: { '@id': SEO_BRAND.websiteId },
        about: { '@id': SEO_BRAND.businessId },
        inLanguage: 'en-IN',
      },
      buildFaqSchema(faqs),
    ],
  };
}

export function buildServicesHubGraph(services: ServicePageData[]) {
  const hubUrl = absoluteUrl('/services');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${hubUrl}#webpage`,
        url: hubUrl,
        name: 'Interior Design & Home Services in Erode',
        description:
          'Explore all turnkey interior design, plywood woodwork, and verified home repair services offered by Vikasa Services & Interiors in Erode and Tamil Nadu.',
        isPartOf: { '@id': SEO_BRAND.websiteId },
        about: { '@id': SEO_BRAND.businessId },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'ItemList',
        itemListElement: services.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: service.name,
          url: absoluteUrl(`/services/${service.slug}`),
        })),
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
    ],
  };
}

export function buildServiceDetailGraph(service: ServicePageData) {
  const pageUrl = absoluteUrl(`/services/${service.slug}`);
  const areas = service.extendedCoverage
    ? [...SEO_BRAND.localServiceAreas, ...SEO_BRAND.extendedInteriorAreas]
    : [...SEO_BRAND.localServiceAreas];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.seoTitle,
        description: service.metaDescription,
        isPartOf: { '@id': SEO_BRAND.websiteId },
        about: { '@id': `${pageUrl}#service` },
        inLanguage: 'en-IN',
        dateModified: service.lastModified,
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: service.name,
        serviceType: service.serviceType,
        category: service.serviceCategory,
        description: service.metaDescription,
        url: pageUrl,
        provider: { '@id': SEO_BRAND.businessId },
        areaServed: areas.map((name) => ({ '@type': 'City', name })),
        ...(service.image
          ? {
              image: {
                '@type': 'ImageObject',
                url: absoluteUrl(service.image.src),
                caption: service.image.alt,
              },
            }
          : {}),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.name} Offerings`,
          itemListElement: service.offerings.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              description: item.description,
            },
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: service.shortName, path: `/services/${service.slug}` },
      ]),
      buildFaqSchema(service.faqs),
    ],
  };
}

export function buildBreadcrumbOnlyGraph(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    ...buildBreadcrumbSchema(items),
  };
}
