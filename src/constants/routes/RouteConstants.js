import { createElement, lazy } from 'react';
import { services } from '../services/ServiceConstants.js';
import { areas } from '../areas/AreaConstants.js';
import { retrying } from '../../services/routes/RouteRecoveryService.js';

/** Each page is its own chunk. A chunk already loaded renders directly, not through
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

export const routes = [
  { path: '/', ...page(() => import('../../views/home/HomeView.jsx')) },
  { path: '/services', ...page(() => import('../../views/services/ServicesView.jsx')) },
  { path: '/services/:slug', ...page(() => import('../../views/services/ServiceDetailView.jsx')) },
  { path: '/service-areas', ...page(() => import('../../views/areas/ServiceAreasView.jsx')) },
  { path: '/service-areas/:slug', ...page(() => import('../../views/areas/AreaDetailView.jsx')) },
  { path: '/about', ...page(() => import('../../views/companies/AboutView.jsx')) },
  { path: '/our-work', ...page(() => import('../../views/work/OurWorkView.jsx')) },
  { path: '/reviews', ...page(() => import('../../views/reviews/ReviewsView.jsx')) },
  { path: '/free-estimate', ...page(() => import('../../views/estimates/FreeEstimateView.jsx')) },
  { path: '/contact', ...page(() => import('../../views/companies/ContactView.jsx')) },
  { path: '/privacy', ...page(() => import('../../views/legal/PrivacyView.jsx')) },
  { path: '/terms', ...page(() => import('../../views/legal/TermsView.jsx')) },
];

export const notFound = page(() => import('../../views/errors/NotFoundView.jsx'));

/** Every address the site answers, with the slugs filled in, for the build. */
export const paths = routes.flatMap((route) => {
  if (route.path === '/services/:slug') return services.map((s) => `/services/${s.slug}`);
  if (route.path === '/service-areas/:slug') return areas.map((a) => `/service-areas/${a.slug}`);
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
