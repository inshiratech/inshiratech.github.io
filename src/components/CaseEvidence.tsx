export default function CaseEvidence() {
  return <section aria-label="UK electrical manufacturing case" className="space-y-5 rounded-3xl border border-teal-400/30 bg-[#082b28] p-6 sm:p-10">
    <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">Inside a UK electrical factory</h2>
    <p className="max-w-3xl text-lg text-slate-200">We followed the work through production. The review identified a possible efficiency gain.</p>
    <dl className="grid gap-5 sm:grid-cols-3">
      {[
        ['Production step', '[Confirm the step reviewed]'],
        ['Finding', '[Confirm where the work slowed down]'],
        ['Possible value', '[Confirm the measure and estimated gain]'],
      ].map(([label, value]) => <div key={label} className="border-l-2 border-teal-400 pl-4">
        <dt className="font-semibold text-teal-200">{label}</dt>
        <dd className="mt-1 text-slate-300">{value}</dd>
      </div>)}
    </dl>
  </section>;
}
