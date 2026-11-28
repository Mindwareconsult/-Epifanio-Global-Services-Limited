import { useEffect } from 'react';
import { COMPANY_INFO } from '../../data/company';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noIndex?: boolean;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
  breadcrumbs?: { name: string; path: string }[];
}

const DEFAULT_OG_IMAGE = '/assets/epifanio/epifanio-logo-clean.png';
const SCHEMA_SCRIPT_ID = 'epifanio-schema-ld-json';

function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.startsWith('/') ? path : `/${path}`;
}

export default function SEO({
  title,
  description,
  canonicalPath = '/',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
  schema,
  breadcrumbs
}: SEOProps) {
  const companyName = COMPANY_INFO.name;
  const siteUrl = COMPANY_INFO.website;
  const primaryPhone = COMPANY_INFO.phones[0];

  const fullTitle = title.includes('Epifanio')
    ? title
    : `${title} | ${companyName}`;

  const normalizedPath = normalizePath(canonicalPath);
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const fullImageUrl = ogImage.startsWith('http')
    ? ogImage
    : `${siteUrl}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (nameAttr: 'name' | 'property', key: string, content: string) => {
      let element = document.querySelector(`meta[${nameAttr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', fullImageUrl);
    setMeta('property', 'og:site_name', companyName);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', fullImageUrl);

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (noIndex) {
      if (existingCanonical) {
        existingCanonical.remove();
      }
      const existingSchema = document.getElementById(SCHEMA_SCRIPT_ID);
      if (existingSchema) {
        existingSchema.remove();
      }
      return;
    }

    let canonicalTag = existingCanonical;
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonicalUrl);

    let scriptElement = document.getElementById(SCHEMA_SCRIPT_ID) as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = SCHEMA_SCRIPT_ID;
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }

    const postalAddress = {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_INFO.address.street,
      addressLocality: COMPANY_INFO.address.city,
      addressRegion: COMPANY_INFO.address.state,
      addressCountry: COMPANY_INFO.address.countryCode
    };

    const organizationSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: companyName,
      url: `${siteUrl}/`,
      logo: `${siteUrl}${DEFAULT_OG_IMAGE}`,
      email: COMPANY_INFO.email,
      telephone: primaryPhone.raw,
      address: postalAddress
    };

    const contractorSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': ['RoofingContractor', 'LocalBusiness'],
      '@id': `${siteUrl}/#localbusiness`,
      name: companyName,
      description,
      url: `${siteUrl}/`,
      image: fullImageUrl,
      logo: `${siteUrl}${DEFAULT_OG_IMAGE}`,
      telephone: primaryPhone.raw,
      email: COMPANY_INFO.email,
      address: postalAddress,
      areaServed: {
        '@type': 'State',
        name: COMPANY_INFO.address.state
      },
      parentOrganization: {
        '@id': `${siteUrl}/#organization`
      }
    };

    const schemasToInject: Record<string, unknown>[] = [
      organizationSchema,
      contractorSchema
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemasToInject.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${siteUrl}/`
          },
          ...breadcrumbs.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 2,
            name: b.name,
            item: `${siteUrl}${normalizePath(b.path)}`
          }))
        ]
      });
    }

    if (schema) {
      if (Array.isArray(schema)) {
        schemasToInject.push(...schema);
      } else {
        schemasToInject.push(schema);
      }
    }

    scriptElement.textContent = JSON.stringify(schemasToInject);
  }, [
    fullTitle,
    description,
    canonicalUrl,
    fullImageUrl,
    ogType,
    noIndex,
    schema,
    breadcrumbs,
    companyName,
    siteUrl,
    primaryPhone.raw
  ]);

  return null;
}
