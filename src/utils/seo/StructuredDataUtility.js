import { company, hasAddress } from '../../constants/companies/CompanyConstants.js';
import { services } from '../../constants/services/ServiceConstants.js';
import { areas } from '../../constants/areas/AreaConstants.js';

const placeFor = (area) => ({ '@type': 'Place', name: `${area.name}, TX` });

/** The business as every page describes it: one `@id` has to carry the same facts
 * wherever it appears. Google drops a block with a field it cannot verify, so a field
 * that is blank in `company` is left out, not sent empty. */
export function treeServiceSchema() {
  const schema = {
    '@context': 'https://schema.org',
    // schema.org has no tree-service type; a home and construction business is
    // the nearest LocalBusiness that exists, and an unknown type is dropped whole.
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${company.url}/#business`,
    name: company.legalName,
    url: company.url,
    description: company.tagline,
    image: [`${company.url}/og.jpg`, `${company.url}/icon-512.png`],
    logo: `${company.url}/icon-512.png`,
    telephone: company.phone,
    foundingDate: String(company.foundedYear),
    founder: { '@type': 'Person', name: company.owner },
  };

  if (hasAddress) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.zip,
      addressCountry: 'US',
    };
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: company.address.geo.latitude,
      longitude: company.address.geo.longitude,
    };
  }

  if (company.openingHours) {
    schema.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: company.openingHours.days,
      opens: company.openingHours.opens,
      closes: company.openingHours.closes,
    };
  }
  schema.areaServed = areas.map(placeFor);
  schema.hasOfferCatalog = {
    '@type': 'OfferCatalog',
    name: 'Tree services',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.searchName || service.name,
        url: `${company.url}/services/${service.slug}`,
      },
    })),
  };
  if (company.social.google) schema.hasMap = company.social.google;

  const profiles = Object.values(company.social).filter(Boolean);
  if (profiles.length) schema.sameAs = profiles;

  return schema;
}

export function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.searchName || service.name,
    serviceType: service.searchName || service.name,
    description: service.description,
    provider: { '@id': `${company.url}/#business` },
    url: `${company.url}/services/${service.slug}`,
    areaServed: areas.map(placeFor),
  };
}

export function areaServiceSchema(area) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Tree service in ${area.name}, TX`,
    serviceType: 'Tree service',
    description: area.description,
    provider: { '@id': `${company.url}/#business` },
    url: `${company.url}/service-areas/${area.slug}`,
    areaServed: placeFor(area),
  };
}

/** The page has to show the same questions and answers. */
export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function articleSchema(guide) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    image: `${company.url}/og.jpg`,
    mainEntityOfPage: `${company.url}/guides/${guide.slug}`,
    author: { '@id': `${company.url}/#business` },
    publisher: { '@id': `${company.url}/#business` },
  };
}

export function breadcrumbSchema(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${company.url}${item.path}`,
    })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${company.url}/#website`,
    name: company.name,
    url: company.url,
    publisher: { '@id': `${company.url}/#business` },
  };
}
