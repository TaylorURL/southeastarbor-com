import { Link, useParams } from 'react-router-dom';
import NotFoundView from '../errors/NotFoundView';
import { serviceBySlug, services } from '../../constants/services/ServiceConstants';
import { serviceGuides } from '../../constants/services/ServiceGuideConstants';
import { areas } from '../../constants/areas/AreaConstants';
import { company } from '../../constants/companies/CompanyConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
  treeServiceSchema,
} from '../../utils/seo/StructuredDataUtility';
import PhotoHero from '../../components/sections/PhotoHero';
import CallCard from '../../components/sections/CallCard';
import ContentSections from '../../components/content/ContentSections';
import FaqList from '../../components/content/FaqList';
import GuideCards from '../../components/content/GuideCards';
import Plate from '../../components/art/Plate';

export default function ServiceDetailView() {
  const { slug } = useParams();
  const service = serviceBySlug(slug);
  const guide = serviceGuides[slug];
  const searchName = service && (service.searchName || service.name);

  useSEO(
    service && {
      title: `${searchName} in Pasadena, TX | Southeast Arbor Care`,
      description: service.description,
      path: `/services/${service.slug}`,
      jsonLd: [
        treeServiceSchema(),
        serviceSchema(service),
        faqSchema(guide.faqs),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.name, path: `/services/${service.slug}` },
        ]),
      ],
    },
  );

  if (!service) return <NotFoundView />;

  return (
    <>
      <PhotoHero
        compact
        image={service.image}
        alt={service.alt}
        eyebrow={service.urgent ? 'Answered after hours' : 'Service'}
        title={`${searchName} in Pasadena and southeast Harris County`}
        intro={service.intro}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_420px]">
          <div className="min-w-0">
            <div className="prose-body max-w-2xl text-[1.05rem] leading-relaxed text-body">
              {service.detail.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <Plate name={service.slug} className="mt-10 w-full max-w-md" />

            <h2 className="mt-10 display h2 text-heading">What the job includes</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-body">
                  <svg
                    viewBox="0 0 16 16"
                    className="mt-1 h-4 w-4 shrink-0 text-moss-500"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8.5 6.5 12 13 4.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  {bullet}
                </li>
              ))}
            </ul>

            {service.urgent && (
              <div className="mt-10 border-l-4 border-rigging-500 bg-raised p-6">
                <p className="font-display text-lg font-bold text-heading">
                  If the tree is already on the house, call.
                </p>
                <p className="mt-2 leading-relaxed text-body">
                  <a href={`tel:${company.phoneHref}`} className="link-inline">
                    {company.phone}
                  </a>{' '}
                  reaches somebody after hours.
                </p>
              </div>
            )}

            <div className="mt-12">
              <ContentSections sections={guide.sections} />
            </div>

            <FaqList heading={`Questions about ${service.name.toLowerCase()}`} faqs={guide.faqs} />

            <h2 className="mt-12 display h2 text-heading">Related guides</h2>
            <GuideCards className="mt-4 sm:!grid-cols-3" slugs={guide.guides} />

            <h2 className="mt-12 display h2 text-heading">Where we do this work</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {areas.map((area) => (
                <Link
                  key={area.slug}
                  to={`/service-areas/${area.slug}`}
                  className="inline-flex min-h-11 items-center rounded border border-line bg-surface px-3 text-[0.88rem] font-medium text-link card-link"
                >
                  {service.name} in {area.name}
                </Link>
              ))}
            </div>

            <h2 className="mt-12 display h2 text-heading">Other services</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {services
                .filter((s) => s.slug !== service.slug)
                .map((s) => (
                  <Link key={s.slug} to={`/services/${s.slug}`} className="card p-4 card-link">
                    <span className="font-display font-bold text-heading">{s.name}</span>
                    <span className="mt-1 block text-[0.88rem] leading-snug text-body">
                      {s.short}
                    </span>
                  </Link>
                ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <CallCard />
          </aside>
        </div>
      </section>
    </>
  );
}
