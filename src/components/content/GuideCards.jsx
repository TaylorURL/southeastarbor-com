import { Link } from 'react-router-dom';
import { guideBySlug, guides } from '../../constants/guides/GuideConstants';

export default function GuideCards({ slugs, className = '' }) {
  const shown = slugs ? slugs.map(guideBySlug) : guides;
  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {shown.map((guide) => (
        <Link key={guide.slug} to={`/guides/${guide.slug}`} className="card p-5 card-link">
          <span className="display h3 text-heading">{guide.name}</span>
          <span className="mt-1.5 block text-[0.9rem] leading-relaxed text-body">{guide.line}</span>
        </Link>
      ))}
    </div>
  );
}
