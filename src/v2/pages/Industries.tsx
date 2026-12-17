import FactoryCases from '../components/FactoryCases';
import { useState } from 'react';

const INDUSTRIES = [
  {
    id: 'machining',
    name: 'Engineering parts',
    question: 'Where do bespoke parts wait for a shared fixture, a setter or first-part approval?',
    records: 'Job cards, fixture booking sheets, setup logs and first-part checks.',
    firstCheck: 'Match fixture handovers to actual job starts. Check whether staging the fixture earlier cuts repeat waits.',
  },
  {
    id: 'plastics-packaging',
    name: 'Plastics and packaging',
    question: 'Check material use at startup. Which product changes take longer to reach saleable quality?',
    records: 'Grade change sheets, material issue/return logs, and extruder temperature profiles.',
    firstCheck: 'Isolate why changeover durations swing between 20 and 75 minutes across comparable grades.',
  },
  {
    id: 'assembly',
    name: 'Assembly',
    question: 'Match job cards with test records. How long does completed work wait for inspection?',
    records: 'Assembly completion timestamps, inspection start logs, and dispatch schedules.',
    firstCheck: 'Separate time waiting in the inspection queue from actual test duration before buying equipment.',
  },
  {
    id: 'textile-engineering',
    name: 'Textile engineering',
    question: 'Can you trace a shade complaint from a shipped order to its fabric lot?',
    records: 'Dispatch notes, cutting tickets, fabric batch cards, shade approvals and rework logs.',
    firstCheck: 'Follow one order through finishing and inspection. Check whether every reworked batch has a recorded approval.',
  },
];

export default function IndustryExamples() {
  const [selected, setSelected] = useState(0);
  const current = INDUSTRIES[selected];

  return (
    <section id="industries" aria-labelledby="industry-title" className="scroll-mt-28 space-y-6">
      <div className="space-y-3">
        <h2 id="industry-title" className="font-display text-3xl font-bold text-ink">Solutions by industry</h2>
        <p className="text-lg text-muted">Choose your industry to see where to look first, which records to use and an example from the shop floor.</p>
      </div>
      <div className="rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <div role="group" aria-label="Manufacturing sectors" className="flex flex-wrap gap-2.5">
          {INDUSTRIES.map((ind, idx) => (
            <button
              key={ind.id}
              type="button"
              aria-pressed={selected === idx}
              onClick={() => setSelected(idx)}
              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors max-w-full ${
                selected === idx
                  ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                  : 'border-line bg-paper text-muted hover:border-line hover:text-ink'
              }`}
            >
              {ind.name}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-6 grid gap-6 rounded-2xl border border-line bg-paper p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="font-mono text-xs font-semibold text-forest">{current.name}</p>
            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {current.question}
            </h3>
          </div>
          <dl className="grid gap-4 border-t border-line pt-4 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-xs font-semibold text-muted">Records already on site</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{current.records}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">First diagnostic check</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{current.firstCheck}</dd>
            </div>
          </dl>
        </div>
      </div>
      <FactoryCases sector={current.id} />
    </section>
  );
}
