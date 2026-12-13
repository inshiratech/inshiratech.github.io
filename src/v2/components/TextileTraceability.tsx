export default function TextileTraceability({ expanded = false }: { expanded?: boolean }) {
  return (
    <section aria-labelledby="trace-title" className="rounded-3xl border border-line bg-mint p-5 text-ink sm:p-9">
      <p className="text-sm font-semibold text-forest">Textiles and garments · Illustrative scenario</p>
      <h2 id="trace-title" className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
        Can you trace a shade complaint back to the fabric batch?
      </h2>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted">
        A buyer flags a colour difference in one shipment. The quality team needs to identify affected orders and show what happened before dispatch.
      </p>
      <details open={expanded} className="mt-5 border-t border-line pt-4">
        <summary className="cursor-pointer font-bold text-forest">Traceability and compliance evidence</summary>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            ['01 · Trace the order', 'Match the dispatch note to the cutting ticket and fabric lot. Flag any missing batch references.'],
            ['02 · Check the inspection', 'Compare shade approvals with the line, shift and rework logs. Which bundles passed a second check?'],
            ['03 · Follow up', 'Record the corrective action, who owns it and the reinspection result. List any gaps before replying to the buyer.'],
          ].map(([title, copy]) => (
            <li key={title} className="rounded-2xl border border-line bg-paper p-5">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">A useful trial would measure how long it takes to assemble a complete order history and how many records are missing. This example illustrates audit preparation. It does not establish compliance or provide certification.</p>
      </details>
      <a href="/contact/?focus=traceability" className="mt-5 inline-block font-semibold text-forest underline underline-offset-4">Discuss traceability for your factory</a>
    </section>
  );
}
