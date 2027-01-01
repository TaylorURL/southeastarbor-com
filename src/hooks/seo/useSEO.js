import { useContext, useEffect } from 'react';
import { HeadContext } from '../../context/seo/HeadContext.js';
import { company } from '../../constants/companies/CompanyConstants.js';

/** One call per page declares every head tag crawlers read; the build writes them into
 * the HTML. Titles get no brand suffix: search results cut them at about 60 characters. */
const SEO_MARK = 'data-seo';
/** The one share card, 1200 by 630. */
const SHARE_IMAGE = '/og.jpg';

export function headFor({ title, description, path = '/', robots = 'index,follow', jsonLd = [] }) {
  const canonical = `${company.url}${path === '/' ? '' : path}`;
  return {
    title,
    canonical: robots.includes('noindex') ? null : canonical,
    meta: [
      ['name', 'description', description],
      ['name', 'robots', robots],
      ['property', 'og:type', 'website'],
      ['property', 'og:site_name', company.name],
      ['property', 'og:locale', 'en_US'],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', canonical],
      ['property', 'og:image', `${company.url}${SHARE_IMAGE}`],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', `${company.name}: ${company.tagline}`],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', `${company.url}${SHARE_IMAGE}`],
    ].filter(([, , content]) => content),
    jsonLd: jsonLd.filter(Boolean),
  };
}

function upsertTag(tagName, key, value) {
  let element = document.head.querySelector(`${tagName}[${key}="${value}"]`);
  if (!element) {
    element = document.createElement(tagName);
    element.setAttribute(key, value);
    element.setAttribute(SEO_MARK, '');
    document.head.appendChild(element);
  }
  return element;
}

/** A page that has nothing to describe - an unknown slug - passes null and leaves the head to whatever it renders instead. */
export function useSEO(props) {
  const collect = useContext(HeadContext);
  const head = props ? headFor(props) : null;
  if (collect && head) collect.head = head;

  const signature = JSON.stringify(head);
  useEffect(() => {
    if (!head) return;
    document.title = head.title;
    head.meta.forEach(([key, value, content]) =>
      upsertTag('meta', key, value).setAttribute('content', content),
    );
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (head.canonical) upsertTag('link', 'rel', 'canonical').setAttribute('href', head.canonical);
    else if (canonical) canonical.remove();

    // The build already wrote this page's blocks; replace rather than add to them.
    document.head
      .querySelectorAll('script[type="application/ld+json"]')
      .forEach((script) => script.remove());
    head.jsonLd.forEach((data) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute(SEO_MARK, '');
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);
}
