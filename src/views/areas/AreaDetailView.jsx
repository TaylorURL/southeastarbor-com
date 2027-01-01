import { Link, useParams } from 'react-router-dom';
import NotFoundView from '../errors/NotFoundView';
import { areaBySlug } from '../../constants/areas/AreaConstants';
import { areaGuides } from '../../constants/areas/AreaGuideConstants';
import { serviceBySlug, services } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import {
  areaServiceSchema,
  breadcrumbSchema,
  faqSchema,
  treeServiceSchema,
} from '../../utils/seo/StructuredDataUtility';
import PhotoHero from '../../components/sections/PhotoHero';
import CallCard from '../../components/sections/CallCard';
import ContentSections from '../../components/content/ContentSections';
import FaqList from '../../components/content/FaqList';
import GuideCards from '../../components/content/GuideCards';
import SourceList from '../../components/content/SourceList';

export default function AreaDetailView() {
  const { slug } = useParams();
  const area = areaBySlug(slug);
  const guide = areaGuides[slug];

  useSEO(
    area && {
      title: `${area.name}, TX Tree Service | Southeast Arbor Care`,
      description: area.description,
      path: `/service-areas/${area.slug}`,
      jsonLd: [
        treeServiceSchema(),
        areaServiceSchema(area),
        faqSchema(guide.faqs),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Service Areas', path: '/service-areas' },
          { name: area.name, path: `/service-areas/${area.slug}` },
        ]),
      ],
    },
  );

  if (!area) return <NotFoundView />;

  return (
    <>
      <PhotoHero
        compact
        image={area.image}
        alt={area.alt}
        eyebrow={`${area.name} · ${area.zips}`}
        title={`Tree service in ${area.name}, Texas`}
        intro={area.lede}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Service Areas', path: '/service-areas' },
        ]}
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_420px]">
          <div className="min-w-0">
            <h2 className="display h2 text-heading">What {area.name} trees actually need</h2>
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-body">{area.local}</p>

            <h2 className="mt-10 display h2 text-heading">The work that matters most here</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {guide.work.map(([service, detail]) => (
                <Link key={service} to={`/services/${service}`} className="card p-5 card-link">
                  <span className="display h3 text-link">{serviceBySlug(service).name}</span>
                  <span className="mt-1.5 block text-[0.95rem] leading-relaxed text-body">
                    {detail}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-5 text-[0.95rem] leading-loose text-body">
              Also in {area.name}:{' '}
              {services
                .filter((s) => !guide.work.some(([slugged]) => slugged === s.slug))
                .map((s, i) => (
                  <span key={s.slug}>
                    {i > 0 && ', '}
                    <Link to={`/services/${s.slug}`} className="link-inline">
                      {s.name}
                    </Link>
                  </span>
                ))}
              .
            </p>

            <div className="mt-12">
              <ContentSections sections={guide.sections} />
            </div>

            <FaqList heading={`Questions from ${area.name}`} faqs={guide.faqs} />
            <SourceList sources={guide.sources} />

            <h2 className="mt-12 display h2 text-heading">Related guides</h2>
            <GuideCards className="mt-4 sm:!grid-cols-3" slugs={guide.guides} />

            <h2 className="mt-12 display h2 text-heading">Nearby towns</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {guide.nearby.map(areaBySlug).map((a) => (
                <Link
                  key={a.slug}
                  to={`/service-areas/${a.slug}`}
                  className="rounded border border-line bg-surface inline-flex min-h-11 items-center px-3 text-[0.88rem] font-medium text-link card-link"
                >
                  {a.name}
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
