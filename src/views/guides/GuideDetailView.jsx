import { Link, useParams } from 'react-router-dom';
import NotFoundView from '../errors/NotFoundView';
import { guideBySlug, guides } from '../../constants/guides/GuideConstants';
import { guideContent } from '../../constants/guides/GuideContentConstants';
import { serviceBySlug } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  treeServiceSchema,
} from '../../utils/seo/StructuredDataUtility';
import PageHeader from '../../components/sections/PageHeader';
import CallCard from '../../components/sections/CallCard';
import ContentSections from '../../components/content/ContentSections';
import FaqList from '../../components/content/FaqList';
import GuideCards from '../../components/content/GuideCards';
import SourceList from '../../components/content/SourceList';

export default function GuideDetailView() {
  const { slug } = useParams();
  const guide = guideBySlug(slug);
  const content = guideContent[slug];

  useSEO(
    guide && {
      title: guide.seoTitle,
      description: guide.description,
      path: `/guides/${guide.slug}`,
      jsonLd: [
        treeServiceSchema(),
        articleSchema(guide),
        faqSchema(content.faqs),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Tree Guides', path: '/guides' },
          { name: guide.name, path: `/guides/${guide.slug}` },
        ]),
      ],
    },
  );

  if (!guide) return <NotFoundView />;

  return (
    <>
      <PageHeader
        eyebrow="Tree guide"
        title={guide.title}
        intro={guide.intro}
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Tree Guides', path: '/guides' },
        ]}
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_420px]">
          <div className="min-w-0">
            <ContentSections sections={content.sections} />
            <FaqList heading="Common questions" faqs={content.faqs} />

            <h2 className="mt-12 display h2 text-heading">The work itself</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {content.services.map(serviceBySlug).map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="inline-flex min-h-11 items-center rounded border border-line bg-surface px-3 text-[0.88rem] font-medium text-link card-link"
                >
                  {service.searchName || service.name}
                </Link>
              ))}
            </div>

            <SourceList sources={content.sources} />

            <h2 className="mt-12 display h2 text-heading">Other guides</h2>
            <GuideCards
              className="mt-4 lg:!grid-cols-2"
              slugs={guides.filter((g) => g.slug !== guide.slug).map((g) => g.slug)}
            />
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <CallCard />
          </aside>
        </div>
      </section>
    </>
  );
}
