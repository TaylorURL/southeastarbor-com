import { useSyncExternalStore } from 'react';
import { company } from '../../constants/companies/CompanyConstants';

const subscribe = () => () => {};
const visitorYear = () => new Date().getFullYear();
const buildYear = () => __BUILD_YEAR__;

/** The visitor's year. The prerendered markup and the render that hydrates it both
 * use the year of the build, because the two clocks disagree around New Year. */
export function useYear() {
  return useSyncExternalStore(subscribe, visitorYear, buildYear);
}

export function useYearsInBusiness() {
  return useYear() - company.foundedYear;
}
