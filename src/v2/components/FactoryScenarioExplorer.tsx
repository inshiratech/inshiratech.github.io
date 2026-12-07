import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface ScenarioItem {
  id: string;
  label: string;
  question: string;
  decision: string;
  records: string;
  measure: string;
  valueCheck: string;
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: 'setup',
    label: 'Changeover',
    question: 'Can we fit another order into this shift?',
    decision:
      'Try staging the next tool while the current job is running. Check whether the line that limits output gains usable time.',
    records: 'Setup sheet, job finish times, and first good part records.',
    measure:
      'Compare the gap from the last good part to the next good part for the same product change and staffing level.',
    valueCheck:
      'Count extra orders only if there is demand and the next operation can take them.',
  },
  {
    id: 'startup',
    label: 'Startup waste',
    question: 'Why does a repeat order use more material?',
    decision:
      'Check which product changes consume the most material before the first accepted part. Trial the setup used on a comparable run.',
    records: 'Batch sheet, material issued and returned, and first-off inspection record.',
    measure:
      'Compare startup waste per changeover for the same material grade and product. Keep steady-run scrap separate.',
    valueCheck:
      'Value a verified reduction at actual material cost, allowing for scrap recovery and any trial cost.',
  },
  {
    id: 'inspection',
    label: 'Inspection',
    question: 'Would another machine really clear the backlog?',
    decision:
      'Check whether completed jobs are waiting for inspection. Trial a change to test coverage before approving equipment spend.',
    records: 'Assembly completion times, inspection start times, and dispatch records for the same jobs.',
    measure:
      'Separate time in the inspection queue from time under test. Compare similar orders and staffing across shifts.',
    valueCheck:
      'Check whether dispatch improves or paid overtime falls. A shorter queue alone is a time saving.',
  },
];

const STATIONS = [
  { x: 105, y: 112, height: 34, tag: '01' },
  { x: 215, y: 152, height: 52, tag: '02' },
  { x: 325, y: 192, height: 28, tag: '03' },
];

export default function FactoryScenarioExplorer({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const scenario = SCENARIOS[selected];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((idx + 1) % SCENARIOS.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((idx - 1 + SCENARIOS.length) % SCENARIOS.length);
    }
  };

  return (
    <div
      className={`v2-factory-panel rounded-3xl border border-line bg-mint ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs font-semibold text-forest">
          Explore the production line
        </p>
        <div
          role="tablist"
          aria-label="Choose a production stage"
          className="flex flex-wrap gap-2"
        >
          {SCENARIOS.map(({ id, label }, index) => {
            const active = selected === index;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                    : 'border-line bg-paper text-muted hover:border-line hover:text-ink'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Isometric Line Visual */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-paper p-3 sm:p-4">
        <svg
          viewBox="0 0 430 250"
          aria-hidden="true"
          focusable="false"
          className="mx-auto block h-auto w-full max-w-[34rem]"
        >
          <polygon
            points="14,116 128,62 414,178 296,236"
            fill="#0D1F38"
            stroke="#24446B"
            strokeWidth="1.2"
          />
          <polyline
            points="105,112 215,152 325,192"
            fill="none"
            stroke="#1F3E64"
            strokeWidth="3"
          />
          <polyline
            points={STATIONS.slice(0, selected + 1)
              .map((s) => `${s.x},${s.y}`)
              .join(' ')}
            fill="none"
            stroke="#4ADE80"
            strokeWidth="3"
            className="animate-flow-dash"
          />
          {STATIONS.map(({ x, y, height, tag }, index) => {
            const active = index === selected;
            return (
              <g
                key={tag}
                transform={`translate(${x} ${y})`}
                onClick={() => setSelected(index)}
                style={{ cursor: 'pointer' }}
              >
                <polygon points="-32,8 0,-7 38,8 4,24" fill="#030812" opacity="0.7" />
                <polygon
                  points={`-34,0 0,15 0,${15 - height} -34,-${height}`}
                  fill={active ? '#22C55E' : '#163254'}
                  stroke={active ? '#86EFAC' : '#2D527C'}
                  strokeWidth="1"
                />
                <polygon
                  points={`0,15 35,-1 35,-${height + 1} 0,${15 - height}`}
                  fill={active ? '#16A34A' : '#102540'}
                  stroke={active ? '#4ADE80' : '#24446B'}
                  strokeWidth="1"
                />
                <polygon
                  points={`-34,-${height} 0,-${height + 16} 35,-${height + 1} 0,${15 - height}`}
                  fill={active ? '#4ADE80' : '#1E436E'}
                  stroke={active ? '#DCFCE7' : '#3B6899'}
                  strokeWidth="1.2"
                />
                <text
                  x="0"
                  y={-height + 3}
                  textAnchor="middle"
                  className="font-mono text-[10px] font-bold"
                  fill={active ? '#041019' : '#CBD5E1'}
                >
                  {tag}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live explanation */}
      <div aria-live="polite" className="mt-4 space-y-2">
        <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
          {scenario.question}
        </h3>
        <p className="text-sm leading-relaxed text-muted">{scenario.decision}</p>
      </div>

      {/* Expandable Evidence Check */}
      <div className="mt-4 border-t border-line/80 pt-3">
        <button
          type="button"
          onClick={() => setDetailsOpen((prev) => !prev)}
          aria-expanded={detailsOpen}
          className="flex w-full items-center justify-between py-1 text-left text-xs font-semibold text-forest hover:text-ink transition-colors"
        >
          <span>Evidence and value check</span>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`transition-transform ${detailsOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {detailsOpen && (
          <dl className="mt-3 grid gap-3 rounded-xl border border-line bg-paper p-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-ink">Records</dt>
              <dd className="mt-1 leading-relaxed text-muted">{scenario.records}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Comparison</dt>
              <dd className="mt-1 leading-relaxed text-muted">{scenario.measure}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Value check</dt>
              <dd className="mt-1 leading-relaxed text-muted">{scenario.valueCheck}</dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}
