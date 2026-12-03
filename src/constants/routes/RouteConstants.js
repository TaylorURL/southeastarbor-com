import { createElement, lazy } from 'react';
import { services } from '../services/ServiceConstants.js';
import { areas } from '../areas/AreaConstants.js';
import { retrying } from '../../services/routes/RouteRecoveryService.js';

/**
 * Each page is its own chunk, so a visitor landing on a town page does not
 * download the home page's video section first. A chunk that is already in
 * hand renders directly rather than through `lazy`: the browser loads the
 * landing route's chunk before hydrating, and the build loads every chunk
 * before prerendering, so neither ever renders a suspended fallback over
 * markup that is already on the screen.
 */
function page(load) {
  let loaded = null;
  // One failed chunk request is not an answer: a page torn down mid-load
  // abandons every request it has open at once, and a release rotating the
  // hashed names can leave a document asking for a file that has gone. So the
  // request is made again before the failure travels, on the first load and on
  // every route change after it.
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
  { path: '/about', ...page(() => import('../../views/company/AboutView.jsx')) },
  { path: '/our-work', ...page(() => import('../../views/work/OurWorkView.jsx')) },
  { path: '/reviews', ...page(() => import('../../views/reviews/ReviewsView.jsx')) },
  { path: '/free-estimate', ...page(() => import('../../views/estimates/FreeEstimateView.jsx')) },
  { path: '/contact', ...page(() => import('../../views/company/ContactView.jsx')) },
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
