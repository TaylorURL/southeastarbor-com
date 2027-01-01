/** The longer text of each service page, apart from ServiceConstants.js because the menu
 * loads that list on every page. */
export const serviceGuides = {
  'tree-removal': {
    guides: ['tree-removal-cost', 'tree-permits-and-brush-pickup', 'tree-fell-on-house'],
    sections: [
      {
        heading: 'When a tree should come down',
        list: [
          [
            'It is dead',
            'No leaves in June, bark coming off in sheets, or twigs that snap dry all the way back to the limb.',
          ],
          [
            'It is hollow at the base',
            'Mushrooms on the trunk or the root flare mean the wood inside is going. The crown can look healthy until the day it falls.',
          ],
          [
            'It has started to lean',
            'A tree that has always leaned is usually fine. A new lean with cracked or lifted soil behind it is not.',
          ],
          [
            'It has split',
            'A trunk or main fork that has opened up rarely closes. Some can be cabled. Most over a house should not be.',
          ],
        ],
      },
      {
        heading: 'When it can stay',
        text: [
          'Plenty of trees we are asked to remove only need deadwood out or weight taken off one side. Roots lifting a walk, acorns on a roof and a limb over the driveway are all pruning or repair problems first. If trimming will fix it, we will say so.',
        ],
        links: [{ to: '/services/tree-trimming-and-pruning', label: 'Trimming & Pruning' }],
      },
      {
        heading: 'What sets the price',
        text: [
          'Height and trunk size matter, but what is underneath and how we get to it matter more. A pine in an open yard can be dropped. The same pine over a roof has to be lowered piece by piece. Hauling is part of every removal we quote.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a permit to remove a tree in Pasadena?',
        a: 'The city code sets no permit for taking down a tree in your own yard in Pasadena. Other cities and homeowner associations have their own rules, and trees in the street right-of-way are a separate matter.',
      },
      {
        q: 'How long does a removal take?',
        a: 'Most are done in a day, cleanup included. A large tree over a house, or several trees, can run into a second day, and we tell you that at the estimate.',
      },
      {
        q: 'Is the stump included?',
        a: 'It is quoted as its own line, so you can decide. It is usually ground the same week.',
      },
      {
        q: 'Do you remove palm trees?',
        a: 'Yes. Palm trunks are heavy and do not chip like hardwood, so they come out in short sections.',
      },
      {
        q: 'Do I need to be home?',
        a: 'For the estimate and the final walk of the yard, it helps. For the work itself, no, as long as gates are unlocked and cars are out of the way.',
      },
    ],
  },

  'tree-trimming-and-pruning': {
    guides: ['when-to-trim-trees', 'palm-tree-trimming', 'tree-permits-and-brush-pickup'],
    sections: [
      {
        heading: 'What each kind of trimming is for',
        list: [
          [
            'Cleaning',
            'Dead, broken and rubbing limbs come out. This is the one every mature tree needs.',
          ],
          [
            'Canopy raising',
            'Low limbs come off for clearance over a drive, a walk or the lawn, or to let light reach the grass.',
          ],
          [
            'Thinning',
            'Selected small limbs come out so wind passes through. The tree keeps its shape, and you should barely see where the cuts were made.',
          ],
          [
            'Reduction',
            'A long limb is cut back to a side branch big enough to take over. This is how a tree gets smaller without being topped.',
          ],
        ],
      },
      {
        heading: 'Live oaks, pecans and palms',
        text: [
          'Oaks should not be cut from February through June unless a limb is dangerous, because fresh cuts in those months can let in oak wilt. Whenever an oak is cut, the wound should be painted.',
          'Pecans drop limbs when a heavy crop meets a weak fork, so the weight should come off the ends in winter. Palms need far less than they usually get: brown fronds off, green fronds left alone.',
        ],
        links: [
          { to: '/guides/when-to-trim-trees', label: 'When to Trim Each Tree' },
          { to: '/guides/palm-tree-trimming', label: 'Palm Tree Trimming' },
        ],
      },
      {
        heading: 'Trimming before hurricane season',
        text: [
          'Most storm damage to a house starts with a limb that was already dead, cracked or too long for its union. Those are easy to see from the ground with someone who knows where to look, and much cheaper to remove in winter than off a roof in September.',
        ],
        links: [{ to: '/services/storm-and-emergency', label: 'Storm & Emergency' }],
      },
    ],
    faqs: [
      {
        q: 'How much does tree trimming cost?',
        a: 'The size of the tree, how much has to come off and what is underneath set it. Several trees in one visit cost less per tree. Estimates are free and in writing.',
      },
      {
        q: 'How often should trees be trimmed?',
        a: 'Every two or three years for young trees, and every three to five for most mature ones. Older water oaks are worth a look every year.',
      },
      {
        q: 'How much can be cut off at once?',
        a: 'About a quarter of the live canopy is the usual limit in one year, and less on an old tree. Taking more starves it.',
      },
      {
        q: 'Can you trim around power lines?',
        a: 'We clear the service drop that runs to the house. Limbs on the lines between poles are for CenterPoint Energy to handle, so call them, and keep yourself and any ladder or pole at least 10 feet away.',
      },
      {
        q: 'Will you top my tree if I ask?',
        a: 'No. Topping leaves large wounds that rot and a crown full of weak shoots. We will show you what a proper reduction can do instead.',
      },
    ],
  },

  'stump-grinding': {
    guides: ['tree-removal-cost', 'tree-permits-and-brush-pickup'],
    sections: [
      {
        heading: 'Grinding or digging it out',
        text: [
          'Grinding turns the stump into chips below ground level and leaves the deeper roots to rot where they are. Digging the whole thing out leaves a crater and tears up everything the roots run under. For a lawn, a flower bed or a fence line, grinding is almost always the right one.',
          'Full excavation makes sense where a slab or a pool is going in. Tell us at the estimate if that is the plan for the spot.',
        ],
      },
      {
        heading: 'Before the grinder arrives',
        list: [
          [
            'Mark the lines',
            'Texas 811 marks buried utilities for free and needs at least two business days. Ask about it when you set the date.',
          ],
          [
            'Point out what 811 does not mark',
            'Sprinkler lines, landscape lighting and drains are private, so show us where they run.',
          ],
          [
            'Check the gate',
            'The grinder fits through a standard gate. If yours is narrower, tell us when you call.',
          ],
          [
            'Clear the rocks',
            'Stones and old edging around the stump get thrown. Anything you can move out of the way helps.',
          ],
        ],
      },
      {
        heading: 'What to do with the spot afterward',
        text: [
          'Fresh chips settle and use up nitrogen as they rot, so they make a poor seed bed. To lay sod, have most of the chips taken out and the hole filled with soil. To plant a new tree, move over a few feet, because the old roots are still in the way.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How is stump grinding priced?',
        a: 'Mostly by the width of the stump at ground level, measured across its widest point, then by how many there are, the roots and the access. We quote it on the spot.',
      },
      {
        q: 'Will the tree grow back?',
        a: 'Most will not once the stump is ground. Hackberry, Chinese tallow and a few others can send up shoots from the roots for a season. Mowing them off usually ends it.',
      },
      {
        q: 'Can you grind a stump somebody else left?',
        a: 'Yes. Call with a rough width and where it is in the yard.',
      },
      {
        q: 'How many chips will there be?',
        a: 'More than people expect, often a mound several times the size of the stump. They can fill the hole, go on your beds as mulch or leave on the truck.',
      },
    ],
  },

  'storm-and-emergency': {
    guides: ['tree-fell-on-house', 'when-to-trim-trees'],
    sections: [
      {
        heading: 'What to do while we are on the way',
        list: [
          [
            'Get out from under it',
            'Leave the rooms below the tree and keep everyone out of them.',
          ],
          [
            'Stay away from wires',
            'Treat every line as live. If one is down, stay at least 35 feet away and call 911 and CenterPoint Energy.',
          ],
          [
            'Photograph it',
            'Take pictures from every side before the tree is moved, inside the house as well.',
          ],
          [
            'Leave the saw alone',
            'Wood under tension springs when it is cut. That is how people get hurt after storms.',
          ],
        ],
        links: [{ to: '/guides/tree-fell-on-house', label: 'The Full List, With Insurance' }],
      },
      {
        heading: 'What counts as an emergency',
        text: [
          'A tree on a house or a car, a tree across the only way out, a broken limb hanging over somewhere people walk, or a trunk that has started to lean with the soil lifting behind it. A tree lying in the back yard touching nothing can wait for a regular visit.',
        ],
      },
      {
        heading: 'Before the next storm',
        text: [
          'Pasadena and Deer Park know what wind can do. An EF3 tornado crossed both on January 24, 2023. Nobody can storm-proof a tree, but dead limbs, split forks and a lopsided crown are all things that can be dealt with on a calm day.',
        ],
        links: [
          { to: '/services/tree-trimming-and-pruning', label: 'Trimming & Pruning' },
          { to: '/services/tree-health-and-feeding', label: 'Tree Health & Feeding' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you answer the phone at night?',
        a: 'Yes, storm and emergency calls are answered after hours.',
      },
      {
        q: 'Does homeowners insurance pay for emergency tree removal?',
        a: 'Many Texas policies pay something when the tree damaged the house or blocks the driveway, and usually nothing when it fell in the yard and hit nothing. Your own policy decides, so check with your agent.',
      },
      {
        q: 'Should I wait for the adjuster?',
        a: 'No. Photograph it, have it made safe and cover the roof. Keep every receipt.',
      },
      {
        q: 'Do emergency removals cost more?',
        a: 'They can, because the tree is unstable and the work may be at night. You get the price before we start, the same as any other job.',
      },
    ],
  },

  'lot-clearing': {
    guides: ['tree-permits-and-brush-pickup', 'tree-removal-cost'],
    sections: [
      {
        heading: 'What we need to know first',
        list: [
          [
            'What is going there',
            'A house pad, a fence, a garden and a parking lot each need a different finish.',
          ],
          ['Where the lines are', 'A survey or visible corner pins keep the saw on your side.'],
          [
            'What stays',
            'Walk it with us and point. Trees to keep are flagged, and equipment stays off their roots.',
          ],
          [
            'What happens to the stumps',
            'Left low, ground, or out of the ground altogether. This changes the price more than anything else.',
          ],
        ],
      },
      {
        heading: 'Check the city before you clear',
        text: [
          'The rules for an empty lot are often stricter than for a back yard. In Webster, clearing land with trees 8 inches or more in caliper takes a landscape plan, unless it is an existing single-family lot. Building in Houston can bring tree and shrub requirements of its own. One call to the permit office before the work is cheaper than one after.',
        ],
        links: [{ to: '/guides/tree-permits-and-brush-pickup', label: 'Permits, City by City' }],
      },
      {
        heading: 'Overgrown back lots and fence lines',
        text: [
          'Not every clearing job is a building site. Chinese tallow, vines and volunteer hackberries can close in a fence line in a few years. Clearing one back to the posts is a small job, and a good time to find out what shape the fence is in.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does it cost to clear a lot?',
        a: 'How thick it is, how many large trees there are, what happens to the stumps and how the debris gets out all count. Two lots of the same size can be far apart, so we walk it before we quote it.',
      },
      {
        q: 'Do you haul everything off?',
        a: 'Yes, unless you want chips or firewood left. It is written into the quote either way.',
      },
      {
        q: 'Can you clear a lot and keep the big oaks?',
        a: 'Yes, and it is usually worth doing. Mature trees add shade that takes decades to replace. They need room, so the root zone is kept clear of equipment.',
      },
      {
        q: 'Do you work with builders and property managers?',
        a: 'Yes. Commercial work is scheduled around your operating hours.',
      },
    ],
  },

  'tree-health-and-feeding': {
    guides: ['when-to-trim-trees', 'palm-tree-trimming'],
    sections: [
      {
        heading: 'Signs a tree is in trouble',
        list: [
          [
            'Thin at the top',
            'Bare twigs at the crown usually start with the roots: packed soil, standing water or an old trench.',
          ],
          ['Small, pale leaves', 'Often hungry or waterlogged, and often fixable.'],
          [
            'Bark falling away to a gray or brown crust',
            'This can be hypoxylon canker, which moves into oaks that are already stressed. It has no cure, so the question becomes when the tree comes down.',
          ],
          [
            'Sawdust or small holes in the trunk',
            'Borers go for weak trees. Find out what weakened it.',
          ],
          ['Mushrooms at the base', 'Root or butt rot. Get it looked at before the next storm.'],
        ],
      },
      {
        heading: 'When feeding helps and when it does not',
        text: [
          'Deep-root feeding helps a tree that is short of nutrients, such as one in a lawn where the leaves are raked up every year or one recovering from construction. It does not cure rot, and it cannot make up for roots that were cut.',
          'We look first. Sometimes the better answer is mulch, less water or taking the soil back off the root flare.',
        ],
      },
      {
        heading: 'Protecting a tree during construction',
        text: [
          'Most of the roots that feed a tree are in the top couple of feet of soil and run well past the edge of the canopy. Parking on them, piling soil over them or trenching through them can kill a mature oak slowly, over several years. Fence the root zone off before the first truck arrives.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a dying tree be saved?',
        a: 'If the cause is soil, water or pests and it is caught early, often yes. If more than about half the crown is dead, or the base is rotten, removal is usually the honest answer.',
      },
      {
        q: 'Is oak wilt a problem here?',
        a: 'It is worst in Central Texas, but the state’s advice covers every oak: no pruning from February through June, and paint any cut right away.',
      },
      {
        q: 'When is the best time to feed a tree?',
        a: 'Fall through early spring suits most trees here, while the soil is moist and the roots are active.',
      },
      {
        q: 'What do cabling and bracing do?',
        a: 'A steel cable high in the crown limits how far two heavy leaders can pull apart in the wind. It lowers the risk of a split. It does not remove it, and the cable should be inspected over the years.',
      },
    ],
  },
};
