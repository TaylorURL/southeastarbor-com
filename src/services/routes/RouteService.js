import { createElement, lazy } from 'react';
import { services } from '../../constants/services/ServiceConstants.js';
import { areas } from '../../constants/areas/AreaConstants.js';
import { guides } from '../../constants/guides/GuideConstants.js';
import { loadNotFound, routePages } from '../../constants/routes/RouteConstants.js';
import { retrying } from './RouteRecoveryService.js';

/** A chunk already loaded renders directly, not through
 * `lazy`, so no loading fallback ever replaces markup already on screen. */
function page(load) {
  let loaded = null;
  // Retry a failed chunk request before failing: a teardown drops open requests,
  // and a release can remove the hashed file a document asks for.
  const preload = () =>
    loaded ? Promise.resolve(loaded) : retrying(load).then((module) => (loaded = module.default));
  const Lazy = lazy(() => preload().then((Component) => ({ default: Component })));
  const Component = (props) => createElement(loaded || Lazy, props);
  return { preload, Component };
}

export const routes = routePages.map(({ path, load }) => ({ path, ...page(load) }));

export const notFound = page(loadNotFound);

/** Every address the site answers, with the slugs filled in, for the build. */
export const paths = routes.flatMap((route) => {
  if (route.path === '/services/:slug') return services.map((s) => `/services/${s.slug}`);
  if (route.path === '/service-areas/:slug') return areas.map((a) => `/service-areas/${a.slug}`);
  if (route.path === '/guides/:slug') return guides.map((g) => `/guides/${g.slug}`);
  return [route.path];
});

/** The route an address lands on, so its chunk can be loaded before hydrating. */
export function routeFor(pathname) {
  const parts = (pathname.replace(/\/+$/, '') || '/').split('/');
  const match = routes.find((route) => {
    const pattern = route.path.split('/');
    return (
      pattern.length === parts.length &&
      pattern.every((part, i) => part.startsWith(':') || part === parts[i])
    );
  });
  return match || notFound;
}
