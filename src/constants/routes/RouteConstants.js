/** Each page is its own chunk; `src/services/routes/RouteService.js` loads them. */
export const routePages = [
  { path: '/', load: () => import('../../views/home/HomeView.jsx') },
  { path: '/services', load: () => import('../../views/services/ServicesView.jsx') },
  { path: '/services/:slug', load: () => import('../../views/services/ServiceDetailView.jsx') },
  { path: '/service-areas', load: () => import('../../views/areas/ServiceAreasView.jsx') },
  { path: '/service-areas/:slug', load: () => import('../../views/areas/AreaDetailView.jsx') },
  { path: '/guides', load: () => import('../../views/guides/GuidesView.jsx') },
  { path: '/guides/:slug', load: () => import('../../views/guides/GuideDetailView.jsx') },
  { path: '/about', load: () => import('../../views/companies/AboutView.jsx') },
  { path: '/our-work', load: () => import('../../views/work/OurWorkView.jsx') },
  { path: '/reviews', load: () => import('../../views/reviews/ReviewsView.jsx') },
  { path: '/free-estimate', load: () => import('../../views/estimates/FreeEstimateView.jsx') },
  { path: '/contact', load: () => import('../../views/companies/ContactView.jsx') },
  { path: '/privacy', load: () => import('../../views/legal/PrivacyView.jsx') },
  { path: '/terms', load: () => import('../../views/legal/TermsView.jsx') },
];

export const loadNotFound = () => import('../../views/errors/NotFoundView.jsx');
