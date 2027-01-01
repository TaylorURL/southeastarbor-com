import { Link } from 'react-router-dom';

/** A phone gets one block per row with its column names; five columns do not fit. */
function RuleTable({ table }) {
  return (
    <table className="mt-5 block w-full border-collapse border-y border-line text-left text-[0.95rem] sm:table">
      <caption className="sr-only">{table.caption}</caption>
      <thead className="sr-only sm:not-sr-only sm:table-header-group sm:bg-raised">
        <tr>
          {table.head.map((cell) => (
            <th key={cell} scope="col" className="px-4 py-3 font-semibold text-heading">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {table.rows.map(([first, ...rest]) => (
          <tr
            key={first}
            className="block border-t border-line py-4 align-top first:border-t-0 sm:table-row sm:py-0 sm:first:border-t"
          >
            <th
              scope="row"
              className="block pb-1 font-semibold text-heading sm:table-cell sm:px-4 sm:py-3"
            >
              {first}
            </th>
            {rest.map((cell, i) => (
              <td
                key={table.head[i + 1]}
                className="grid grid-cols-[6.5rem_1fr] gap-3 py-1 text-body sm:table-cell sm:px-4 sm:py-3"
              >
                <span aria-hidden="true" className="font-medium text-heading sm:hidden">
                  {table.head[i + 1]}
                </span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Long-form copy from the constants: each section has a heading and any of `text`,
 * `list` (pairs of label and detail), `table` and `links`. */
export default function ContentSections({ sections }) {
  return sections.map((section) => {
    const List = section.ordered ? 'ol' : 'ul';
    return (
      <section key={section.heading} className="mt-12 first:mt-0">
        <h2 className="display h2 text-heading">{section.heading}</h2>
        {section.text && (
          <div className="prose-body mt-4 text-[1.05rem] leading-relaxed text-body">
            {section.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}
        {section.table && <RuleTable table={section.table} />}
        {section.list && (
          <List className="mt-5 divide-y divide-line border-y border-line">
            {section.list.map(([label, detail], i) => (
              <li key={label} className="flex gap-4 py-4">
                {section.ordered && (
                  <span className="mono pt-0.5 text-[0.85rem] font-semibold text-accent-ink">
                    {i + 1}
                  </span>
                )}
                <span>
                  <span className="block font-semibold text-heading">{label}</span>
                  <span className="mt-1 block max-w-[68ch] leading-relaxed text-body">
                    {detail}
                  </span>
                </span>
              </li>
            ))}
          </List>
        )}
        {section.links && (
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            {section.links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="link-inline inline-flex min-h-11 items-center"
              >
                {link.label}
              </Link>
            ))}
          </p>
        )}
      </section>
    );
  });
}
