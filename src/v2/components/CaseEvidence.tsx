export default function CaseEvidence() {
  return (
    <section
      aria-label="UK electrical manufacturing case"
      className="rounded-3xl border border-line bg-mint p-6 sm:p-10"
    >
      <div className="space-y-4">
        <p className="font-mono text-xs font-semibold text-forest">
          Field evidence
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          Inside a UK electrical factory
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-muted">
          We followed the work through production using existing job and shift records. The review identified a possible efficiency gain.
        </p>
      </div>

      <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-paper p-5">
          <dt className="text-xs font-semibold text-forest">Production step</dt>
          <dd className="mt-2 text-base font-medium text-ink">Details withheld</dd>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-5">
          <dt className="text-xs font-semibold text-forest">Finding</dt>
          <dd className="mt-2 text-base font-medium text-ink">
            A possible efficiency gain was identified
          </dd>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-5">
          <dt className="text-xs font-semibold text-forest">Possible value</dt>
          <dd className="mt-2 text-base font-medium text-ink">No value published</dd>
        </div>
      </dl>
    </section>
  );
}
