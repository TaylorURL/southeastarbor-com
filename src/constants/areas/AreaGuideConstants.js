/** The longer text of each town page, apart from AreaConstants.js because the menu loads
 * that list on every page. A section that would read the same with another town's name
 * in it does not belong here. */
const TORNADO = {
  label: 'National Weather Service, January 2023 storm reports',
  href: 'https://www.weather.gov/media/hgx/stormdata/jan23hgx.pdf',
};
const HOUSTON_TRASH = {
  label: 'City of Houston, heavy trash and tree waste',
  href: 'https://www.houstontx.gov/solidwaste/heavytrash.html',
};
const HOUSTON_PERMIT = {
  label: 'Houston Permitting Center, tree removal permit',
  href: 'https://www.houstonpermittingcenter.org/prd1001',
};
const WEBSTER_TREES = {
  label: 'City of Webster, landscaping ordinance, Sec. 90-34',
  href: 'https://webstertx.gov/DocumentCenter/View/710/ARTICLE_II_LANDSCAPING',
};

export const areaGuides = {
  pasadena: {
    nearby: ['deer-park', 'southeast-houston', 'la-porte'],
    guides: ['tree-permits-and-brush-pickup', 'tree-removal-cost', 'when-to-trim-trees'],
    work: [
      [
        'tree-removal',
        'Water oaks grow fast and decay from the inside. One that looks full in the crown can be hollow at the base, so older ones near a house should be checked from the ground up.',
      ],
      [
        'tree-trimming-and-pruning',
        'Pecans shed limbs when a heavy crop meets a weak fork. Live oaks last for generations if the weight over the roof is kept in check.',
      ],
      [
        'storm-and-emergency',
        'A tall pine standing alone catches the most wind. After a storm, look up for broken tops before you walk underneath.',
      ],
      [
        'stump-grinding',
        'Old pine stumps rot into soft holes in the lawn. Ground out and filled, the spot can take sod.',
      ],
    ],
    sections: [
      {
        heading: 'Will Pasadena pick up tree limbs?',
        text: [
          'Pasadena collects limbs if they are stacked neatly where city crews can reach them. Nothing can be longer than 10 feet or thicker than 1 foot across. That covers a weekend of pruning. It does not cover a trunk.',
          'Anything we cut goes out on our truck the same day, so there is nothing for you to stack.',
        ],
      },
      {
        heading: 'Do you need a permit to cut down a tree in Pasadena?',
        text: [
          'The city code has a chapter on trees, and what it bans is selling female cottonwoods, the ones that fill the air with cotton. It sets no permit for taking down a tree in your own yard. If you have a homeowners association, check its rules as well.',
        ],
      },
      {
        heading: 'Trees that lived through the 2023 tornado',
        text: [
          'The EF3 tornado of January 24, 2023 crossed Pasadena on its way to Deer Park and Baytown. Trees that lost their tops that day have grown new ones since, and those shoots are attached only near the surface of the old break. They get heavier every year. If you have one, have the old break checked for decay, then have the regrowth thinned to the strongest leader over several visits.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which trees should I have checked before hurricane season?',
        a: 'Any water oak within reach of the house, any pine with a dead or broken top, and any tree with mushrooms at the base. Add any trunk that has started to lean or split.',
      },
      {
        q: 'Is an old water oak worth keeping?',
        a: 'If the base is solid and the big limbs are sound, yes, with a look every year. Once the trunk is hollow, no amount of trimming makes it safe over a roof.',
      },
      {
        q: 'Where is your shop?',
        a: 'At 3322 Thornwood Dr, Pasadena, TX 77503. Call before you come by.',
      },
    ],
    sources: [
      {
        label: 'Pasadena Code of Ordinances, Sec. 14-8 and Chapter 36½',
        href: 'https://library.municode.com/tx/pasadena/codes/code_of_ordinances?nodeId=COORPATE_CH36_1-2TRSH',
      },
      TORNADO,
    ],
  },

  'deer-park': {
    nearby: ['pasadena', 'la-porte', 'baytown'],
    guides: ['tree-permits-and-brush-pickup', 'when-to-trim-trees', 'tree-fell-on-house'],
    work: [
      [
        'tree-trimming-and-pruning',
        'A crown that has grown to one side needs weight taken off the heavy side a little at a time. Done over two or three visits, the tree fills back in.',
      ],
      [
        'tree-removal',
        'A lean that has held steady for years is rarely urgent. One that is new or growing, or has cracked soil behind it, should be looked at this week.',
      ],
      [
        'storm-and-emergency',
        'Lopsided trees fail first in a hard wind, and usually toward the heavy side. Look at what is standing on that side.',
      ],
      [
        'tree-health-and-feeding',
        'A tree that leafs out thin on one side may have root damage below it, from an old trench, a drive or packed soil.',
      ],
    ],
    sections: [
      {
        heading: 'When does Deer Park pick up tree limbs?',
        text: [
          'The city collects heavy trash on Wednesdays, with the remainder picked up by Friday. Limbs can be no longer than 4 feet and have to be under 6 inches thick, stacked behind the curb by 8 AM.',
          'A pile cut to Pasadena’s 10-foot limit will not pass in Deer Park. If you are doing your own pruning, cut it short as you go.',
        ],
      },
      {
        heading: 'If a contractor leaves the brush',
        text: [
          'Deer Park says it is not responsible for debris from private contracted jobs. So if a crew offers a low price and plans to leave the brush at your curb, getting rid of it is your problem. Our price includes hauling.',
        ],
      },
      {
        heading: 'After the 2023 tornado',
        text: [
          'The tornado of January 24, 2023 was rated EF3, based on transmission towers it brought down northeast of Deer Park. Trees near its path may carry cracks that closed over on the outside. A long vertical seam in the bark, or a fork with dark staining below it, is worth having checked.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why are my trees growing to one side?',
        a: 'Steady wind, or a building or bigger tree blocking the light. Either way the heavy side carries more load, so that is where careful pruning starts.',
      },
      {
        q: 'Can a leaning tree be straightened?',
        a: 'A young one can be staked within its first couple of years. A mature one cannot, but taking weight off the leaning side lowers the load on the roots.',
      },
      {
        q: 'Who do I ask about a permit in Deer Park?',
        a: 'The city’s permit office, if the tree is near the street or you are clearing a lot. For a tree in the yard, check with your homeowners association.',
      },
    ],
    sources: [
      { label: 'City of Deer Park, heavy trash', href: 'https://www.deerparktx.gov/499' },
      TORNADO,
    ],
  },

  'la-porte': {
    nearby: ['deer-park', 'baytown', 'clear-lake-and-webster'],
    guides: ['palm-tree-trimming', 'tree-fell-on-house', 'tree-permits-and-brush-pickup'],
    work: [
      [
        'storm-and-emergency',
        'Wet ground and bay wind together are what tip trees over whole. If the soil lifts on one side of the trunk during a storm, stay well clear on every side, farther out than the tree is tall.',
      ],
      [
        'tree-trimming-and-pruning',
        'Palms and live oaks do best near the water. Both need light trimming. A palm stripped for storm season has less protection, not more.',
      ],
      [
        'tree-removal',
        'In soft ground, heavy equipment leaves ruts. Roping a tree down from the tree itself spares the yard.',
      ],
      [
        'tree-health-and-feeding',
        'Brown leaf edges on the bay side only usually mean salt, not disease. A deep watering after a dry, windy spell helps rinse it out of the soil.',
      ],
    ],
    sections: [
      {
        heading: 'What grows well this close to the bay',
        text: [
          'Live oak is the one to keep. It handles wind and salt better than nearly anything else of its size. Cabbage palms manage well too. Water oaks, tallows and most pines struggle with salt, and a struggling tree is the one that fails in a storm.',
          'If you are replacing a tree, plant it further from the house than looks right today. Roots in wet soil stay shallow and spread wide.',
        ],
      },
      {
        heading: 'Is that tree worth saving?',
        text: [
          'We look at three things: how much of the crown is alive, whether the base is sound, and what it would hit. A salt-burned live oak with a solid trunk nearly always comes back. A pine with a dead top does not.',
        ],
      },
      {
        heading: 'Brush pickup in La Porte',
        text: [
          'The city caps a heavy trash pile at 10 cubic yards, roughly a full cargo van. One medium tree can fill that. Call Public Works for the current schedule before you stack anything at the curb.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will a tree recover from salt spray?',
        a: 'Usually, if the buds are alive. Scratch a twig: green underneath means it will leaf out again. Give it until late spring before deciding.',
      },
      {
        q: 'Should palms be cut back before a hurricane?',
        a: 'Only the dead fronds and seed stalks. Green fronds protect the bud, and a palm cut down to a tuft is weaker in the wind.',
      },
      {
        q: 'Why did my tree tip over with the roots still on it?',
        a: 'Saturated soil stops holding the roots. It is common close to the bay after days of rain, and it can happen to a healthy tree.',
      },
    ],
    sources: [{ label: 'City of La Porte', href: 'https://www.laportetx.gov' }],
  },

  'clear-lake-and-webster': {
    nearby: ['la-porte', 'pasadena', 'southeast-houston'],
    guides: ['when-to-trim-trees', 'tree-permits-and-brush-pickup', 'tree-removal-cost'],
    work: [
      [
        'tree-trimming-and-pruning',
        'Mature live oaks need deadwood out and long limbs shortened, not a hard cut. Book them for July through January, outside the oak wilt months.',
      ],
      [
        'tree-health-and-feeding',
        'Trees this size are worth inspecting. Two heavy leaders with a tight fork can often be cabled before they split.',
      ],
      [
        'lot-clearing',
        'Webster has its own tree rule for undeveloped land. Flag what stays before anything is cut.',
      ],
      [
        'stump-grinding',
        'Oak roots run shallow under walks and drives. Grinding takes the stump without pulling up the concrete.',
      ],
    ],
    sections: [
      {
        heading: 'Do you need a permit in Clear Lake or Webster?',
        text: [
          'Most of Clear Lake is inside the City of Houston. Webster is its own city. Which side of the line you are on decides who collects your limbs and who you ask about a permit.',
        ],
        list: [
          [
            'Clear Lake (Houston)',
            'Tree waste is collected every other month, up to 8 cubic yards, with limbs no longer than 10 feet or thicker than 8 inches. Houston does not take what a contractor cut. A tree on city property, including the strip by the street, needs a city permit. For one in your own yard, check your deed restrictions.',
          ],
          [
            'Webster',
            'Clearing land that has trees of 8 inches or more in caliper, measured 4½ feet up, takes a landscape plan showing how they will be replaced. Existing single-family lots are exempt.',
          ],
        ],
      },
      {
        heading: 'Keeping a sixty-year-old live oak',
        text: [
          'A live oak planted when the neighborhood was laid out is only middle-aged. What shortens its life is usually people: limbs taken off too close to the trunk, a trench through the roots, soil or mulch piled against the base.',
          'Keep mulch a hand’s width off the trunk, keep vehicles off the roots, and never let anyone strip out the inside of the canopy. That last one leaves all the weight at the ends, where the wind has the most leverage.',
        ],
      },
      {
        heading: 'Ask the association first',
        text: [
          'Many neighborhoods out here have deed restrictions, and a front yard tree is often covered by them. Ask whether removal needs approval, and whether a replacement has to be planted, before you set a date.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the moss on my oak killing it?',
        a: 'No. Spanish moss and ball moss are not parasites. They sit on the bark and take what they need from the air. Thick growth often means the canopy was already thinning.',
      },
      {
        q: 'Can a split live oak be saved?',
        a: 'Sometimes. A fresh split in a sound tree can be cabled and braced. An old one with dark, soft wood inside usually cannot.',
      },
      {
        q: 'My oak is lifting the sidewalk. Does it have to come out?',
        a: 'Usually not. The walk can often be rerouted or ramped. Cutting large roots on one side can leave the tree unstable, so have it looked at first.',
      },
    ],
    sources: [WEBSTER_TREES, HOUSTON_TRASH, HOUSTON_PERMIT],
  },

  baytown: {
    nearby: ['la-porte', 'deer-park', 'pasadena'],
    guides: ['tree-permits-and-brush-pickup', 'tree-removal-cost', 'tree-fell-on-house'],
    work: [
      [
        'tree-removal',
        'An old hackberry gives little warning. Once large limbs start dropping in calm weather, the tree is done and should come down before it picks a direction.',
      ],
      [
        'tree-trimming-and-pruning',
        'Older pecans are worth looking after. Winter is the time, when the tree is bare and the weak forks are easy to see.',
      ],
      [
        'stump-grinding',
        'Hackberry can sprout from what is left behind. Grinding the stump and the surface roots stops most of it.',
      ],
      [
        'lot-clearing',
        'Tallow and hackberry seedlings take over an empty lot within a few years. Clearing is far cheaper before they reach trunk size.',
      ],
    ],
    sections: [
      {
        heading: 'When is brush pickup in Baytown?',
        text: [
          'The city is split into zones, and each has its own Monday: the first, second, third or fourth of the month. Brush has to be at the curb by 7 AM on the Monday of your week, in lengths of 8 feet or less.',
          'Keep the pile away from poles and fences and out from under wires, because the truck loads it with a boom. Leaves and lumber are not taken with brush. The city’s website shows which zone you are in.',
        ],
      },
      {
        heading: 'Trees in heavy clay',
        text: [
          'Clay swells when it is wet and cracks when it dries, and it moves the roots each time. Pines show it first, with a thin crown and yellow needles. Mulch over the root zone and a slow soak in a dry August do more for them than fertilizer.',
        ],
      },
      {
        heading: 'Grouping jobs across the ship channel',
        text: [
          'Baytown work is scheduled together so the crew and the chipper make one trip. If a neighbor needs a tree looked at too, mention it when you call and both can be walked in the same visit.',
        ],
      },
    ],
    faqs: [
      {
        q: 'When should a pecan be trimmed?',
        a: 'In winter, after the leaves are down. Dead limbs can come out at any time.',
      },
      {
        q: 'Why do my pine needles turn yellow?',
        a: 'Older needles on the inside yellow and drop every fall, and that is normal. On new growth, wet clay around the roots is a common cause here, and so are beetles in a stressed tree. Look for small holes or blobs of pitch on the trunk, and have it checked if you find any.',
      },
      {
        q: 'Is it worth saving an old hackberry?',
        a: 'Rarely, if it is near the house. The wood turns brittle and decays quickly once it is wounded. Away from buildings it can be left for the birds.',
      },
    ],
    sources: [{ label: 'City of Baytown, brush collection', href: 'https://www.baytown.org/1413' }],
  },

  'southeast-houston': {
    nearby: ['pasadena', 'clear-lake-and-webster', 'deer-park'],
    guides: ['tree-removal-cost', 'tree-permits-and-brush-pickup', 'tree-fell-on-house'],
    work: [
      [
        'tree-removal',
        'On a narrow lot the tree is often over two houses at once. It comes down in small pieces, and the neighbor should know the date.',
      ],
      [
        'tree-trimming-and-pruning',
        'Limbs on the roof and on the line to the house are the usual problem. Taking them back to a side branch lasts for years. Shearing them off lasts one summer.',
      ],
      [
        'stump-grinding',
        'A stump against a fence or a slab is ground by hand-guided machine. Measure the gate before you call.',
      ],
      [
        'storm-and-emergency',
        'With houses this close, a falling limb usually involves the neighbor. Photograph both sides of the fence.',
      ],
    ],
    sections: [
      {
        heading: 'Do you need a permit to cut down a tree in Houston?',
        text: [
          'In Houston the strip between the sidewalk and the street is usually city right-of-way, and removing a tree from it takes a city permit. The city takes reports of trees cut down without one. If yours is in that strip, ask the city before you book anybody. For a tree in your own yard, check your deed restrictions, which many Houston neighborhoods have.',
        ],
      },
      {
        heading: 'When does Houston pick up tree waste?',
        text: [
          'Heavy trash, tree waste included, is collected every other month. The limit is 8 cubic yards, with limbs up to 10 feet long and 8 inches thick. It goes out between 6 PM on the Friday before and 7 AM on your day.',
          'Houston does not collect debris from a contractor’s work. The contractor has to take it away, so check that your quote says so. Ours always does.',
        ],
      },
      {
        heading: 'How a tight lot gets worked',
        text: [
          'The climber ties off above the work, each piece is lowered on a rope to a spot picked out in advance, and it is carried to the chipper at the street. You can help by moving cars off the block the night before and unlocking the side gate.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can limbs over my roof be taken off without removing the tree?',
        a: 'Nearly always. They are cut back to a side branch or to the trunk, and lowered on a rope so nothing lands on the shingles.',
      },
      {
        q: 'Where does the chipper go on a narrow street?',
        a: 'At the curb, as close to the gate as it can get. Leave the space in front of the house open that day.',
      },
      {
        q: 'Can you take a tree down without using the neighbor’s yard?',
        a: 'Usually. Roping pieces back to your side is slower, but it keeps the work on your lot. If a few feet next door are needed, the neighbor has to agree before the day.',
      },
    ],
    sources: [HOUSTON_TRASH, HOUSTON_PERMIT],
  },
};
