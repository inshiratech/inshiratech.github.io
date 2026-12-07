import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import DimensionalFactorySequence from '../components/DimensionalFactorySequence';
import FactoryScenarioExplorer from '../components/FactoryScenarioExplorer';
import EfficiencyEstimate from '../components/EfficiencyEstimate';

interface PlatformPageProps {
  onNavigate: (path: string) => void;
}

export default function PlatformPage({ onNavigate }: PlatformPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:space-y-20 sm:px-6 lg:px-8">
      <header className="space-y-5 border-b border-line pb-10">
        <p className="font-mono text-xs font-semibold text-forest">
          Platform · Works alongside core systems · No new sensors
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          See what held up the job
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          Start with one line. Inshira brings job records and shift notes together so your team can see where work waits, test one practical fix, and verify the result.
        </p>
        <a
          href="/contact/"
          onClick={(e) => go(e, '/contact/')}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-[#041019] hover:bg-[#4ADE80] transition-colors whitespace-nowrap"
        >
          Share data for a joint review
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </header>

      <section aria-labelledby="how-inshira-helps" className="space-y-5 rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <h2 id="how-inshira-helps" className="font-display text-2xl font-bold text-ink sm:text-3xl">How Inshira helps on the line</h2>
        <p className="max-w-3xl text-base leading-relaxed text-muted">A CNC job card says the job is running. The first-part check says cutting started late. Here’s how Inshira helps the team work out what happened.</p>
        <dl className="grid gap-5 md:grid-cols-3">
          <div className="space-y-2 border-t border-line pt-4">
            <dt className="font-semibold text-forest">Find where time went</dt>
            <dd className="text-sm leading-relaxed text-muted">Put job cards, first-part checks and the setter rota on the same timeline. Flag shifts where two cells needed the setter at once.</dd>
          </div>
          <div className="space-y-2 border-t border-line pt-4">
            <dt className="font-semibold text-forest">Choose a change with the shift team</dt>
            <dd className="text-sm leading-relaxed text-muted">Ask the setter what happened. If both setups needed cover at once, trial staggering the first jobs without changing the production targets.</dd>
          </div>
          <div className="space-y-2 border-t border-line pt-4">
            <dt className="font-semibold text-forest">Check what changed in pounds</dt>
            <dd className="text-sm leading-relaxed text-muted">Compare similar shifts before and after. Count fewer paid overtime hours at the actual rate. Report spindle time freed separately.</dd>
          </div>
        </dl>
      </section>

      {/* From records to a trial */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          From records to a trial
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['01. Follow the job', 'Compare planned and actual times to find a gap that keeps appearing.'],
            ['02. Check with the shift team', 'Ask the people who ran those jobs what happened during the gap.'],
            ['03. Test a change', 'Choose a change and agree how to measure it before the pilot begins.'],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-2xl border border-line bg-mint p-6">
              <h3 className="font-display text-lg font-bold text-forest">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job review walkthrough (concise label, no repeated disclaimer) */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          What you see
        </h2>
        <figure className="overflow-hidden rounded-3xl border border-line bg-mint">
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-mint-raised px-6 py-4">
            <span className="font-display text-base font-bold text-ink">
              Job review walkthrough
            </span>
            <span className="font-mono text-xs text-forest">
              Stage-level diagnostic view
            </span>
          </figcaption>
          <dl className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
            <div className="space-y-2">
              <dt className="font-mono text-xs font-semibold text-forest">Where work waits</dt>
              <dd className="text-lg font-bold text-ink">Between jobs</dd>
              <dd className="text-sm leading-relaxed text-muted">
                Setup is still underway after the last good part leaves the line.
              </dd>
            </div>
            <div className="space-y-2">
              <dt className="font-mono text-xs font-semibold text-forest">Likely reason</dt>
              <dd className="text-lg font-bold text-ink">Next tool still being prepared</dd>
              <dd className="text-sm leading-relaxed text-muted">
                The shift note points to a tooling wait. Check it with the operator.
              </dd>
            </div>
            <div className="space-y-2">
              <dt className="font-mono text-xs font-semibold text-forest">What it could cost</dt>
              <dd className="text-lg font-bold text-ink">Line time and possible overtime</dd>
              <dd className="text-sm leading-relaxed text-muted">
                Check which repeat setups push work into paid overtime. Use the payroll rate and the hours you could actually avoid to estimate the annual cost.
              </dd>
            </div>
          </dl>
        </figure>
      </section>

      {/* Dimensional Animated Factory Sequence */}
      <DimensionalFactorySequence />

      {/* Actionable Changeover, Startup Waste & Inspection Explorer + Calculator */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-forest">
            Interactive line scenarios
          </p>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-4xl">
            Inspect changeover, startup waste, and inspection delays
          </h2>
        </div>
        <FactoryScenarioExplorer />
      </section>

      <EfficiencyEstimate />

      {/* Ways to get started & What the diagnostic delivers */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-5 rounded-3xl border border-line bg-mint p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-ink">What data we need</h2>
          <dl className="divide-y divide-slate-800">
            {[
              ['Job records', 'Production records, job finish times, and first good part records.'],
              ['Shift records', 'Shift notes, setup sheets, and paper logs.'],
              ['System exports', 'Use ERP or MES exports and spreadsheets. Start without new sensors or a live connection to machine controls.'],
              ['No usable records yet', 'Walk one line with your team and record start, finish and wait times for a few typical jobs. Use that as the baseline.'],
            ].map(([dt, dd]) => (
              <div key={dt} className="py-4">
                <dt className="font-semibold text-forest">{dt}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{dd}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-5 rounded-3xl border border-line bg-mint p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-ink">What the diagnostic delivers</h2>
          <dl className="divide-y divide-slate-800">
            {[
              ['Biggest losses', 'Where time or material goes, ranked in plain English.'],
              ['Estimated annual impact', 'Put a £ figure on avoidable overtime, scrap or rush freight where your records support it. See the assumptions behind each estimate.'],
              ['What to fix first', 'The first change worth testing. We agree a review date once we have checked sample records.'],
            ].map(([dt, dd]) => (
              <div key={dt} className="py-4">
                <dt className="font-semibold text-forest">{dt}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Team time needed & Review timing */}
      <section className="space-y-6 rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Time needed from your team
          </h2>
          <p className="text-sm text-muted">
            For planning, allow around two hours of staff time across the three activities below. Production keeps running throughout.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['People · ~30 minutes', 'Speak briefly with the person who runs the line.'],
            ['Records · ~60 minutes', 'Gather a sample of the job and shift records you already keep.'],
            ['Process walk · ~30 minutes', 'Follow a single job on the floor while normal production continues.'],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-2xl border border-line bg-paper p-5">
              <h3 className="font-mono text-sm font-bold text-forest">{title}</h3>
              <p className="mt-2 text-sm text-muted">{copy}</p>
            </div>
          ))}
        </div>
        <p className="border-t border-line pt-5 text-sm leading-relaxed text-muted">
          <strong className="text-ink">When will we have an answer?</strong> During the diagnostic we check how often comparable jobs run. Before any paid pilot starts, we agree a review date that gives your team enough runs for a fair comparison.
        </p>
      </section>
    </article>
  );
}
