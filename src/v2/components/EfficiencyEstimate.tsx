import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface ScenarioDef {
  id: string;
  label: string;
  action: string;
  unit: string;
  occurrencesLabel: string;
  material: boolean;
  outputUnit: string;
  cashQuestion: string;
  cashRateLabel: string;
  sample: {
    baseline: string;
    target: string;
    runs: string;
    rate: string;
  };
}

const SCENARIOS: ScenarioDef[] = [
  {
    id: 'changeover',
    label: 'Faster changeovers',
    action: 'Stage the next tool while the current job runs.',
    unit: 'minutes per changeover',
    occurrencesLabel: 'Comparable changeovers per year',
    material: false,
    outputUnit: 'hours of setup time freed',
    cashQuestion: 'Cash check: Do freed hours replace paid overtime or fill backed-up orders?',
    cashRateLabel: 'Verified hourly overtime or margin rate (£/h), optional',
    sample: { baseline: '45', target: '30', runs: '400', rate: '' },
  },
  {
    id: 'startup',
    label: 'Less startup waste',
    action: 'Trial the setup used on a comparable run with less startup waste.',
    unit: 'kg per startup',
    occurrencesLabel: 'Comparable startups per year',
    material: true,
    outputUnit: 'kg of startup waste avoided',
    cashQuestion: 'Cash check: Direct material purchase cost avoided, before trial costs.',
    cashRateLabel: 'Net material cost (£/kg), optional',
    sample: { baseline: '18', target: '11', runs: '250', rate: '3.20' },
  },
  {
    id: 'inspection',
    label: 'Shorter inspection queues',
    action: 'Trial a change to inspection cover when finished jobs tend to queue.',
    unit: 'minutes waiting per job',
    occurrencesLabel: 'Comparable jobs per year',
    material: false,
    outputUnit: 'hours of job waiting avoided',
    cashQuestion: 'Cash check: Does faster dispatch avoid overtime or expedite fees?',
    cashRateLabel: 'Avoided overtime or expediting rate (£/h), optional',
    sample: { baseline: '50', target: '20', runs: '300', rate: '' },
  },
];

