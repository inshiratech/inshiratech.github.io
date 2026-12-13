import { useState } from 'react';

const cases = [
  {
    sector: 'machining', focus: 'changeover', name: 'Changeovers', industry: 'Engineering parts',
    question: 'Can we fit another order into this shift?',
    challenge: 'A repeat job takes 90 minutes to set up. The setter spends part of that time collecting tooling after the previous run ends.',
    evidence: 'Compare setup sheets and the time between the last good part and the first accepted part of the next job.',
    trial: 'Have the shift lead stage the next tool before the run ends. Compare similar jobs and include any extra preparation time.',
    impact: 'Cutting setup from 90 to 60 minutes across 40 changes would free 20 machine hours a month. Check whether those hours can cover another order.',
    action: 'Discuss changeover time',
  },
  {
    sector: 'assembly', focus: 'queues', name: 'Bottlenecks', industry: 'Bespoke manufacturing',
    question: 'Why are orders late when machines are available?',
    challenge: 'Two custom assemblies are ready for inspection, but both need the same test bench. A crew stays late to finish the second order.',
    evidence: 'Match job completion times to bench bookings, inspection starts and paid overtime.',
    trial: 'Reserve the bench by job and stagger handovers. Check whether the queue moves to another workstation.',
    impact: 'If payroll confirms eight fewer overtime hours a week at £30 per hour, that would save £240 a week before any extra costs.',
    action: 'Discuss production delays',
  },
  {
    sector: 'plastics-packaging', focus: 'scrap', name: 'Scrap and rework', industry: 'Plastics and extrusion',
    question: 'Why does every product change generate so much waste?',
    challenge: 'After a colour change, an extrusion line produces off-shade material before the first roll passes inspection.',
    evidence: 'Check material issue records, startup scrap weights and first-off inspection notes for comparable colour changes.',
    trial: 'Ask the setter to repeat the preparation sequence from a lower-waste run. Check quality and rework alongside scrap.',
    impact: 'Reducing scrap by 20 kg per change over 25 changes would save 500 kg a month. At £3 per kg after recycling credits, that is £1,500 before trial costs.',
    action: 'Discuss scrap and rework',
  },
  {
    sector: 'textile-engineering', focus: 'traceability', name: 'Traceability', industry: 'Textiles and garments',
    question: 'Can you trace a shade complaint back to the fabric batch?',
    challenge: 'A buyer flags a colour difference in one shipment. The quality team needs to identify affected orders and show which bundles passed reinspection.',
    evidence: 'Match dispatch notes to cutting tickets, fabric lots, shift records, shade approvals and rework logs.',
    trial: 'Trace one order, flag missing references and record each corrective action, its owner and the reinspection result.',
    impact: 'Compare the time needed to answer a buyer enquiry and the number of missing records. This supports audit preparation without certifying compliance.',
    action: 'Discuss traceability and compliance',
  },
];

export default function FactoryCases({ sector }: { sector?: string }) {
  const [selected, setSelected] = useState(0);
  const item = cases.find(c => c.sector === sector) ?? cases[selected];
  return (
    <section aria-label="Illustrative factory scenarios" className="rounded-3xl border border-line bg-mint p-4 text-ink sm:p-8">
      {!sector && (
        <div role="group" aria-label="Choose a factory problem" className="mb-6 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {cases.map((c, i) => (
            <button key={c.focus} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}
              className="min-h-12 rounded-xl border border-line bg-paper px-3 py-3 text-left text-sm font-bold hover:border-forest aria-pressed:bg-[#103f35] aria-pressed:text-white">
              {c.name}
            </button>
          ))}
        </div>
      )}
      <div aria-live="polite" aria-atomic="true">
        <p className="text-sm font-semibold text-forest">Illustrative factory scenario · {item.industry}</p>
        <h2 className="mt-2 max-w-3xl font-display text-2xl font-bold tracking-tight sm:text-3xl">{item.question}</h2>
        <dl className="my-5 grid gap-3 md:grid-cols-2">
          {[
            ['The challenge', item.challenge], ['Records to check', item.evidence],
            ['Change to test', item.trial], ['Potential impact', item.impact],
          ].map(([label, copy]) => (
            <div key={label} className="rounded-2xl border border-line bg-paper p-5">
              <dt className="font-bold text-forest">{label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{copy}</dd>
            </div>
          ))}
        </dl>
        <a className="inline-block rounded-xl bg-[#103f35] px-5 py-3 text-sm font-bold text-white hover:bg-[#175949]" href={'/contact/?focus=' + item.focus}>{item.action}</a>
      </div>
    </section>
  );
}
