/**
 * SEO Meta Tags Configuration
 * Centralized metadata for all pages
 */

export const PRODUCTION_DOMAIN = 'https://webcolift.com';

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  canonical?: string;
}

export const getAbsoluteUrl = (path: string): string => {
  if (path.startsWith('http')) return path;
  return `${PRODUCTION_DOMAIN}${path}`;
};

export const seoConfig: Record<string, PageMeta> = {
  home: {
    title: 'webColift — Website Performance & CRO Agency',
    description: 'We audit your website, find exactly where visitors drop off, and implement the fixes. Most clients recover 15–30% more revenue from existing traffic.',
    keywords: 'website performance, conversion rate optimization, web audit, Lighthouse optimization, Core Web Vitals',
    ogTitle: 'webColift — Website Performance & CRO Agency',
    ogDescription: 'We audit your website, find exactly where visitors drop off, and implement the fixes. Most clients recover 15–30% more revenue from existing traffic.',
    ogImage: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1200,f_auto,q_auto/v1781499474/Webcolift_Hero_image_al7k3j.jpg',
    ogUrl: 'https://webcolift.com/',
    twitterCard: 'summary_large_image',
    twitterTitle: 'webColift — Website Performance & CRO Agency',
    twitterDescription: 'We audit your website, find exactly where visitors drop off, and implement the fixes.',
    twitterImage: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1200,f_auto,q_auto/v1781499474/Webcolift_Hero_image_al7k3j.jpg',
    canonical: 'https://webcolift.com/',
  },
  about: {
    title: 'About webColift — Web Performance Experts',
    description: 'Learn about our mission to help businesses recover lost revenue through website optimization and data-driven improvements.',
    keywords: 'about webColift, web performance team, CRO experts, website optimization agency',
    ogTitle: 'About webColift — Web Performance Experts',
    ogDescription: 'Learn about our mission to help businesses recover lost revenue through website optimization.',
    ogUrl: 'https://webcolift.com/about',
    canonical: 'https://webcolift.com/about',
  },
  services: {
    title: 'Services — Website Optimization & Web Design | webColift',
    description: 'Performance audits, Core Web Vitals optimization, image compression, custom web design, and CMS integration. We fix slow sites and boost conversions.',
    keywords: 'website optimization services, performance audit, Core Web Vitals, web design, CMS integration, website optimization',
    ogTitle: 'Services — Website Optimization & Web Design | webColift',
    ogDescription: 'Performance audits, Core Web Vitals optimization, image compression, custom web design, and CMS integration.',
    ogUrl: 'https://webcolift.com/services',
    canonical: 'https://webcolift.com/services',
  },
  portfolio: {
    title: 'Portfolio — Case Studies & Web Performance Results | webColift',
    description: 'See how we helped agencies, healthcare platforms, farms, and rental companies improve performance, conversions, and revenue. Real results from real clients.',
    keywords: 'web design portfolio, case studies, performance optimization results, conversion rate case studies, website redesign portfolio',
    ogTitle: 'Portfolio — Case Studies & Web Performance Results | webColift',
    ogDescription: 'See how we helped businesses improve performance, conversions, and revenue. Real results from real clients.',
    ogUrl: 'https://webcolift.com/portfolio',
    canonical: 'https://webcolift.com/portfolio',
  },
  'case-study-cds': {
    title: 'CDS Digital Solutions Case Study — Agency Website Redesign | webColift',
    description: 'How we redesigned CDS Digital Solutions website, achieving 99 Lighthouse score, sub-2s load times, and modern design system. Performance optimization case study.',
    keywords: 'agency website redesign, web redesign case study, Lighthouse optimization, website performance, 99 Lighthouse score',
    ogTitle: 'CDS Digital Solutions Case Study — Agency Website Redesign',
    ogDescription: 'Performance: 60 → 99 Lighthouse | Load Time: <2s | Digital Agency Website Redesign',
    ogImage: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1200,f_auto,q_auto/v1781498140/CDS_.._f6sumx.png',
    ogUrl: 'https://webcolift.com/case-study/cds-digital',
    twitterCard: 'summary_large_image',
    canonical: 'https://webcolift.com/case-study/cds-digital',
  },
  'case-study-panakeia': {
    title: 'Panakeia Healthcare Platform Case Study — WCAG Accessibility | webColift',
    description: 'Healthcare platform audit achieving WCAG AA compliance, 100% mobile ready, and improved performance. Accessibility-first redesign case study.',
    keywords: 'healthcare website optimization, WCAG accessibility, HIPAA compliance, healthcare web design, accessibility audit',
    ogTitle: 'Panakeia Healthcare Platform Case Study — WCAG Accessibility',
    ogDescription: 'WCAG AA Compliance | 100% Mobile Ready | 52 → 99 Performance Lift',
    ogImage: 'https://res.cloudinary.com/dvqdk3dqt/image/upload/c_limit,w_1200,f_auto,q_auto/v1781498140/Panakeia.web_vhgy2f.png',
    ogUrl: 'https://webcolift.com/case-study/panakeia',
    twitterCard: 'summary_large_image',
    canonical: 'https://webcolift.com/case-study/panakeia',
  },
  'case-study-rajanna': {
    title: 'Rajanna Agri Farms Case Study — Local SEO & Website Build | webColift',
    description: 'Built agricultural website from scratch with rustic design and local SEO optimization. Dairy farm achieved 45→95 performance improvement and 15-point SEO ranking lift.',
    keywords: 'local SEO case study, website build, agricultural website, small business website, local SEO optimization',
    ogTitle: 'Rajanna Agri Farms Case Study — Local SEO & Website Build',
    ogDescription: 'Performance: 45 → 95 | SEO Ranking: ↑15 | Built from Scratch',
    ogUrl: 'https://webcolift.com/case-study/rajanna-agri',
    canonical: 'https://webcolift.com/case-study/rajanna-agri',
  },
  'case-study-homelyrent': {
    title: 'HomelyRent Case Study — Conversion Optimization | webColift',
    description: 'Rental platform conversion optimization: +40% inquiry lift, 75% abandonment reduction, 55→97 performance. Hyderabad-based real estate platform.',
    keywords: 'conversion rate optimization, rental platform, CRO case study, conversion optimization case study, abandonment reduction',
    ogTitle: 'HomelyRent Case Study — Conversion Optimization',
    ogDescription: 'Conversion Lift: +40% | Performance: 55 → 97 | Inquiries: ↑40%',
    ogUrl: 'https://webcolift.com/case-study/homelyrent',
    twitterCard: 'summary_large_image',
    canonical: 'https://webcolift.com/case-study/homelyrent',
  },
};

export const getPageMeta = (page: string): PageMeta => {
  return seoConfig[page] || seoConfig.home;
};
