/** One entry per guide. The text of each is in GuideContentConstants.js, apart from this
 * list so that only the guide pages carry it. */
export const guides = [
  {
    slug: 'tree-removal-cost',
    name: 'What Tree Removal Costs',
    seoTitle: 'Tree Removal Cost in Pasadena, TX: What Sets It',
    title: 'What decides the cost of a tree removal',
    description:
      'What makes one tree removal cost more than another in Pasadena, TX: height, trunk size, what is underneath, access, hauling and the stump.',
    line: 'The six things that move the number, and how to keep it down.',
    intro:
      'Two trees of the same height can be very different jobs. Here is what we look at when we walk a yard, so you know what you are paying for in any quote you get.',
  },
  {
    slug: 'tree-permits-and-brush-pickup',
    name: 'Permits & Brush Pickup by City',
    seoTitle: 'Tree Permits & Brush Pickup: Pasadena to Baytown',
    title: 'Tree permits and brush pickup, city by city',
    description:
      'Who needs a tree permit, and how long and thick limbs can be at the curb, in Pasadena, Deer Park, La Porte, Webster, Baytown and Houston, TX.',
    line: 'What each city allows, and how to stack limbs so they get taken.',
    intro:
      'Every city around here has its own rules for limbs at the curb, and a pile stacked the wrong way stays where it is. These are the published limits, with links to the cities’ own pages.',
  },
  {
    slug: 'tree-fell-on-house',
    name: 'If a Tree Falls on Your House',
    seoTitle: 'Tree Fell on Your House in Texas? What to Do First',
    title: 'A tree fell on the house. What to do, in order',
    description:
      'What to do when a tree falls on your house in Texas: stay clear of lines, take photos before it moves, protect the roof, and what insurance often covers.',
    line: 'The first hour, the photographs, and what insurance usually pays for.',
    intro:
      'The first hour is about people, then power, then water. The paperwork can wait until the roof is covered, as long as the photographs are taken first.',
  },
  {
    slug: 'when-to-trim-trees',
    name: 'When to Trim Each Tree',
    seoTitle: 'When to Trim Trees in Southeast Texas, by Species',
    title: 'When to trim oaks, pecans, pines and crape myrtles',
    description:
      'The best months to trim live oaks, water oaks, pecans, pines, crape myrtles and palms near Pasadena, TX, and what should be cut before hurricane season.',
    line: 'The right months for each species, and the ones to avoid.',
    intro:
      'A dead limb over the driveway comes out whenever you notice it. For everything else there is a better time of year, and for oaks there is a wrong one.',
  },
  {
    slug: 'palm-tree-trimming',
    name: 'Palm Tree Trimming',
    seoTitle: 'Palm Tree Trimming & Removal in Pasadena, TX',
    title: 'Palm tree trimming: what to cut and what to leave',
    description:
      'Palm tree trimming and removal in Pasadena, TX: which fronds should come off, why a hurricane cut hurts the palm, and when a palm needs to come out.',
    line: 'Which fronds come off, and why a hurricane cut is a bad idea.',
    intro:
      'A palm lives off its green fronds and makes no spare branches to fall back on. Good palm work is mostly knowing when to stop cutting.',
  },
];

export const guideBySlug = (slug) => guides.find((g) => g.slug === slug);
