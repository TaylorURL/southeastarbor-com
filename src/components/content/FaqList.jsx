export default function FaqList({ heading, faqs }) {
  return (
    <section className="mt-12">
      <h2 className="display h2 text-heading">{heading}</h2>
      <div className="mt-5 divide-y divide-line border-y border-line">
        {faqs.map(({ q, a }) => (
          <div key={q} className="py-5">
            <h3 className="font-display text-[1.08rem] font-bold leading-snug text-heading">{q}</h3>
            <p className="mt-2 max-w-[68ch] leading-relaxed text-body">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
