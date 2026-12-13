import TextileTraceability from '../components/TextileTraceability';
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface IndustriesPageProps {
  onNavigate: (path: string) => void;
}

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

export default function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  const [selected, setSelected] = useState(0);
  const current = INDUSTRIES[selected];

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-5 border-b border-line pb-10">
        <p className="font-mono text-xs font-semibold text-forest">
          Industries · Start without new sensors
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          Where to look in your factory
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          Making engineering parts in short runs? Start with repeated setups and overtime. Choose your sector to see which records to bring.
        </p>
      </header>

      <section className="rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <div role="tablist" aria-label="Manufacturing sectors" className="flex flex-wrap gap-2.5">
          {INDUSTRIES.map((ind, idx) => (
            <button
              key={ind.id}
              type="button"
              role="tab"
              aria-selected={selected === idx}
              onClick={() => setSelected(idx)}
              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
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
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {current.question}
            </h2>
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
      </section>

      <div className="flex flex-wrap items-center gap-6">
        <a
          href="/contact/"
          onClick={(e) => go(e, '/contact/')}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-[#041019] hover:bg-[#4ADE80] transition-colors whitespace-nowrap"
        >
          Book a diagnostic
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a
          href="/case-studies/"
          onClick={(e) => go(e, '/case-studies/')}
          className="text-sm font-semibold text-forest hover:underline"
        >
          See diagnostic patterns
        </a>
      </div>
      {current.id === 'textile-engineering' && <TextileTraceability expanded />}
    </article>
  );
}