function ScenarioCalculator({ scenario }: { scenario: ScenarioDef }) {
  const [baseline, setBaseline] = useState('');
  const [target, setTarget] = useState('');
  const [runs, setRuns] = useState('');
  const [cashRate, setCashRate] = useState('');

  const b = Number(baseline);
  const t = Number(target);
  const r = Number(runs);
  const rate = Number(cashRate);

  const isValid =
    baseline !== '' &&
    target !== '' &&
    runs !== '' &&
    [b, t, r].every((n) => Number.isFinite(n) && n >= 0) &&
    b > 0 &&
    t <= b;

  const difference = b - t;
  const pctReduction = isValid ? (difference / b) * 100 : 0;
  const annualOperationalGain = isValid ? (difference * r) / (scenario.material ? 1 : 60) : 0;

  const hasCashRate =
    cashRate !== '' && Number.isFinite(rate) && rate > 0 && isValid;
  const estimatedCashValue = hasCashRate ? annualOperationalGain * rate : null;

  const fmt = (val: number) =>
    val.toLocaleString('en-GB', { maximumFractionDigits: 2 });

  const loadExample = () => {
    setBaseline(scenario.sample.baseline);
    setTarget(scenario.sample.target);
    setRuns(scenario.sample.runs);
    setCashRate(scenario.sample.rate);
  };

  const resetInputs = () => {
    setBaseline('');
    setTarget('');
    setRuns('');
    setCashRate('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base text-slate-200">{scenario.action}</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadExample}
            className="min-h-[38px] rounded-lg border border-slate-700 bg-[#060E1A] px-3 py-1.5 text-xs font-semibold text-[#4ADE80] hover:border-[#22C55E] transition-colors whitespace-nowrap"
          >
            Load sample inputs
          </button>
          {(baseline || target || runs || cashRate) && (
            <button
              type="button"
              onClick={resetInputs}
              aria-label="Clear scenario inputs"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-800 bg-[#060E1A] px-3 py-1.5 text-xs text-slate-300 hover:border-slate-700 hover:text-white transition-colors whitespace-nowrap"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-slate-200">
          <span>Current {scenario.unit}</span>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="e.g. 45"
            value={baseline}
            onChange={(e) => setBaseline(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#060E1A] px-3.5 py-2 font-mono text-sm text-white placeholder-slate-500 tabular-nums focus:border-[#22C55E] focus:outline-none"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-slate-200">
          <span>Trial target ({scenario.unit})</span>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="e.g. 30"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#060E1A] px-3.5 py-2 font-mono text-sm text-white placeholder-slate-500 tabular-nums focus:border-[#22C55E] focus:outline-none"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-slate-200">
          <span>{scenario.occurrencesLabel}</span>
          <input
            type="number"
            min="0"
            step="1"
            placeholder="e.g. 250"
            value={runs}
            onChange={(e) => setRuns(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#060E1A] px-3.5 py-2 font-mono text-sm text-white placeholder-slate-500 tabular-nums focus:border-[#22C55E] focus:outline-none"
          />
        </label>

        <label className="grid gap-1.5 text-sm font-medium text-slate-200">
          <span>{scenario.cashRateLabel}</span>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="Leave blank to review time/kg only"
            value={cashRate}
            onChange={(e) => setCashRate(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-700 bg-[#060E1A] px-3.5 py-2 font-mono text-sm text-white placeholder-slate-500 tabular-nums focus:border-[#22C55E] focus:outline-none"
          />
        </label>
      </div>

      {/* Two strictly separated outputs: Operational Gain vs Cash Check */}
      <div aria-live="polite" className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#22C55E]/35 bg-[#060E1A] p-5">
          <p className="font-mono text-xs font-semibold text-[#4ADE80]">
            {scenario.material ? 'Material waste avoided' : 'Time freed'}
          </p>
          {isValid ? (
            <div className="mt-2 space-y-1">
              <p className="font-mono text-2xl font-bold text-white tabular-nums">
                {fmt(annualOperationalGain)} {scenario.material ? 'kg / year' : 'hours / year'}
              </p>
              <p className="text-sm text-slate-300">
                {fmt(pctReduction)}% reduction per run · {scenario.outputUnit}
              </p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-400">
              Enter a current loss above zero, a target at or below it, and comparable runs per year.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#060E1A] p-5">
          <p className="font-mono text-xs font-semibold text-slate-300">
            Cash value (kept separate)
          </p>
          {estimatedCashValue !== null ? (
            <div className="mt-2 space-y-1">
              <p className="font-mono text-2xl font-bold text-[#4ADE80] tabular-nums">
                £{fmt(estimatedCashValue)} / year
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                Before trial costs. Only counts if freed capacity avoids spend or fills paid orders.
              </p>
            </div>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {scenario.cashQuestion} Time freed only becomes cash if it lowers spending or supports extra paid work.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function EfficiencyEstimate() {
  const [selected, setSelected] = useState(0);

  return (
    <section
      aria-labelledby="efficiency-estimate-heading"
      className="rounded-3xl border border-slate-800 bg-[#0A1628] p-6 sm:p-10"
    >
      <div className="space-y-2 border-b border-slate-800 pb-6">
        <p className="font-mono text-xs font-semibold text-[#4ADE80]">
          Scenario calculator · Time freed separate from cash
        </p>
        <h2
          id="efficiency-estimate-heading"
          className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
        >
          What could one change save?
        </h2>
        <p className="max-w-2xl text-sm text-slate-300">
          Test changeover, startup waste, and inspection queue improvements with your own numbers. Keep work mix comparable and verify during the pilot.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Select an operational scenario"
        className="mt-6 flex flex-wrap gap-2.5"
      >
        {SCENARIOS.map(({ id, label }, index) => {
          const active = index === selected;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(index)}
              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                  : 'border-slate-700 bg-[#060E1A] text-slate-200 hover:border-slate-600 hover:text-white'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div key={SCENARIOS[selected].id} className="mt-6">
        <ScenarioCalculator scenario={SCENARIOS[selected]} />
      </div>
    </section>
  );
}
