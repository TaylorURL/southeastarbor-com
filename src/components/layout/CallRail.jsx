import { Link } from 'react-router-dom';
import { company } from '../../constants/companies/CompanyConstants';

/** Phone-only bar above the safe-area inset; the footer has matching bottom padding
 * so the bar never covers its last line. */
export default function CallRail() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[var(--z-rail)] grid grid-cols-2 border-t border-canopy-800 bg-bark-950 sm:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <a
        href={`tel:${company.phoneHref}`}
        className="pressable py-3.5 text-center font-semibold text-paper-50 hover:bg-canopy-800"
      >
        Call {company.phone}
      </a>
      <Link
        to="/free-estimate"
        className="pressable bg-rigging-500 py-3.5 text-center font-semibold text-white hover:bg-rigging-600"
      >
        Free Estimate
      </Link>
    </div>
  );
}
