/** Plate inks are mid and pale tones with no background, so a plate reads on light
 * and dark grounds alike. */
export default function Plate({ name, className = '' }) {
  return (
    <img
      src={`/art/${name}.svg`}
      alt=""
      width="240"
      height="160"
      loading="lazy"
      decoding="async"
      className={`block h-auto ${className}`}
    />
  );
}
