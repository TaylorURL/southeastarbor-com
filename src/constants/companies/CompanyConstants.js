/** Leave a fact empty until it is confirmed: whatever is here is published as fact.
 * Hours must match the Google Business Profile and Yelp listings. */
const buildEnv = (typeof import.meta === 'object' && import.meta.env) || {};
const siteUrl = buildEnv.VITE_SITE_URL || 'https://southeastarbor.com';

export const company = {
  legalName: 'Southeast Arbor Care',
  name: 'Southeast Arbor Care',
  url: siteUrl,
  tagline: 'Tree removal, trimming and stump grinding in Pasadena, Texas',
  owner: 'Terry Lloyd',
  phone: '(713) 472-1488',
  phoneHref: '+17134721488',
  email: '',

  address: {
    street: '3322 Thornwood Dr',
    city: 'Pasadena',
    state: 'TX',
    zip: '77503',
    geo: { latitude: 29.6965254, longitude: -95.1636771 },
  },

  hours: [
    { days: 'Monday – Saturday', hours: '8:00 AM – 6:00 PM' },
    { days: 'Sunday', hours: 'Closed' },
  ],
  /** Schema.org spelling of the same hours. */
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '08:00',
    closes: '18:00',
  },
  afterHoursNote: 'Storm and emergency calls are answered after hours.',

  /** True after a named storm: shows the emergency bar above every page. */
  stormMode: false,

  foundedYear: 1991,
  credentials: ['BBB accredited since 2016, rated A+', 'Fully insured in the State of Texas'],

  /** Filled in as each profile is claimed and verified. */
  social: {
    google: 'https://www.google.com/maps?cid=3685843864363973005',
    facebook: 'https://www.facebook.com/southeastarborcare/',
    nextdoor: 'https://nextdoor.com/pages/southeast-arbor-care-pasadena-tx/',
    yelp: 'https://www.yelp.com/biz/southeast-arbor-care-pasadena',
    bbb: 'https://www.bbb.org/us/tx/pasadena/profile/tree-service/southeast-arbor-care-0915-22000862',
  },
};

export const hasAddress = Boolean(company.address.street && company.address.city);
export const yearsInBusiness = new Date().getFullYear() - company.foundedYear;
