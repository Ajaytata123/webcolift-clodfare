/**
 * SEO Meta Tags Component
 * Uses react-helmet-async for SEO management
 */

import { Helmet } from 'react-helmet-async';
import type { PageMeta } from '../config/seoConfig';

interface SeoProps {
  meta: PageMeta;
}

export function SeoHead({ meta }: SeoProps) {
  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {meta.keywords && <meta name="keywords" content={meta.keywords} />}
      
      {/* Open Graph Tags */}
      <meta property="og:title" content={meta.ogTitle || meta.title} />
      <meta property="og:description" content={meta.ogDescription || meta.description} />
      {meta.ogImage && <meta property="og:image" content={meta.ogImage} />}
      <meta property="og:type" content="website" />
      {meta.ogUrl && <meta property="og:url" content={meta.ogUrl} />}
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content={meta.twitterCard || 'summary'} />
      {meta.twitterTitle && <meta name="twitter:title" content={meta.twitterTitle} />}
      {meta.twitterDescription && <meta name="twitter:description" content={meta.twitterDescription} />}
      {meta.twitterImage && <meta name="twitter:image" content={meta.twitterImage} />}
      
      {/* Canonical URL */}
      {meta.canonical && <link rel="canonical" href={meta.canonical} />}
      
      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
    </Helmet>
  );
}
