/** One page per town served. Each entry says something true about that town's trees:
 * a page that only swaps the town name is what Google treats as a doorway page. */
export const areas = [
  {
    slug: 'pasadena',
    image: '/photos/brush-chipper-driveway-cleanup.jpg',
    alt: 'A worker feeding brush into a chipper on a suburban driveway',
    name: 'Pasadena',
    description:
      'Tree removal, trimming, stump grinding and storm cleanup in Pasadena, TX, from a family-owned shop on Thornwood Drive. Free estimates.',
    zips: '77501 – 77507',
    lede: 'Home base. The shop is on Thornwood Drive, which means most Pasadena calls get looked at the same week.',
    local:
      'Pasadena yards are mostly water oak, live oak, pecan and the loblolly pines that went in when the subdivisions did. The pines are the ones that come down in a hurricane, and the water oaks are the ones that drop limbs long before anyone expects it.',
  },
  {
    slug: 'deer-park',
    image: '/photos/arborist-rigging-limb-in-harness.jpg',
    alt: 'An arborist sitting out on a limb in a harness with a chainsaw and rigging lines',
    name: 'Deer Park',
    description:
      'Tree removal, trimming, stump grinding and storm cleanup in Deer Park, TX, ten minutes from our Pasadena shop. Free estimates.',
    zips: '77536',
    lede: 'Ten minutes east. We have worked Deer Park as long as we have worked Pasadena.',
    local:
      'Deer Park sits close enough to the refineries that trees take a constant prevailing wind, which shows up as one-sided crowns and a lean that gets worse every year. Corrective pruning early is a great deal cheaper than a removal later.',
  },
  {
    slug: 'la-porte',
    image: '/photos/storm-uprooted-tree-in-street.jpg',
    alt: 'A tree uprooted across a residential street after a storm',
    name: 'La Porte',
    description:
      'Tree removal, trimming, stump grinding and storm cleanup in La Porte, TX, with salt air and storm exposure factored in. Free estimates.',
    zips: '77571',
    lede: 'Bay-side work, with everything salt air does to a tree factored into the quote.',
    local:
      'Closer to the water the problems change: salt spray burns foliage, the soil holds more water, and storm exposure is higher than it is inland. La Porte trees need more honest assessment of what is worth saving.',
  },
  {
    slug: 'clear-lake-and-webster',
    image: '/photos/mature-live-oak-canopy.jpg',
    alt: 'Looking up through a mature live oak canopy hung with Spanish moss',
    name: 'Clear Lake & Webster',
    description:
      'Tree trimming, removal, stump grinding and storm cleanup in Clear Lake and Webster, TX, including mature live oaks. Free estimates.',
    zips: '77058, 77598',
    lede: 'The NASA Road 1 corridor, including the older Clear Lake neighborhoods with mature canopy.',
    local:
      'Clear Lake has some of the best mature live oak in the county, planted when the neighborhoods were laid out in the sixties. Those trees are worth keeping, and most of the work out there is careful pruning rather than removal.',
  },
  {
    slug: 'baytown',
    image: '/photos/arborist-felling-cut-tree-trunk.jpg',
    alt: 'An arborist making a felling cut into a trunk with a chainsaw',
    name: 'Baytown',
    description:
      'Tree removal, trimming, stump grinding and storm cleanup in Baytown, TX, from older pecan and hackberry to pines. Free estimates.',
    zips: '77520 – 77523',
    lede: 'East of the ship channel. Scheduled in blocks, so Baytown jobs go out together.',
    local:
      'Baytown runs to older pecan and hackberry, plus the pines that struggle in heavy clay. Hackberry in particular gets brittle with age and is a common storm casualty over fences and sheds.',
  },
  {
    slug: 'southeast-houston',
    image: '/photos/tree-climber-cutting-high-limb.jpg',
    alt: 'An arborist high in a tree working on a limb',
    name: 'Southeast Houston',
    description:
      'Tree removal, trimming, stump grinding and storm cleanup in southeast Houston, TX, rigged for tight lots inside Beltway 8. Free estimates.',
    zips: 'Inside the Beltway',
    lede: 'The southeast side inside Beltway 8, where access is usually the hard part.',
    local:
      'Inner-loop lots are tight, alleys are narrow and there is rarely anywhere to put a chipper. Most of this work is rigged out over the house and carried to the street, which is slower and priced accordingly rather than quoted as a surprise.',
  },
];

export const areaBySlug = (slug) => areas.find((a) => a.slug === slug);
