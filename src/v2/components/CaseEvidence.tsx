export default function CaseEvidence() {
  return (
    <section
      aria-label="Worked factory scenario"
      className="rounded-3xl border border-line bg-mint p-6 sm:p-10"
    >
      <div className="space-y-4">
        <p className="font-mono text-xs font-semibold text-forest">
          Worked scenario · Example assumptions
        </p>
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">
          When inspection misses the courier
        </h2>
        <p className="max-w-3xl text-base leading-relaxed text-muted">
          A fabricated parts supplier pays for a dedicated van when finished orders miss the daily collection. The dispatch log and freight invoices show what each missed collection could cost.
        </p>
      </div>

      <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-paper p-5">
          <dt className="text-xs font-semibold text-forest">Production step</dt>
          <dd className="mt-2 text-base font-medium text-ink">Match inspection release times to the courier cut-off.</dd>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-5">
          <dt className="text-xs font-semibold text-forest">Change to test</dt>
          <dd className="mt-2 text-base font-medium text-ink">
            Trial earlier inspection for orders due out that day. Check how many dedicated van trips it avoids.
          </dd>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-5">
          <dt className="text-xs font-semibold text-forest">Potential freight cost avoided</dt>
          <dd className="mt-2 text-base font-medium text-ink">£9,600 a year if the trial could avoid two £100 van trips per week over 48 weeks, before trial costs.</dd>
        </div>
      </dl>
    </section>
  );
}
