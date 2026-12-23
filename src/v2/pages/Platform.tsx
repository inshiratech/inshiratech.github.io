import JobReviewWalkthrough from '../components/JobReviewWalkthrough';
import FactoryCases from '../components/FactoryCases';
import React from 'react';
import { ArrowUpRight, ClipboardList, Clock3, PoundSterling, Wrench } from 'lucide-react';
import DimensionalFactorySequence from '../components/DimensionalFactorySequence';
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
          Start with one line. Inshira uses industrial AI to connect job records and shift notes so your team can see where work waits, test one practical fix, and verify the result.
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

      <section aria-labelledby="how-inshira-helps" className="rounded-3xl border border-[#376354] bg-[#102e27] p-5 text-[#f3fff9] shadow-lg sm:p-8 lg:p-10">
        <div className="grid items-center gap-5 lg:grid-cols-2 lg:gap-10">
          <h2 id="how-inshira-helps" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">How Inshira helps on the line</h2>
          <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#50786b] bg-[#1b4136] p-4">
            <Clock3 size={20} className="mt-0.5 shrink-0 text-[#a3f3ca]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#e2f6ec]">Two bespoke orders show as in progress. On the floor, one crew is waiting for a shared assembly jig.</p>
          </div>
        </div>

        <ol className="mt-6 grid gap-3 md:grid-cols-3 lg:gap-4">
          <li className="min-w-0 rounded-2xl bg-[#f7fcf8] p-5 text-ink">
            <span className="mb-4 inline-flex rounded-xl bg-mint-raised p-2.5 text-forest">
              <ClipboardList size={22} aria-hidden="true" />
            </span>
            <h3 className="font-display text-base font-bold">Spot the double booking</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Line up job cards, jig handovers and actual start times to see where the two orders overlapped.</p>
          </li>
          <li className="min-w-0 rounded-2xl bg-[#f7fcf8] p-5 text-ink">
            <span className="mb-4 inline-flex rounded-xl bg-mint-raised p-2.5 text-forest">
              <Wrench size={22} aria-hidden="true" />
            </span>
            <h3 className="font-display text-base font-bold">Trial a fix with the shift team</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Confirm the clash with the crew. Reserve the jig by job and have parts ready before handover.</p>
          </li>
          <li className="min-w-0 rounded-2xl bg-[#dcf1e4] p-5 text-ink">
            <span className="mb-4 inline-flex rounded-xl bg-[#c3e5d2] p-2.5 text-forest">
              <PoundSterling size={22} aria-hidden="true" />
            </span>
            <h3 className="font-display text-base font-bold">Measure the impact</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Compare similar shifts before and after. Value avoided overtime at the actual rate and report assembly time freed separately.</p>
          </li>
        </ol>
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

      <JobReviewWalkthrough />

      {/* Dimensional Animated Factory Sequence */}
      <DimensionalFactorySequence />
      <div className="rounded-2xl border border-line bg-paper p-6 text-ink">
        <h2 className="font-display text-2xl font-bold">What happens after the trial?</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted">The shift lead records what changed and which jobs it suits. Operations checks whether the improvement lasts. Finance checks whether released hours reduced overtime or helped fill extra orders, after allowing for extra costs.</p>
        <a className="mt-4 inline-block font-semibold text-forest underline" href="/solutions/">Explore the six stages of continuous improvement</a>
      </div>

      <FactoryCases />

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
