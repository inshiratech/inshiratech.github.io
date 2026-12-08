import { useState } from 'react';

const PRESETS = [15, 30, 45, 60];
const OVERTIME_EXAMPLE = { minutesPerDay: 90, avoidableShare: "80", overtimeRate: "80" };

export default function LossTimelineChart() {
  const [minutesPerDay, setMinutesPerDay] = useState(30);
  const [avoidableShare, setAvoidableShare] = useState('100');
  const [overtimeRate, setOvertimeRate] = useState('');
  const annualHours = minutesPerDay * 250 / 60;
  const share = Number(avoidableShare);
  const rate = Number(overtimeRate);
  const annualCost = annualHours * share / 100 * rate;
  const hasEstimate = overtimeRate !== '' && avoidableShare !== '' && share >= 0 && share <= 100 && rate >= 0 && Number.isFinite(annualCost);

  const periods = [
    { label: 'Day', days: 1, note: 'Single shift delay' },
    { label: 'Five-day week', days: 5, note: 'Standard production week' },
    { label: 'Year (250 working days)', days: 250, note: 'Full operating year' },
  ];

  const maxYearHours = (120 * 250) / 60; // 500 h max scale

  const formatHours = (hours: number) =>
    hours.toLocaleString('en-GB', {
      minimumFractionDigits: hours % 1 === 0 ? 0 : 1,
      maximumFractionDigits: 2,
    });

  return (
    <section
      aria-labelledby="loss-chart-heading"
      className="rounded-3xl border border-line bg-mint p-6 sm:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-5">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold tracking-wide text-forest">
              Compounding delay calculator
            </p>
            <h2
              id="loss-chart-heading"
              className="font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Small losses add up fast
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Adjust the daily delay below to see how an ordinary wait at changeover or inspection compounds across a week and a 250-day working year.
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-line bg-paper p-5">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="daily-minutes-slider" className="text-sm font-semibold text-ink">
                Minutes lost per day
              </label>
              <span className="font-mono text-2xl font-bold text-forest tabular-nums">
                {minutesPerDay} min
              </span>
            </div>

            <input
              id="daily-minutes-slider"
              type="range"
              min={0}
              max={120}
              step={5}
              value={minutesPerDay}
              onChange={(e) => setMinutesPerDay(Number(e.target.value))}
              aria-valuemin={0}
              aria-valuemax={120}
              aria-valuenow={minutesPerDay}
              className="h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-mint-raised accent-[#22C55E]"
            />

            <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 font-mono text-xs text-muted tabular-nums">
              <span>0 min</span>
              <span>30 min (default)</span>
              <span>60 min</span>
              <span>120 min</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-2" role="group" aria-label="Preset daily delay values">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setMinutesPerDay(preset)}
                  aria-pressed={minutesPerDay === preset}
                  className={`min-h-[38px] rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                    minutesPerDay === preset
                      ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                      : 'border-line bg-mint text-muted hover:border-line hover:text-ink'
                  }`}
                >
                  {preset} min/day
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-2xl bg-[#102e27] p-5 text-[#f3fff9]">
            <h3 className="font-display text-lg font-bold">What a late start can cost</h3>
            <p className="text-sm leading-relaxed">A bespoke assembly crew waits for a shared jig. When the work runs late, two people stay behind to finish the order.</p>
            <p className="font-display text-3xl font-bold text-[#a3f3ca]">£24,000 a year</p>
            <p className="text-sm leading-relaxed">Worked example: 90 minutes lost per day × 250 days × 80% recoverable as paid overtime × £80 per crew-hour (two people at £40 each). Before the cost of making the change.</p>
            <button
              type="button"
              className="min-h-[44px] rounded-xl bg-[#a3f3ca] px-4 py-2 text-sm font-bold text-[#102e27] hover:bg-white focus-visible:outline-white"
              onClick={() => {
                setMinutesPerDay(OVERTIME_EXAMPLE.minutesPerDay);
                setAvoidableShare(OVERTIME_EXAMPLE.avoidableShare);
                setOvertimeRate(OVERTIME_EXAMPLE.overtimeRate);
              }}
            >
              Use these figures
            </button>
          </div>
        </div>

        {/* Interactive Chart Bars */}
        <div
          aria-live="polite"
          className="space-y-5 rounded-2xl border border-line bg-paper p-6 lg:col-span-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line/80 pb-4">
            <h3 className="font-display text-base font-bold text-ink">
              Cumulative time lost across operating horizons
            </h3>
            <span className="font-mono text-xs text-muted tabular-nums">
              Based on 250 working days / year
            </span>
          </div>

          <div className="space-y-6">
            {periods.map((period, idx) => {
              const hours = (minutesPerDay * period.days) / 60;
              // Scale bar cleanly against each period's sensible ceiling or relative annual scale
              const barPct =
                idx === 2
                  ? Math.min(100, (hours / maxYearHours) * 100)
                  : idx === 1
                  ? Math.min(100, (hours / 10) * 100)
                  : Math.min(100, (hours / 2) * 100);

              return (
                <div key={period.label} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <span className="text-sm font-semibold text-ink">{period.label}</span>
                      <span className="ml-2 text-xs text-muted">{period.note}</span>
                    </div>
                    <strong className="font-mono text-lg font-bold text-forest tabular-nums sm:text-xl">
                      {formatHours(hours)} h
                    </strong>
                  </div>

                  <div
                    aria-hidden="true"
                    className="h-4 w-full overflow-hidden rounded-lg bg-mint-raised"
                  >
                    <div
                      className="h-full rounded-lg bg-[#22C55E] transition-[width] duration-200 ease-out"
                      style={{ width: `${Math.max(hours > 0 ? 2 : 0, barPct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-line bg-mint p-4 text-sm text-muted">
            At <span className="font-mono font-semibold text-ink tabular-nums">{minutesPerDay} minutes</span> lost per day, that equals{' '}
            <span className="font-mono font-semibold text-forest tabular-nums">
              {formatHours((minutesPerDay * 250) / 60)} hours
            </span>{' '}
            over 250 working days, equivalent to{' '}
            <span className="font-mono font-semibold text-ink tabular-nums">
              {formatHours(((minutesPerDay * 250) / 60) / 8)}
            </span>{' '}
            full 8-hour shifts on one line alone.
          </div>
          <fieldset className="space-y-3 rounded-xl border border-line bg-mint p-4">
            <legend className="px-1 font-semibold text-ink">What could those hours cost?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1 text-sm font-semibold">Share that could avoid paid overtime (%)
                <input type="number" min="0" max="100" value={avoidableShare} onChange={event => setAvoidableShare(event.target.value)} className="w-full rounded-lg border border-line bg-paper px-3 py-2" />
              </label>
              <label className="grid gap-1 text-sm font-semibold">Overtime cost (£ per hour for the team affected)
                <input type="number" min="0" step="0.01" value={overtimeRate} onChange={event => setOvertimeRate(event.target.value)} className="w-full rounded-lg border border-line bg-paper px-3 py-2" />
              </label>
            </div>
            <p aria-live="polite" className="font-semibold text-forest">
              {hasEstimate ? annualCost.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 2 }) + ' potential annual overtime cost avoided' : 'Enter your overtime rate to see the annual estimate.'}
            </p>
            <p className="text-sm text-muted">Use the share of lost time you can realistically turn into less paid overtime. The estimate is before the cost of making the change.</p>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
