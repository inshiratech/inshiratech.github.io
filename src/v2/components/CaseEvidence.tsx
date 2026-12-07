const opportunities = [
  ['Paid overtime', '£28,800', '20 paid hours avoided per week × £30 per hour × 48 weeks. Check payroll after trialling staggered setups.'],
  ['Startup scrap', '£24,000', '20 kg avoided per changeover × £3 net cost per kg × 400 changeovers. Weigh scrap on comparable runs.'],
  ['Rush freight', '£9,600', 'Two £100 van trips avoided per week × 48 weeks. Check dispatch records and freight invoices.'],
];

export default function CaseEvidence() {
  return (
    <section aria-label="Worked factory scenario" className="rounded-3xl border border-[#2e6757] bg-[#102e27] p-6 text-[#f3fff9] sm:p-10">
      <p className="font-mono text-xs font-semibold text-[#a3f3ca]">Worked example · One manufacturing site</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">£62,400 in potential annual savings</h2>
      <p className="mt-4 max-w-3xl leading-relaxed">A site tackling recurring setup delays, startup scrap and missed dispatches can test each opportunity against its own records.</p>
      <dl className="mt-6 grid gap-4 md:grid-cols-3">
        {opportunities.map(([label, value, calculation]) => (
          <div key={label} className="rounded-2xl border border-[#497464] bg-[#183c32] p-5">
            <dt className="font-semibold">{label}</dt>
            <dd className="mt-2 text-2xl font-bold text-[#a3f3ca]">{value}</dd>
            <dd className="mt-2 text-sm leading-relaxed">{calculation}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm leading-relaxed text-[#d5e9df]">Assumes the three reductions are sustained and independent. Compare verified savings with the costs of the trial, implementation and subscription to assess payback.</p>
    </section>
  );
}
