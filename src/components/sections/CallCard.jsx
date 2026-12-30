import { company } from '../../constants/companies/CompanyConstants';

/** The phone number and hours, on any page where a visitor asks for an estimate. */
export default function CallCard() {
  return (
    <div className="card p-6 sm:p-7">
      <h2 className="display h2 text-heading">Call for a Free Estimate</h2>
      <a
        href={`tel:${company.phoneHref}`}
        className="pressable mono mt-4 block whitespace-nowrap py-1 text-[1.75rem] font-semibold leading-tight text-link hover:text-accent-ink sm:text-[2.1rem]"
      >
        {company.phone}
      </a>
      <dl className="mt-4 space-y-1.5 text-[0.95rem] text-body">
        {company.hours.map((entry) => (
          <div key={entry.days} className="flex gap-3">
            <dt className="font-semibold">{entry.days}</dt>
            <dd>{entry.hours}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[0.95rem] font-medium text-accent-ink">{company.afterHoursNote}</p>
    </div>
  );
}
