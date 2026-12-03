import { company } from '../../constants/companies/CompanyConstants';

/** Set `company.stormMode` to true after a storm to show this bar on every page. */
export default function StormBanner() {
  if (!company.stormMode) return null;
  return (
    <div className="bg-rigging-600 text-white">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2.5">
        <p className="text-[0.92rem] font-semibold">
          Storm response is running. Trees on structures are going first.
        </p>
        <a
          href={`tel:${company.phoneHref}`}
          className="pressable mono text-[0.86rem] font-semibold underline underline-offset-4 hover:no-underline"
        >
          Call {company.phone}
        </a>
      </div>
    </div>
  );
}
