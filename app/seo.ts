import type { Metadata, Viewport } from 'next';
import { CONTACT, COMPANY } from './siteConfig';

/* ------------------------------------------------------------------
   Central SEO settings. Edit the values here and every page updates.
   ------------------------------------------------------------------ */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || `https://${COMPANY.website}`
).replace(/\/$/, '');
export const SITE_NAME = 'Agnik Tech Solutions';
export const TAGLINE = 'Innovate. Create. Secure.';

export const HOME_TITLE = `${SITE_NAME} | Website Development & SEO for Shops, Businesses & Companies`;
export const DEFAULT_DESCRIPTION =
  'Agnik Tech Solutions (അഗ്നി ടെക് സൊല്യൂഷൻസ്) builds fast, mobile-friendly websites, online stores, booking portals, and SEO-ready web solutions for shops, companies, and businesses in Alappuzha, Kerala, India, and worldwide.';

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} - ${TAGLINE}`,
};

const RAW_KEYWORDS: string[] = [
  // --- 1. Brand & Core Website + SEO Identity ---
  'Agnik Tech Solutions',
  'Agnik Tech Solutions Alappuzha',
  'Agnik Tech Solutions Kerala',
  'Agnik Tech Solutions India',
  'Agnik Tech Solutions Alleppey',
  'Agnik Tech',
  'Agnik Tech Alappuzha',
  'Agnik Tech Kerala',
  'Agnik Tech India',
  'Agnik Tech Alleppey',
  'Agnik Web Solutions',
  'Agnik Digital',
  'Website Development Company',
  'Website Design Company',
  'Web Development Agency',
  'Website Developer Near Me',
  'Web Design Near Me',
  'Best Web Developer in Alappuzha',
  'Website Developer in Alappuzha',
  'Web Design Alappuzha',
  'Website Developer Kerala',
  'Web Development Agency Kerala',
  'Website Development India',
  'International Web Development',
  'Custom Website Design',
  'Custom Website Development',
  'Business Website Development',
  'Company Website Design',
  'Corporate Website Design Kerala',
  'Shop Website Development',
  'Website for Shops and Businesses',
  'Small Business Website Alappuzha',
  'Affordable Website Design Alappuzha',
  'SEO Services Kerala',
  'SEO Company in Alappuzha',
  'Website with SEO',
  'SEO Friendly Website Development',
  'Technical SEO Services',
  'Local SEO Services Alappuzha',
  'Google Ranking Optimization',
  'അഗ്നി ടെക് സൊല്യൂഷൻസ്',
  'അഗ്നി ടെക്',
  'അഗ്നി ടെക് ആലപ്പുഴ',
  'വെബ്സൈറ്റ് നിർമ്മാണം ആലപ്പുഴ',
  'ആലപ്പുഴ വെബ് ഡെവലപ്പർ',
  'ബിസിനസ്സ് വെബ്‌സൈറ്റ് ഉണ്ടാക്കാൻ',
  'കടകൾക്ക് വെബ്സൈറ്റ് നിർമ്മാണം',
  'ഓൺലൈൻ ഷോപ്പ് നിർമ്മിക്കാൻ ആലപ്പുഴ',
  'ഇ കൊമേഴ്സ് വെബ്സൈറ്റ് കേരളം',
  'എസ് ഇ ഒ സർവ്വീസ് കേരളം',
  'വെബ് ഡിസൈനിങ് സർവ്വീസ് ആലപ്പുഴ',

  // --- 2. Website Types, E-Commerce, Booking & Portals ---
  'E-Commerce Website Developer',
  'Online Store Development',
  'Online Store Development Alappuzha',
  'E-Commerce Solutions Kerala',
  'Custom Shopping Cart Development',
  'Product Catalog Website for Shops',
  'Digital Catalog For Shops',
  'WhatsApp Ordering Website',
  'Retail Shop Website Kerala',
  'Textile Shop Website Kerala',
  'Boutique Online Store Design',
  'Jewellery Shop Website & Catalog',
  'Electronics Store E-Commerce',
  'Bakery Online Order Website',
  'Supermarket Online Ordering Website',
  'Grocery Store Website Kerala',
  'Houseboat Booking Website Alappuzha',
  'Houseboat Portal Development Kerala',
  'Alleppey Houseboat Booking Website',
  'Resort Website Design Alappuzha',
  'Homestay Booking Website Kerala',
  'Hotel Direct Booking Website',
  'Clinic Website Design Kerala',
  'Doctor Appointment Website',
  'School & College Website Kerala',
  'Landing Page Design Services',
  'High Converting Landing Pages',
  'Portfolio Website Developer',
  'Service Business Website Design',
  'Responsive Web Design',
  'Mobile Friendly Website Development',
  'Fast Loading Websites',
  'Website Redesign Services',
  'Website Maintenance Services Alappuzha',
  'Domain SSL & Hosting Setup',

  // --- 3. Tech Stack & Engineering ---
  'Next.js Website Development',
  'Next.js Developer Kerala',
  'Next.js App Router Experts',
  'React JS Website Development',
  'React JS Developer Alappuzha',
  'TypeScript Web Development',
  'JavaScript Web Developers',
  'Node.js Web Development',
  'Express.js API Development',
  'MongoDB Database Development',
  'PostgreSQL Database Design',
  'Material UI Web Development',
  'Full Stack Web Development Kerala',
  'Payment Gateway Integration India',
  'Razorpay Integration Developer',
  'WhatsApp Business API Integration',
  'Google Search Console Setup',
  'Google Analytics 4 Integration',
  'Schema Markup Implementation',
  'Core Web Vitals Optimization',
  'Vercel Deployment & DNS Setup',

  // --- 4. Locations (Alappuzha, Kerala, India & Global) ---
  'Web Developer Ambalapuzha',
  'Website Design Haripad',
  'Website Development Cherthala',
  'Web Developer Kuttanad',
  'Website Designer Chengannur',
  'Web Solutions Mavelikara',
  'Web Design Kayamkulam',
  'Web Development Kochi Kerala',
  'Website Design Ernakulam',
  'Web Development Trivandrum',
  'Web Solutions Kottayam',
  'Web Design Thrissur',
  'Web Development Kollam',
  'Web Design Pathanamthitta',
  'Freelance Web Developer Kerala',
  'Remote Web Development India',
  'Web Developer for UAE Businesses',
  'Web Developer for Gulf Clients',
  'Web Developer for International Clients',

  // --- 5. Additional Business & SEO Terms (up to 500 unique) ---
  'Web Engineering Studio',
  'Digital Presence for Shops',
  'Get Your Shop Online Kerala',
  'Business Growth Websites',
  'Lead Generation Websites',
  'Inquiry Form & WhatsApp Chat',
  'Mobile First Indexing Ready',
  'Clean URL Slug Architecture',
  'Dynamic Meta Tags Next.js',
  'OpenGraph Social Sharing Setup',
  'Structured Data JSON LD',
  'Canonical URL Configuration',
  'XML Sitemap & Robots SEO',
  'Page Load Speed Improvement',
  'Image Optimization Web Performance',
  'WebP Image Delivery',
  'SSL Certificate Setup Kerala',
  'Custom Domain Email Setup',
  'Zoho Mail Configuration',
  'Google Workspace Setup Help',
  'Google Maps Location Pinning',
  'Review & Testimonial Showcase',
  'FAQ Section Web Design',
  'Blog & Content CMS Setup',
  'Admin Dashboard Development',
  'Custom Web Applications',
  'Booking Calendar Integration',
  'Appointment Scheduling Website',
  'Service Packages & Pricing UI',
  'Brand Identity Web Alignment',
  'Dark & Light Mode Website',
  'Accessible Web Design',
  'Cross Browser Tested Websites',
  'Global Remote Web Partner',
];

function buildUniqueKeywords(items: string[], targetCount: number): string[] {
  const seen = new Set<string>();
  const unique: string[] = [];

  for (const raw of items) {
    const cleaned = raw.trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(cleaned);
    }
    if (unique.length === targetCount) {
      break;
    }
  }

  return unique;
}

export const SEO_KEYWORDS: string[] = buildUniqueKeywords(RAW_KEYWORDS, 500);

/* Used once, in the root layout */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    locale: 'en_IN',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: { telephone: false },
  verification: {
    google: 'mqB979sv_k8_-NXfTwPx5qHCzzeNiY8s0xGJqNnngjM',
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'black-translucent',
  },
};

export const rootViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A192F',
};

/* Used by every inner page layout */
export function pageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = `${SITE_URL}${normalizedPath === '/' ? '' : normalizedPath}`;
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: normalizedPath },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: pageUrl,
      locale: 'en_IN',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/* Structured data (JSON-LD) for Local & Global SEO and brand authority */
export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: [
        'Agnik',
        'Agnik Tech',
        'Agnik Tech Solutions Alappuzha',
        'Agnik Tech Solutions Kerala',
        'അഗ്നി ടെക് സൊല്യൂഷൻസ്',
        'അഗ്നി ടെക്',
      ],
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/og-image.png`,
      slogan: TAGLINE,
      description: DEFAULT_DESCRIPTION,
      serviceType: [
        'Website Development',
        'Business & Shop Websites',
        'E-Commerce Website Development',
        'Search Engine Optimization (SEO)',
        'Booking & Web Portals',
      ],
      priceRange: '₹3,999+',
      areaServed: [
        { '@type': 'City', name: 'Alappuzha' },
        { '@type': 'AdministrativeArea', name: 'Kerala' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Stadium Ward, Opposite Alleppey Gym',
        addressLocality: 'Alappuzha',
        addressRegion: 'Kerala',
        postalCode: '688001',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '9.4981',
        longitude: '76.3388',
      },
      telephone: CONTACT.phone,
      email: CONTACT.email,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: CONTACT.phone,
        email: CONTACT.email,
        contactType: 'customer support',
        areaServed: ['IN', 'AE', 'US', 'GB'],
        availableLanguage: ['English', 'Malayalam'],
      },
      sameAs: [
        'https://github.com/akhilrameshk',
        'https://portfolio.akhilrameshk.vercel.app/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
  ],
};