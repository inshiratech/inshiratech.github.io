import { useState } from 'react';

const examples = [
  { label: 'Faster changeovers', action: 'Stage the next tool while the current job runs.', unit: 'minutes per changeover', occurrences: 'Comparable changeovers per year', material: false },
  { label: 'Less startup waste', action: 'Trial the setup used on a comparable run with less startup waste.', unit: 'kg per startup', occurrences: 'Comparable startups per year', material: true },
  { label: 'Shorter inspection queues', action: 'Trial a change to inspection cover when jobs tend to queue.', unit: 'minutes waiting per job', occurrences: 'Comparable jobs per year', material: false },
];

function Scenario({ example }: { example: typeof examples[number] }) {
  const [baseline, setBaseline] = useState('');
  const [target, setTarget] = useState('');
  const [runs, setRuns] = useState('');
  const [cost, setCost] = useState('');
  const valid = [baseline, target, runs].every(value => value !== '' && Number.isFinite(Number(value)) && Number(value) >= 0)
    && Number(baseline) > 0 && Number(target) <= Number(baseline);
  const difference = Number(baseline) - Number(target);
  const annual = difference * Number(runs) / (example.material ? 1 : 60);
  const showCost = cost !== '' && Number.isFinite(Number(cost)) && Number(cost) >= 0;
  const format = (value: number) => value.toLocaleString('en-GB', { maximumFractionDigits: 2 });
  return <div className="space-y-4">
    <p>{example.action}</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {[
        ['Current ' + example.unit, baseline, setBaseline],
        ['Trial target in ' + example.unit, target, setTarget],
        [example.occurrences, runs, setRuns],
        ...(example.material ? [['Net material cost per kg (£), optional', cost, setCost] as const] : []),
      ].map(([label, value, setter]) => <label key={label} className="grid gap-1">
        {label}
        <input className="min-w-0 rounded-lg border border-slate-500 bg-slate-950 p-2 text-white" type="number" min="0" step="any" value={value} onChange={event => setter(event.target.value)} />
      </label>)}
    </div>
    <p aria-live="polite" className="text-teal-200">
      {valid && Number.isFinite(annual) ? `Potential reduction: ${format(difference / Number(baseline) * 100)}% for this measure. ${format(annual)} ${example.material ? 'kg of startup waste avoided' : example.label === 'Shorter inspection queues' ? 'hours of job waiting avoided' : 'hours of setup time freed'} per year.` : 'Enter a current loss above zero, a target at or below it, and the number of comparable runs.'}
      {valid && example.material && showCost && Number.isFinite(annual * Number(cost)) && ` Estimated annual material value: £${format(annual * Number(cost))}, before trial costs.`}
    </p>
    <p className="text-sm text-slate-300">Estimate from your inputs. Keep the work mix comparable and verify the result during the pilot. Time freed only becomes cash value if it changes spending or supports extra paid work.</p>
  </div>;
}

export default function EfficiencyEstimate() {
  const [selected, setSelected] = useState(0);
  return <section className="space-y-5 rounded-3xl border border-teal-500/40 bg-slate-900 p-6 sm:p-10">
    <h2 className="text-3xl font-semibold">What could one change save?</h2>
    <div role="group" aria-label="Select a scenario" className="flex flex-wrap gap-3">
      {examples.map(({label}, index) => <button type="button" key={label} aria-pressed={index === selected} className="rounded-full border px-4 py-2 aria-pressed:bg-teal-200 aria-pressed:text-slate-950" onClick={() => setSelected(index)}>{label}</button>)}
    </div>
    <div key={selected}><Scenario example={examples[selected]} /></div>
  </section>;
}
