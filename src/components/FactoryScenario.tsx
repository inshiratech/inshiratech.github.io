import { useState } from 'react';

const scenarios = [
  {
    label: 'Setup', question: 'Can we fit another order into this shift?',
    decision: 'Try staging the next tool while the current job is running. Check whether the line that limits output gains usable time.',
    records: 'Setup sheet, job finish times and first good part records.',
    measure: 'Compare the gap from the last good part to the next good part for the same product change and staffing level.',
    value: 'Count extra orders only if there is demand and the next operation can take them.',
  },
  {
    label: 'Startup', question: 'Why does a repeat order use more material?',
    decision: 'Check which product changes consume the most material before the first accepted part. Trial the setup used on a comparable run.',
    records: 'Batch sheet, material issued and returned, and first-off inspection record.',
    measure: 'Compare startup waste per changeover for the same material grade and product. Keep steady-run scrap separate.',
    value: 'Value a verified reduction at the actual material cost, allowing for scrap recovery and any extra trial cost.',
  },
  {
    label: 'Inspection', question: 'Would another machine really clear the backlog?',
    decision: 'Check whether completed jobs are waiting for inspection. Trial a change to test coverage before approving equipment spend.',
    records: 'Assembly completion times, inspection start times and dispatch records for the same jobs.',
    measure: 'Separate time in the inspection queue from time under test. Compare similar orders and staffing across shifts.',
    value: 'Check whether dispatch improves or paid overtime falls. A shorter queue alone is a time saving.',
  },
];

const stations = [
  { x: 91, y: 96, height: 29 },
  { x: 191, y: 136, height: 48 },
  { x: 291, y: 176, height: 22 },
];

export default function FactoryScenario() {
  const [selected, setSelected] = useState(0);
  const scenario = scenarios[selected];
  return <section className="factory-scene" aria-label="Illustrative factory decisions">
    <p className="factory-scene-caption">Illustrative production line</p>
    <svg viewBox="0 0 390 250" aria-hidden="true" focusable="false" className="factory-model">
      <path d="M12 112 114 66 378 178 276 230Z" fill="#123c39" stroke="#438478"/>
      <path d="m12 112 264 118 102-52v8l-102 53L12 120Z" fill="#071c1c"/>
      <path d="m32 111 72-32 247 103-71 33Z" fill="none" stroke="#44867b" strokeDasharray="3 5"/>
      {stations.map(({ x, y, height }, index) => <g key={x} transform={`translate(${x} ${y})`}>
        <g className={index === selected ? 'factory-unit factory-unit-active' : 'factory-unit'}>
          <path d="m-32 8 37-17 43 18-38 18Z" fill="#071e20"/>
          <path d={`M-35 0 0 15v-${height}l-35-15Z`} fill="var(--machine-front)" />
          <path d={`M0 15 36-1v-${height}L0 ${15-height}Z`} fill="var(--machine-side)" />
          <path d={`M-35 -${height} 0 ${-height-16} 36 ${-height-1} 0 ${15-height}Z`} fill="var(--machine-top)" />
          <g transform={`translate(0 ${-height})`}>
            {index === 0 && <path d="m-17 -3 12-5 17 7-12 5Z" fill="#214644" stroke="#a3cab9"/>}
            {index === 1 && <><path d="m-18 -2 20-9 16 7-20 9Z" fill="#264c48"/><path d="m-19 10 12 5v9l-12-5Z" fill="#10332e"/></>}
            {index === 2 && <><path d="M6 1v-14l15-7v14Z" fill="#c5ebe0"/><path d="m9-3 9-4v-7l-9 4Z" fill="#264c48"/></>}
          </g>
        </g>
      </g>)}
    </svg>
    <div role="group" aria-label="Choose a production stage" className="factory-switch">
      {scenarios.map(({ label }, index) => <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>{label}</button>)}
    </div>
    <div aria-live="polite" className="factory-decision">
      <h2>{scenario.question}</h2><p>{scenario.decision}</p>
    </div>
    <details key={selected}>
      <summary>Evidence and value calculation</summary>
      <dl>{[['Records', scenario.records], ['Comparison', scenario.measure], ['Value check', scenario.value]].map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
    </details>
  </section>;
}
