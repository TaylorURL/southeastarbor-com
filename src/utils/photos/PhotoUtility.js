/** Each photo ships as WebP at three widths; width and height reserve its box before it loads.
 * scripts/photos.sh cuts the files; add a new photo to this table in the same change. */
const SIZES = {
  'arborist-felling-cut-tree-trunk': [1800, 1200],
  'brush-chipper-driveway-cleanup': [1800, 1318],
  'tree-climber-cutting-high-limb': [1800, 1350],
  'tree-removal-climber-sectioning-trunk': [1800, 1200],
  'mature-live-oak-canopy': [1204, 1600],
  'arborist-rigging-limb-in-harness': [1800, 1200],
  'storm-uprooted-tree-in-street': [1800, 1200],
  'cut-tree-trunk-rounds-on-lawn': [1800, 1200],
  'tree-trimming-arborist-above-building': [1314, 1600],
};

const WIDTHS = [640, 1080, 1600];

export function photoSet(src) {
  const name = src.replace(/^\/photos\//, '').replace(/\.\w+$/, '');
  const size = SIZES[name];
  if (!size) throw new Error(`No sizes on file for ${src}`);
  const [width, height] = size;
  const candidates = WIDTHS.map((w) => `/photos/${name}-${w}.webp ${Math.min(w, width)}w`);
  return { src: `/photos/${name}-1080.webp`, srcSet: candidates.join(', '), width, height };
}
