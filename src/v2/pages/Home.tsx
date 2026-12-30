import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import CinematicJourney from '../components/CinematicJourney';
import DimensionalFactorySequence from '../components/DimensionalFactorySequence';
import LossTimelineChart from '../components/LossTimelineChart';
import FactoryScenarioExplorer from '../components/FactoryScenarioExplorer';
import CaseEvidence from '../components/CaseEvidence';
import { BLOG_POSTS } from '../data/inshiraData';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const LOSS_AREAS = [
  {
    id: 'between-jobs',
    title: 'Between jobs',
    summary: 'The next tool is still in the toolroom. To ship on Friday, you pay for a Saturday shift.',
    evidence: 'Compare when the last good part came off and when the next one passed. Check payroll to see how much overtime a shorter setup could avoid.',
  },
  {
    id: 'at-startup',
    title: 'At startup',
    summary: 'The job hits its target by the end of the run, but you’ve already scrapped material getting it started.',
    evidence: 'Compare startup scrap on similar runs. Multiply the avoidable kilos by what you pay per kilo after scrap recovery.',
  },
  {
    id: 'before-dispatch',
    title: 'Before dispatch',
    summary: 'The order is built but misses the courier while it waits for inspection. Now you’re paying for a special delivery.',
    evidence: 'Compare queue time with test time and check what you actually spent on extra freight or overtime.',
  },
  {
    id: 'missing-parts',
    title: 'Missing parts',
    summary: 'Assembly stops halfway through an order because the kit is missing a bought-in fitting. The crew has to pick up the job again later.',
    evidence: 'Match shortage notes to work orders and the restart time. Check whether shortages drive paid overtime or emergency supplier charges.',
  },
  {
    id: 'energy-idle',
    title: 'Energy while idle',
    summary: 'The oven stays hot through a gap in the production schedule. The line makes nothing during the gap, but electricity is still being used.',
    evidence: 'Match oven idle periods to meter readings and your tariff. Test a lower standby setting within the approved process limits and check the electricity used across the full restart.',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const [selectedLossArea, setSelectedLossArea] = useState(0);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-7xl space-y-16 px-4 py-8 sm:space-y-24 sm:px-6 lg:px-8 lg:py-12">
      {/* Preserved Homepage Opening */}
      <header className="v2-landing-hero grid items-center gap-8 rounded-[2rem] border border-line bg-gradient-to-br from-paper to-mint-raised p-6 sm:p-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:p-12">
        <div className="space-y-6">
          <p className="font-mono text-sm font-semibold text-forest">
            Industrial AI for SME manufacturers
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-extrabold leading-[1.02] tracking-[-0.06em] text-ink">
            Find where your factory loses time and money.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Inshira uses industrial AI to bring your factory records and your operators’ experience together. Find recurring losses, test a change and check what it saved.
          </p>
          <p className="text-base font-semibold text-ink">
            Start with one line and the records you already keep.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="/contact/"
              onClick={(e) => go(e, '/contact/')}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-forest px-6 py-3 text-base font-bold text-white hover:bg-[#0b412d] transition-colors whitespace-nowrap"
            >
              Book a diagnostic
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
            <a
              href="/platform/"
              onClick={(e) => go(e, '/platform/')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-semibold text-muted hover:border-line hover:text-ink transition-colors whitespace-nowrap"
            >
              Explore the platform
            </a>
          </div>
          <a href="mailto:info@inshira.co.uk" className="inline-flex min-h-11 items-center text-sm font-semibold text-forest underline underline-offset-4">Email us a question</a>
          <p className="max-w-xl border-l-2 border-forest pl-4 text-sm leading-relaxed text-muted">
            <strong className="text-ink">We keep people in the loop.</strong> We use AI to strengthen your team’s skills and give them more control over production. Replacing your workforce is never the goal.
          </p>
        </div>

        <div className="v2-hero-visual"><FactoryScenarioExplorer compact /></div>
      </header>

      <section aria-labelledby="good-units-heading" className="grid items-center gap-6 rounded-3xl border border-line bg-mint p-5 sm:p-8 lg:grid-cols-2">
        <div>
          <h2 id="good-units-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">105 produced. 80 good to ship.</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">In this example, 25 units couldn’t ship as produced. Inshira connects the records you already keep with what operators see on the floor, so you can find out what held those units back and decide what to fix first.</p>
          <a href="/contact/" onClick={(e) => go(e, '/contact/')} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-forest underline underline-offset-4">
            Book a diagnostic <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <figure>
          <div className="flex h-3 overflow-hidden rounded-full bg-[#9bb4a8]" aria-hidden="true">
            <div className="basis-[76.19%] bg-forest" />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-sm font-semibold text-ink">
            <span>80 good to ship</span>
            <span>25 held back</span>
          </figcaption>
        </figure>
      </section>

      {/* Cinematic Interactive Journey: Diagnostic -> Paid pilot -> Annual subscription */}
      <CinematicJourney onNavigate={onNavigate} />

      {/* Follow One Late Job + Job review walkthrough */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <p className="font-mono text-xs font-semibold text-forest">
            How it works
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Why a custom order starts late
          </h2>
          <ol className="space-y-3 text-base leading-relaxed text-muted">
            <li className="flex gap-3">
              <span className="font-mono text-sm font-bold text-forest tabular-nums">01.</span>
              <span>Two custom orders are marked as in progress. Both crews need the same assembly jig, so one is waiting while the schedule shows both moving.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-sm font-bold text-forest tabular-nums">02.</span>
              <span>Compare job cards with the jig handover log and the time each crew actually starts assembly. Look for orders booked onto the same jig.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-mono text-sm font-bold text-forest tabular-nums">03.</span>
              <span>Trial reserving the jig by job and staging parts before handover. Check whether the next orders start sooner and paid overtime falls.</span>
            </li>
          </ol>
          <a
            href="/platform/"
            onClick={(e) => go(e, '/platform/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            See full platform scenarios
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <figure className="rounded-3xl border border-line bg-mint p-6 sm:p-8 lg:col-span-6">
          <figcaption className="mb-5 flex items-center justify-between border-b border-line pb-4 font-display text-base font-bold text-ink">
            <span>Job review walkthrough</span>
            <span className="font-mono text-xs font-medium text-forest">Bespoke assembly</span>
          </figcaption>
          <dl className="divide-y divide-slate-800">
            {[
              ['What the job card shows', 'Job in progress'],
              ['What the handover log shows', 'Shared jig still in use'],
              ['Change to test', 'Reserve the jig and stage parts'],
              ['Cost to check', 'Paid overtime on the same work'],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <dt className="text-sm font-semibold text-muted">{label}</dt>
                <dd className="font-mono text-sm text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </section>

      {/* Dimensional Animated Factory Sequence */}
      <DimensionalFactorySequence />

      {/* Interactive Explorer: Where factories lose time and money */}
      <section
        aria-labelledby="loss-areas-heading"
        className="rounded-3xl border border-line bg-mint p-6 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-5">
            <p className="font-mono text-xs font-semibold text-forest">
              Common factory patterns
            </p>
            <h2
              id="loss-areas-heading"
              className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Where factories lose time and money
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Choose a factory problem to see what it costs and which records can tell you whether it’s worth fixing.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div role="tablist" aria-label="Common factory loss areas" className="flex flex-wrap gap-2">
              {LOSS_AREAS.map((area, idx) => (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedLossArea === idx}
                  onClick={() => setSelectedLossArea(idx)}
                  className={`min-h-[42px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedLossArea === idx
                      ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                      : 'border-line bg-paper text-muted hover:border-line hover:text-ink'
                  }`}
                >
                  {area.title}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-lg font-semibold text-ink">
                {LOSS_AREAS[selectedLossArea].summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {LOSS_AREAS[selectedLossArea].evidence}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who is it for / When is it a poor fit */}
      <section className="grid gap-6 rounded-3xl border border-line bg-mint p-6 sm:grid-cols-2 sm:p-10">
        <div className="space-y-3">
          <p className="font-mono text-xs font-semibold text-forest">Your starting point</p>
          <h2 className="font-display text-2xl font-bold text-ink">Start with what you have</h2>
          <p className="text-base leading-relaxed text-muted">
            Use exports from your ERP or MES, spreadsheets or paper shift notes. If you have no usable records, start by walking one line with your team and recording a few typical jobs. You can begin without new sensors. If you manage several sites, test one change at one site before rolling it out.
          </p>
        </div>
        <div className="space-y-3 border-t border-line pt-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0">
          <p className="font-mono text-xs font-semibold text-muted">On the shop floor</p>
          <h2 className="font-display text-2xl font-bold text-ink">Keep what works across shifts</h2>
          <p className="text-base leading-relaxed text-muted">
            When a setter finds a faster way to prepare a job, record what changed, why it worked and when to use it. The next shift can try it and check whether the improvement holds.
          </p>
        </div>
      </section>

      {/* Interactive Day/Week/Year Loss Chart */}
      <LossTimelineChart />

      {/* Field Evidence */}
      <div className="space-y-5">
        <CaseEvidence />
        <div className="flex flex-wrap items-center justify-between gap-4 px-1">
          <a
            href="/case-studies/"
            onClick={(e) => go(e, '/case-studies/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
          >
            View case studies & diagnostic patterns
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a
            href="/industries/"
            onClick={(e) => go(e, '/industries/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink hover:underline"
          >
            Explore by industry
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Knowledge Hub Contrast Band */}
      <section className="rounded-3xl bg-[#E9F3EE] p-6 text-[#071A14] sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-bold text-[#0F6E43]">Engineering Library</p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Knowledge Hub
            </h2>
            <p className="max-w-2xl text-base text-[#1B3A2F]">
              Looking into downtime, changeovers, legacy PLC integration, or material waste? Read a guide written for your line.
            </p>
          </div>
          <a
            href="/resources/"
            onClick={(e) => go(e, '/resources/')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#071A14] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F3529] transition-colors whitespace-nowrap shrink-0"
          >
            Browse all guides
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <ul className="mt-8 divide-y divide-[#B8D4C7] border-y border-[#B8D4C7]">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <a
                href={`/resources/${post.slug}/`}
                onClick={(e) => go(e, `/resources/${post.slug}/`)}
                className="group flex items-center justify-between gap-5 py-5 transition-colors hover:text-[#0F6E43]"
              >
                <div className="space-y-1">
                  <span className="block font-display text-lg font-bold leading-snug group-hover:underline">
                    {post.title}
                  </span>
                  <span className="block text-xs text-[#2B5445]">
                    {post.category} · {post.publishDate} · {post.readingTime}
                  </span>
                </div>
                <ArrowUpRight aria-hidden="true" className="shrink-0" size={20} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
