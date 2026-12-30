/** Every claim here describes something the site does (visit counter,
 * error reporter, host). Change it when the code stops doing one of them. */
export const PRIVACY_UPDATED = 'December 2026';

export const PRIVACY_SECTIONS = [
  {
    id: 'what-we-collect',
    heading: 'What we collect',
    body: [
      'The site does not ask you for your name, phone number or address.',
      'The site counts visits: which page was opened, the page you arrived from, your browser, screen size, language and time zone, and how long the page was on screen. It keeps a random number in your browser so a second visit counts as the same visitor rather than a new one. That number is not your name.',
      'When a page breaks in your browser, the site records the error, the page address and the browser version so we can fix the problem. That record carries no name and no phone number.',
    ],
  },
  {
    id: 'why-we-collect-it',
    heading: 'Why we collect it',
    body: [
      'Visit counts and error records tell us which pages people use and when one stops working.',
      'We do not sell anything the site records.',
    ],
  },
  {
    id: 'who-else-sees-it',
    heading: 'Who else sees it',
    body: [
      'The site is built and run for us by TaylorURL, a web studio. The visit counter and the error reporter are theirs, and they can see those records in order to keep the site working.',
      'The site is hosted on Vercel, which keeps standard server logs of the requests it answers.',
      'The review and profile links lead to Google, Yelp, the BBB, Facebook and Nextdoor. Those sites run under their own privacy policies once you open them.',
    ],
  },
  {
    id: 'your-choices',
    heading: 'Your choices',
    body: [
      'You can stop the visit counter in this browser with the switch below. It stays off until you clear the site data for this browser.',
      'Call us and ask for a copy of anything we hold about you, a correction, or for it to be deleted.',
    ],
  },
];

export const TERMS_UPDATED = 'December 2026';

export const TERMS_SECTIONS = [
  {
    id: 'what-this-covers',
    heading: 'What this covers',
    body: [
      'These terms cover the use of this website. They are not a contract for tree work. A job is governed by the written estimate you accept for it.',
    ],
  },
  {
    id: 'what-the-site-says',
    heading: 'What the site says',
    body: [
      'Service descriptions on this site describe the work we normally do. They are a starting point for a conversation, not a price or an offer, and the only figure that binds either of us is the one on a written estimate.',
      'The photographs on the gallery page are licensed stock images standing in for our own job photographs, and are labelled as such on that page.',
    ],
  },
  {
    id: 'using-the-site',
    heading: 'Using the site',
    body: [
      'Read it, print it, send it to a neighbour. Do not scrape it or republish it as your own.',
    ],
  },
  {
    id: 'other-sites',
    heading: 'Other sites',
    body: [
      'Review and profile links lead to sites we do not run. What happens there is between you and them.',
    ],
  },
  {
    id: 'availability',
    heading: 'Availability',
    body: [
      'We keep the site up and correct as best we can. It can still be down, and a page can still be out of date. When the answer matters, call and get it from a person.',
    ],
  },
];
