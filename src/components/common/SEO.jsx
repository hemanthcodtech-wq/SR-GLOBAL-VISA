import React from 'react';
import { Helmet } from 'react-helmet-async';
import { COMPANY } from '../../data/company';

export default function SEO({
  title,
  description,
  path = '/',
  image = `${COMPANY.website}/og-image.jpg`,
  type = 'website',
  schema,
}) {
  const fullTitle = title ? `${title} | ${COMPANY.name}` : `${COMPANY.name} | Visa Consultancy in Hyderabad`;
  const canonicalUrl = `${COMPANY.website}${path === '/' ? '/' : path}`;
  const metaDesc =
    description ||
    'SR Global Visas & Immigrations is a Hyderabad-based visa and immigration consultancy with 9 years of experience, offering personalized guidance for Student Visas, Visit Visas, and Work Visas.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={COMPANY.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={image} />

      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
