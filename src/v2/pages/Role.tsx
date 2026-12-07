import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import FactoryScenarioExplorer from '../components/FactoryScenarioExplorer';

export type RoleSlug =
  | 'solutions/plant-managers'
  | 'solutions/ci-engineers'
  | 'solutions/operations-directors';

interface RoleConfig {
  label: string;
  title: string;
  question: string;
  start: string;
  review: string;
  trial: string;
  records: string;
}

const ROLES: Record<RoleSlug, RoleConfig> = {
  'solutions/plant-managers': {
    label: 'For Plant Managers',
    title: 'Plant managers',
    question: 'What can we change next shift?',
    start: 'Choose a job that regularly starts late.',
    review: 'Compare its planned start with its actual start. Ask the shift lead what the team was waiting for.',
    trial: 'Try preparing the missing item before the previous run ends. Check the next comparable start.',
    records: 'Planned shift schedule, job start timestamps, and shift handover notes.',
  },
  'solutions/ci-engineers': {
    label: 'For CI Engineers',
    title: 'CI engineers',
    question: 'Did the change actually help?',
    start: 'Choose a recurring changeover and agree when the clock starts and stops.',
    review: 'Compare similar runs. Record changes in product, staffing, or batch size alongside the trial.',
    trial: 'Check the time from the last good part to the next good part. Repeat the comparison before drawing a conclusion.',
    records: 'Setup sheets, batch records, first-off inspection timings, and PLC/ERP timestamps.',
  },
  'solutions/operations-directors': {
    label: 'For Operations Directors',
    title: 'Operations directors',
    question: 'Which improvement is worth funding?',
    start: 'Start with the line that limits orders or drives overtime.',
    review: 'Separate hours released from costs avoided. Ask whether the extra time can be used to fill an order.',
    trial: 'Agree what evidence would justify an annual subscription before committing to a paid pilot.',
    records: 'Repeat job histories, overtime logs, material scrap records, and dispatch bottlenecks.',
  },
};

interface RolePageProps {
  role: RoleSlug;
  onNavigate: (path: string) => void;
}

export default function RolePage({ role, onNavigate }: RolePageProps) {
  const config = ROLES[role];

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-5 border-b border-line pb-10">
        <a
          href="/solutions/"
          onClick={(e) => go(e, '/solutions/')}
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-forest transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All solutions
        </a>
        <p className="font-mono text-xs font-semibold text-forest">{config.label}</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          {config.title}
        </h1>
        <p className="max-w-2xl text-xl font-medium text-muted">{config.question}</p>
      </div>

      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink">A practical starting point</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-mint p-6">
            <h3 className="font-mono text-xs font-semibold text-forest">01. Start here</h3>
            <p className="mt-3 text-base leading-relaxed text-ink">{config.start}</p>
          </div>
          <div className="rounded-2xl border border-line bg-mint p-6">
            <h3 className="font-mono text-xs font-semibold text-forest">02. Review the records</h3>
            <p className="mt-3 text-base leading-relaxed text-ink">{config.review}</p>
          </div>
          <div className="rounded-2xl border border-line bg-mint p-6">
            <h3 className="font-mono text-xs font-semibold text-forest">03. Check the change</h3>
            <p className="mt-3 text-base leading-relaxed text-ink">{config.trial}</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-mint p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold text-ink">Records you already keep</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{config.records}</p>
      </section>

      {role === 'solutions/operations-directors' && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-ink">
            Decision explorer: line scenarios
          </h2>
          <FactoryScenarioExplorer />
        </section>
      )}

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-8">
        <a
          href="/contact/"
          onClick={(e) => go(e, '/contact/')}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-[#041019] hover:bg-[#4ADE80] transition-colors whitespace-nowrap"
        >
          Book a diagnostic
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <a
          href="/platform/"
          onClick={(e) => go(e, '/platform/')}
          className="text-sm font-semibold text-forest hover:underline"
        >
          Explore the platform
        </a>
      </div>
    </article>
  );
}
