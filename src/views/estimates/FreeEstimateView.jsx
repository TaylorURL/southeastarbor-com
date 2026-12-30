import { company } from '../../constants/companies/CompanyConstants';
import { areas } from '../../constants/areas/AreaConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema, treeServiceSchema } from '../../utils/seo/StructuredDataUtility';
import PageHeader from '../../components/sections/PageHeader';
import CallCard from '../../components/sections/CallCard';

export default function FreeEstimateView() {
  useSEO({
    title: 'Free Tree Estimate in Pasadena, TX | Southeast Arbor Care',
    description: `Call Southeast Arbor Care at ${company.phone} for a free tree estimate in Pasadena, TX. No obligation, and nothing charged until the work is finished.`,
    path: '/free-estimate',
    jsonLd: [
      treeServiceSchema(areas.map((a) => a.name)),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Free Estimate', path: '/free-estimate' },
      ]),
    ],
  });

  return (
    <>
      <PageHeader
        eyebrow="Free estimate"
        title="Tell us what the tree is doing"
        intro="Call and we set a time to come out and walk the job with you. The estimate is free."
        crumbs={[{ name: 'Home', path: '/' }]}
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[440px_1fr] lg:items-start">
          <CallCard />

          <div className="space-y-8">
            <div className="card p-7">
              <h2 className="display h3 text-heading">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {[
                  ['You call', 'Tell us where the tree is and what it is doing.'],
                  ['We walk it', 'We come out and look at the job. No charge either way.'],
                  ['You get it in writing', 'A written number before anybody starts a saw.'],
                  [
                    'You pay at the end',
                    'After the work is done and you have walked the yard with us.',
                  ],
                ].map(([step, detail], i) => (
                  <li key={step} className="flex gap-4">
                    <span className="mono text-[0.78rem] font-semibold text-rigging-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="block font-semibold text-heading">{step}</span>
                      <span className="mt-0.5 block text-[0.92rem] leading-relaxed text-body">
                        {detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-l-4 border-line pl-5">
              <h2 className="display h3 text-heading">Where to find us</h2>
              <address className="mt-2 not-italic leading-relaxed text-body">
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
