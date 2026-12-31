import { VIKASA_CONFIG } from '@/lib/constants';

export const PRODUCTION_URL = 'https://www.vikasaservices.in';

export function getSiteUrl(): string {
  if (isPreviewDeployment()) {
    return PRODUCTION_URL;
  }
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl && !envUrl.includes('vercel.app')) {
    const normalized = envUrl.replace(/\/+$/, '');
    if (normalized === 'https://vikasaservices.in') {
      return PRODUCTION_URL;
    }
    return normalized;
  }
  return PRODUCTION_URL;
}

export function isPreviewDeployment(): boolean {
  if (process.env.VERCEL_ENV === 'preview') {
    return true;
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (
    process.env.VERCEL_ENV &&
    process.env.VERCEL_ENV !== 'production' &&
    Boolean(vercelUrl)
  ) {
    return true;
  }
  return false;
}

export function absoluteUrl(path = '/'): string {
  const base = getSiteUrl();
  if (!path || path === '/') {
    return base;
  }
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export const SEO_BRAND = {
  legalName: 'Vikasa Services & Interiors',
  shortName: 'Vikasa Services',
  tagline: 'Interior Design, Plywood Craftsmanship & Home Services in Erode',
  domain: VIKASA_CONFIG.domain,
  url: PRODUCTION_URL,
  businessId: `${PRODUCTION_URL}/#business`,
  websiteId: `${PRODUCTION_URL}/#website`,
  email: 'contact@vikasaservices.in',
  phoneE164: '+919865652420',
  phoneDisplay: VIKASA_CONFIG.phoneDisplay,
  whatsappUrl: VIKASA_CONFIG.whatsappUrl,
  telUrl: VIKASA_CONFIG.telUrl,
  logoPath: VIKASA_CONFIG.logoPath,
  ogImagePath: '/og/vikasa-og.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Vikasa Services & Interiors — Interior Design & Home Services in Erode, Tamil Nadu',
  address: {
    streetAddress: VIKASA_CONFIG.address.street,
    addressLocality: VIKASA_CONFIG.address.city,
    addressRegion: VIKASA_CONFIG.address.state,
    postalCode: VIKASA_CONFIG.address.postalCode,
    addressCountry: VIKASA_CONFIG.address.country,
  },
  geo: {
    latitude: VIKASA_CONFIG.coordinates.lat,
    longitude: VIKASA_CONFIG.coordinates.lon,
  },
  openingHoursDisplay: 'Mon – Sat: 9:00 AM – 8:00 PM (Sun By Appointment)',
  localServiceAreas: [
    'Erode',
    'Perundurai',
    'Thindal',
    'Bhavani',
    'Gobichettipalayam',
    'Chithode',
    'Modakkurichi',
    'Veerappanchatram',
    'Surampatti',
    'Solar',
    'Komarapalayam',
  ],
  extendedInteriorAreas: ['Coimbatore', 'Salem', 'Tiruppur', 'Namakkal'],
} as const;

export const SERVICE_CATEGORY_KEYWORDS = [
  'Interior Design',
  'Carpentry & Plywood Work',
  'Painting & Wall Finish',
  'Electrical & Lighting',
  'Plumbing',
  'AC & Appliances',
  'Deep Cleaning',
  'Other Services',
] as const;

export const PAGE_LAST_MODIFIED = {
  home: '2026-12-31',
  servicesHub: '2026-12-31',
  request: '2026-12-31',
  workerRegister: '2026-12-31',
  privacy: '2026-11-01',
} as const;
