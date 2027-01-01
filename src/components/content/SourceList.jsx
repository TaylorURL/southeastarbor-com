export default function SourceList({ sources }) {
  if (!sources.length) return null;
  return (
    <section className="mt-12">
      <h2 className="display h3 text-heading">Sources</h2>
      <ul className="mt-3 flex flex-col gap-3">
        {sources.map((source) => (
          <li key={source.href}>
            <a href={source.href} className="link-inline inline-block py-1 text-[0.95rem]">
              {source.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.88rem] text-body">
        Rules change. Check the page before you rely on it.
      </p>
    </section>
  );
}
