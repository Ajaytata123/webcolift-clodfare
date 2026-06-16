export interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  logo: string;
  description: string;
  sameAs: string[];
  address: {
    '@type': string;
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
  };
  contactPoint: {
    '@type': string;
    contactType: string;
    email: string;
  };
}

export interface BreadcrumbSchema {
  '@context': string;
  '@type': string;
  itemListElement: Array<{
    '@type': string;
    position: number;
    name: string;
    item: string;
  }>;
}

export interface ArticleSchema {
  '@context': string;
  '@type': string;
  headline: string;
  description: string;
  image: string;
  url: string;
  datePublished: string;
  author: {
    '@type': string;
    name: string;
  };
  publisher: {
    '@type': string;
    name: string;
    logo: {
      '@type': string;
      url: string;
    };
  };
}

export interface LocalBusinessSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  telephone: string;
  email: string;
  address: {
    '@type': string;
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
    postalCode: string;
  };
  geo: {
    '@type': string;
    latitude: number;
    longitude: number;
  };
  image: string;
  description: string;
}

const PRODUCTION_DOMAIN = 'https://webcolift.com';

export const organizationSchema: OrganizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'webColift',
  url: PRODUCTION_DOMAIN,
  logo: `${PRODUCTION_DOMAIN}/images/Logo-webcolift.png`,
  description: 'Website Performance & CRO Agency. We audit your website, find exactly where visitors drop off, and implement the fixes.',
  sameAs: [
    'https://www.linkedin.com/company/webcolift',
    'https://twitter.com/webcolift',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Hyderabad',
    addressLocality: 'Hyderabad',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Service',
    email: 'contact@webcolift.com',
  },
};

export const localBusinessSchema: LocalBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'webColift',
  url: PRODUCTION_DOMAIN,
  telephone: '+91-XXXXXXXXXX',
  email: 'contact@webcolift.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Hyderabad',
    addressLocality: 'Hyderabad',
    addressCountry: 'IN',
    postalCode: '500000',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 17.3850,
    longitude: 78.4867,
  },
  image: `${PRODUCTION_DOMAIN}/images/Logo-webcolift.png`,
  description: 'Website Performance & CRO Agency specializing in Lighthouse optimization and conversion rate optimization.',
};

export const createBreadcrumbSchema = (items: Array<{ name: string; url: string }>): BreadcrumbSchema => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const createArticleSchema = (
  headline: string,
  description: string,
  image: string,
  url: string,
  datePublished: string = new Date().toISOString().split('T')[0]
): ArticleSchema => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  image,
  url,
  datePublished,
  author: {
    '@type': 'Organization',
    name: 'webColift',
  },
  publisher: {
    '@type': 'Organization',
    name: 'webColift',
    logo: {
      '@type': 'ImageObject',
      url: `${PRODUCTION_DOMAIN}/images/Logo-webcolift.png`,
    },
  },
});

export const createWebPageSchema = (
  headline: string,
  description: string,
  url: string,
  image?: string
) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  headline,
  description,
  url,
  ...(image && { image }),
  publisher: {
    '@type': 'Organization',
    name: 'webColift',
  },
});
