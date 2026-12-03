import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import { PRIVACY_SECTIONS, PRIVACY_UPDATED } from '../../constants/legal/LegalConstants';
import LegalPage from '../../components/legal/LegalPage';
import CounterSwitch from '../../components/legal/CounterSwitch';

export default function PrivacyView() {
  useSEO({
    title: 'Privacy Policy | Southeast Arbor Care',
    description:
      'What the Southeast Arbor Care website collects, why, who else sees it, and how to switch the visit counter off.',
    path: '/privacy',
    jsonLd: [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Privacy', path: '/privacy' },
      ]),
    ],
  });

  return (
    <LegalPage
      eyebrow="Privacy"
      title="What this site keeps, and why"
      intro="The short version is that it keeps very little: what you type into the estimate form, and anonymous visit counts."
      updated={PRIVACY_UPDATED}
      sections={PRIVACY_SECTIONS}
    >
      <CounterSwitch />
    </LegalPage>
  );
}
