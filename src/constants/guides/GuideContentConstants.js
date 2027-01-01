/** A city rule or an official recommendation stated here needs its page in `sources`. */
export const guideContent = {
  'tree-removal-cost': {
    services: ['tree-removal', 'stump-grinding', 'lot-clearing'],
    sections: [
      {
        heading: 'What moves the number',
        list: [
          [
            'Height and trunk size',
            'A taller tree means more climbing and more cuts. A thicker trunk means heavier wood to lower and haul.',
          ],
          [
            'What is underneath',
            'A pine in an open back lot can be dropped whole. The same pine over a roof comes down in pieces on a rope, and that takes much longer.',
          ],
          [
            'Condition',
            'A dead or hollow tree can be unsafe to climb. It has to be worked another way, and that usually costs more than taking the same tree while it was sound.',
          ],
          [
            'Access',
            'A gate the equipment fits through saves hours. Without one, every limb is carried out by hand.',
          ],
          [
            'Hauling',
            'Ask whether brush and trunk wood leave with the crew. Our removals include it. Some quotes do not.',
          ],
          [
            'The stump',
            'Grinding is a separate machine and a separate line on the quote. It is cheapest when it is done along with the removal.',
          ],
        ],
      },
      {
        heading: 'Why we do not give prices by height',
        text: [
          'Price charts online go by height because it is the one thing everybody can guess. The chart cannot see the gas meter, the fence or the neighbor’s shed, and those are what decide how the tree comes down.',
          'We look at the tree, then write the number down. The estimate is free, and you pay when the work is finished and you have walked the yard.',
        ],
      },
      {
        heading: 'Ways to keep the cost down',
        list: [
          ['Do it before the tree dies', 'Sound wood is safer to climb and quicker to rig.'],
          ['Group the work', 'Two trees and a stump in one visit cost less than three visits.'],
          [
            'Clear the way in',
            'Move cars, planters and patio furniture, and unlock the gate before the crew arrives.',
          ],
          [
            'Keep the wood if you can use it',
            'If you burn firewood, say so at the estimate so we know what stays.',
          ],
        ],
      },
      {
        heading: 'How to compare two quotes',
        text: [
          'Check that both cover the same work: the whole tree, the brush, the trunk wood, the stump and the cleanup. Then ask each company for its insurance certificate. A low number from an uninsured crew can turn into the most expensive one if a limb goes through the roof.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does it cost to take down a 30 foot tree?',
        a: 'It depends far more on where the tree stands than on the 30 feet. In the open it is a short job. Over a roof or a power drop the same tree has to be roped down in sections. We price it after seeing it, at no charge.',
      },
      {
        q: 'Do tree companies charge by the hour?',
        a: 'Some do. We quote the whole job in writing, so the number does not change if it takes longer than planned.',
      },
      {
        q: 'Is there a discount for seniors or veterans?',
        a: 'Ask about the senior and military discounts when you call, so it is worked into the written quote.',
      },
      {
        q: 'Do I have to pay a deposit?',
        a: 'No. You pay after the work is finished and you have walked the yard with us.',
      },
    ],
    sources: [],
  },

  'tree-permits-and-brush-pickup': {
    services: ['tree-removal', 'tree-trimming-and-pruning', 'lot-clearing'],
    sections: [
      {
        heading: 'Limbs at the curb',
        text: [
          'These limits are for limbs you cut yourself. When we do the cutting, the brush leaves on our truck the same day.',
        ],
        table: {
          caption: 'Curbside limb rules by city',
          head: ['City', 'Longest', 'Thickest', 'When and how'],
          rows: [
            ['Pasadena', '10 ft', '1 ft across', 'Stacked where city crews can reach it'],
            ['Deer Park', '4 ft', 'Under 6 in', 'Wednesdays, at the curb by 8 AM'],
            ['Baytown', '8 ft', 'Not stated', 'One Monday a month by zone, out by 7 AM'],
            ['Houston', '10 ft', '8 in', 'Every other month, 8 cubic yards at most'],
            ['La Porte', 'Ask the city', 'Ask the city', 'Piles up to 10 cubic yards'],
          ],
        },
      },
      {
        heading: 'Who takes what a contractor cuts',
        text: [
          'Houston does not collect debris a contractor produced, and Deer Park says it is not responsible for debris from private contracted jobs. If a crew offers to leave the brush at your curb, you are the one left with it. Get the hauling in writing.',
        ],
      },
      {
        heading: 'Permits for a tree in your own yard',
        text: [
          'Texas has no statewide permit for cutting down a tree on your own residential lot. Cities and homeowner associations can add their own rules, so those are the two to check.',
        ],
        list: [
          [
            'Pasadena',
            'The chapter on trees in the city code bans selling female cottonwoods, the ones that shed cotton. It sets no permit for taking down a tree in your own yard.',
          ],
          [
            'Webster',
            'Clearing land with trees 8 inches or more in caliper takes a landscape plan. Existing single-family lots are exempt.',
          ],
          [
            'Houston',
            'A permit is required to remove a tree on city property. That includes the right-of-way, which is often the strip between the sidewalk and the street.',
          ],
          [
            'Deer Park, La Porte and Baytown',
            'Call the city’s permit office before clearing a lot or taking out a tree near the street.',
          ],
          [
            'Your association',
            'Many neighborhoods want to approve a front yard removal, or want a replacement planted. Ask before the work is scheduled.',
          ],
        ],
      },
      {
        heading: 'Before anyone digs or grinds',
        text: [
          'Texas 811 marks buried utility lines for free and needs at least two business days of notice. Whoever does the digging makes the request, so ask the contractor for the ticket number before the work starts. It does not cover private lines such as sprinklers, so point those out at the estimate.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it illegal to cut down a tree on your own property in Texas?',
        a: 'Not under state law. City rules, deed restrictions and homeowner associations can still limit it, and a tree in the street right-of-way usually belongs to the city.',
      },
      {
        q: 'Can I cut my neighbor’s branches that hang over my fence?',
        a: 'In Texas you can generally trim back to the property line, as long as you stay on your side and do not kill the tree. Talk to the neighbor first. It is cheaper for both of you.',
      },
      {
        q: 'Will the city pick up a whole tree I cut down?',
        a: 'Only if it is cut to the city’s size limits and fits within the pile limit. A mature trunk is thicker than Pasadena, Deer Park or Houston will take.',
      },
    ],
    sources: [
      {
        label: 'Pasadena Code of Ordinances, Sec. 14-8 and Chapter 36½',
        href: 'https://library.municode.com/tx/pasadena/codes/code_of_ordinances?nodeId=COORPATE_CH36_1-2TRSH',
      },
      { label: 'City of Deer Park, heavy trash', href: 'https://www.deerparktx.gov/499' },
      { label: 'City of Baytown, brush collection', href: 'https://www.baytown.org/1413' },
      {
        label: 'City of Houston, heavy trash and tree waste',
        href: 'https://www.houstontx.gov/solidwaste/heavytrash.html',
      },
      {
        label: 'Houston Permitting Center, tree removal permit',
        href: 'https://www.houstonpermittingcenter.org/prd1001',
      },
      {
        label: 'City of Webster, landscaping ordinance, Sec. 90-34',
        href: 'https://webstertx.gov/DocumentCenter/View/710/ARTICLE_II_LANDSCAPING',
      },
      { label: 'City of La Porte', href: 'https://www.laportetx.gov' },
      { label: 'Texas 811', href: 'https://texas811.org' },
    ],
  },

  'tree-fell-on-house': {
    services: ['storm-and-emergency', 'tree-removal'],
    sections: [
      {
        heading: 'The first hour',
        ordered: true,
        list: [
          [
            'Get everyone out from under it',
            'Leave the rooms below the tree and stay out, because it can still shift. Call 911 if anyone is hurt or trapped, or if you smell gas.',
          ],
          [
            'Look for wires before you go near it',
            'Treat every line as live. If one is down, stay at least 35 feet away from it and from anything it touches, and call 911 and CenterPoint Energy from there.',
          ],
          [
            'Take photographs',
            'Get the whole tree, where it hit, and the damage inside, all before anything is moved.',
          ],
          [
            'Call us',
            'Emergency calls are answered after hours. We make the tree safe first and schedule the cleanup after.',
          ],
          [
            'Cover the hole',
            'Once the tree is off, a tarp keeps rain from doubling the damage. Leave the roof to someone equipped for it. Keep the receipts for anything you buy.',
          ],
          [
            'Call your insurance company',
            'Report it as soon as you can, and write down the claim number and who you spoke to.',
          ],
        ],
      },
      {
        heading: 'What homeowners insurance usually covers',
        text: [
          'The Texas Department of Insurance says many policies pay something toward removing a tree that damaged the house or is blocking the driveway. A tree that fell in the yard and hit nothing is usually not covered.',
          'Policies differ, so read yours or call your agent. The department also runs a free help line at 800-252-3439.',
        ],
      },
      {
        heading: 'What counts as an emergency',
        list: [
          ['On a house, a car or a driveway', 'Call now, whatever the hour.'],
          [
            'Hanging or split above something',
            'A broken limb caught in the canopy comes down without warning. Keep people out from under it and call.',
          ],
          [
            'Newly leaning, with soil lifting at the base',
            'The roots have let go. That tree is on its way down.',
          ],
          [
            'Down in the yard, touching nothing',
            'This can wait for a regular visit, which also costs less.',
          ],
        ],
      },
      {
        heading: 'Be careful who knocks',
        text: [
          'After a big storm, crews from out of town go door to door. Ask for an insurance certificate and a written price, and do not pay in full up front. We take payment when the work is done.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I wait for the adjuster before removing the tree?',
        a: 'No. Photograph everything first, then get the tree made safe and the roof covered. Preventing more damage is part of what your policy expects of you.',
      },
      {
        q: 'Who pays if my neighbor’s tree falls on my house?',
        a: 'Most often your own homeowners policy does. Your neighbor’s policy may come into it if they were at fault, such as by leaving a dead tree standing after being told about it.',
      },
    ],
    sources: [
      {
        label: 'Texas Department of Insurance, fallen trees and insurance',
        href: 'https://www.tdi.texas.gov/blog/fallen-tree-branches-and-insurance.html',
      },
    ],
  },

  'when-to-trim-trees': {
    services: ['tree-trimming-and-pruning', 'tree-health-and-feeding'],
    sections: [
      {
        heading: 'The short version',
        table: {
          caption: 'Best time to trim, by species',
          head: ['Tree', 'Best time', 'Avoid'],
          rows: [
            ['Live oak, water oak', 'July through January', 'February through June'],
            ['Pecan', 'Winter, while it is bare', 'Heavy cuts in summer'],
            ['Pine', 'The cooler months', 'Live cuts in hot, dry spells'],
            ['Crape myrtle', 'Late winter', 'Cutting it back to stubs'],
            ['Palm', 'Once fronds are fully brown', 'Taking green fronds'],
            ['Deadwood on anything', 'Any time', 'Waiting'],
          ],
        },
      },
      {
        heading: 'Why oaks have a closed season',
        text: [
          'Oak wilt kills oaks, and it spreads when sap beetles carry the fungus to a fresh cut. The beetles are busiest in late winter and spring, so Texas A&M Forest Service says not to prune or wound oaks from February through June. Central Texas has the worst of it, but the advice is for the whole state.',
          'Any cut on an oak should be painted right away, in every month. It is the one tree where paint is worth using.',
          'A limb about to come through the roof is the exception. Take it off, paint the cut, and do the rest in July.',
        ],
      },
      {
        heading: 'What to do before hurricane season',
        text: [
          'The season opens June 1. Deadwood, cracked limbs and weight hanging over the roof are the things worth dealing with first. Oaks are best done by the end of January, so book those in the fall.',
          'Thinning means taking out selected limbs so wind can pass through. Stripping the inside of the canopy and leaving tufts at the ends does the opposite, because all the weight ends up where the limb is weakest.',
        ],
      },
      {
        heading: 'How often',
        text: [
          'A young tree does well with a light visit every couple of years, while the cuts are still small. A mature live oak can go longer. A water oak past middle age should be looked over every year, because it decays from the inside and shows it late.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I trim my oak tree in March?',
        a: 'Only if it is dangerous. Otherwise wait until July, and paint the cuts whenever you do it.',
      },
      {
        q: 'What is the best month to trim trees in the Houston area?',
        a: 'December and January suit almost everything: oaks are outside the oak wilt window, pecans are bare, and there is time to finish before storm season.',
      },
      {
        q: 'Is topping a tree ever a good idea?',
        a: 'No. It forces a flush of weak shoots and opens big wounds that rot. If a tree is too big for its spot, reduce it properly or take it out.',
      },
    ],
    sources: [
      {
        label: 'Texas A&M Forest Service, preventing oak wilt',
        href: 'https://tfsweb.tamu.edu/prevent-the-spread-of-oak-wilt-in-texas-this-spring',
      },
    ],
  },

  'palm-tree-trimming': {
    services: ['tree-trimming-and-pruning', 'tree-removal', 'stump-grinding'],
    sections: [
      {
        heading: 'What should come off',
        list: [
          ['Fully brown fronds', 'They are dead, they fall, and roof rats like to live in them.'],
          ['Seed stalks and fruit', 'They are heavy, messy and no loss to the palm.'],
          [
            'Broken fronds',
            'A frond snapped at the base will come down in the next wind, whatever color it is.',
          ],
        ],
      },
      {
        heading: 'What should stay on',
        text: [
          'Green fronds feed the palm, and yellowing ones are still giving up nutrients it can use. As a rule, leave everything from level with the ground upward, so the crown looks like a full circle or close to it.',
          'Cutting a palm down to a few upright fronds is sold as a hurricane cut. It does the opposite of what it promises: it starves the palm, and it leaves the bud exposed to wind and cold.',
        ],
      },
      {
        heading: 'How often, and when',
        text: [
          'Once a year is plenty for most palms. Go by the color of the fronds rather than the calendar. After a hard freeze, leave the brown fronds on until the danger of frost has passed, because they shelter the bud.',
        ],
      },
      {
        heading: 'When a palm needs to come out',
        text: [
          'A palm grows from one bud at the top. If the newest spear pulls out in your hand, or no green has shown by midsummer after a freeze, the palm is most likely dead and will not grow back from the trunk.',
          'Palm trunks are heavy, wet and stringy. They come down in short sections and do not go through a chipper the way oak does, so hauling is a bigger share of the job. The stump can be ground like any other.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does it cost to trim a palm tree?',
        a: 'Height, the number of palms and how many years of dead fronds are hanging decide it. Several palms in one visit work out cheaper per tree. We quote it free, in writing.',
      },
      {
        q: 'Why is palm trimming expensive?',
        a: 'Tall palms have no limbs to tie into, the dead skirt can slide down on whoever is cutting it, and the fronds are bulky to haul.',
      },
      {
        q: 'Do you remove palm trees?',
        a: 'Yes, along with the stump if you want the spot back.',
      },
    ],
    sources: [],
  },
};
