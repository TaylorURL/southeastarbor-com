import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import PageHeader from '../../components/sections/PageHeader';
import EstimateCTA from '../../components/sections/EstimateCTA';
import GuideCards from '../../components/content/GuideCards';

export default function GuidesView() {
  useSEO({
    title: 'Tree Guides for Pasadena, TX | Southeast Arbor Care',
    description:
      'Plain answers on tree removal cost, permits and brush pickup by city, storm damage and insurance, and when to trim, for Pasadena and southeast Harris County.',
    path: '/guides',
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Tree Guides', path: '/guides' },
      ]),
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Tree guides"
        title="Straight answers about trees in southeast Harris County"
        intro="What the work costs and why, what your city allows, and what to do when a tree comes down."
        crumbs={[{ name: 'Home', path: '/' }]}
      />
      <section className="py-14 md:py-20">
        <div className="shell">
          <h2 className="sr-only">All guides</h2>
          <GuideCards />
        </div>
      </section>
      <EstimateCTA />
    </>
  );
}
