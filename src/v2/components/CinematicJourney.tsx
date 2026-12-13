import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface JourneyStage {
  id: string;
  number: string;
  title: string;
  summary: string;
  inputs: string;
  outcome: string;
  decisionGate: string;
  horizon: string;
}

const STAGES: JourneyStage[] = [
  {
    id: 'diagnostic',
    number: '01',
    title: 'Diagnostic',
    summary: 'Bring one problem and a sample of your records. See where a change could pay off.',
    inputs: 'Job sheets, shift notes, setup logs, or existing spreadsheet and ERP exports from one line.',
    outcome: 'Stage-level map showing which delays or material losses repeat, plus an estimate of annual hours and cost.',
    decisionGate: 'Agree one practical change worth testing and set a fair review date based on job frequency.',
    horizon: 'Starts with records you already keep · No new sensors',
  },
  {
    id: 'paid-pilot',
    number: '02',
    title: 'Paid pilot',
    summary: 'Test a change on your line. Compare similar jobs to see what improved.',
    inputs: 'Comparable before-and-after runs matched for product, staffing level, and batch size.',
    outcome: 'Side-by-side comparison separating time freed from avoided overtime, scrap, or extra orders filled.',
    decisionGate: 'Agree who owns the trial, the baseline, target and review date. Check the result with operations and finance.',
    horizon: 'Works alongside core systems · Production keeps running',
  },
  {
    id: 'annual-subscription',
    number: '03',
    title: 'Annual subscription',
    summary: 'Track the result over time and find the next problem worth fixing.',
    inputs: 'Ongoing operational records across shifts, product mixes, and seasonal demand changes.',
    outcome: 'A record of what worked, where it applies and when to check again. Compare shifts to spot recurring delays.',
    decisionGate: 'Keep, adapt or retire the change. Choose the next loss to investigate.',
    horizon: 'Sustained improvement · Built for SME shift teams',
  },
];

export default function CinematicJourney({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [active, setActive] = useState(0);
  const prefersReduced = useReducedMotion();
  const stage = STAGES[active];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((idx + 1) % STAGES.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((idx - 1 + STAGES.length) % STAGES.length);
    }
  };

  return (
    <section
      aria-labelledby="journey-heading"
      className="rounded-3xl border border-line bg-mint p-6 sm:p-10"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-line/80 pb-6 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold tracking-wide text-forest">
            Step-by-step adoption
          </p>
          <h2
            id="journey-heading"
            className="font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            How to get started
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          We agree diagnostic and pilot fees before work starts. For ongoing improvement, the annual site licence and a performance fee on agreed, verified gains are priced separately.
        </p>
      </div>

      {/* Interactive Journey Progress Rail */}
      <div className="relative mt-8">
        <div
          aria-hidden="true"
          className="absolute left-6 right-6 top-6 hidden h-0.5 bg-mint-raised md:block"
        >
          <div
            className="h-full bg-[#22C55E] transition-[width] duration-300 ease-out"
            style={{ width: `${(active / (STAGES.length - 1)) * 100}%` }}
          />
        </div>

        <div
          role="tablist"
          aria-label="Onboarding stages"
          className="relative grid gap-3 md:grid-cols-3"
        >
          {STAGES.map((item, idx) => {
            const isActive = idx === active;
            const isCompleted = idx < active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`journey-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`journey-panel-${item.id}`}
                onClick={() => setActive(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group flex min-h-[56px] items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                  isActive
                    ? 'border-[#22C55E] bg-mint-raised text-ink'
                    : isCompleted
                    ? 'border-[#22C55E]/40 bg-paper text-muted hover:border-[#22C55E]/70'
                    : 'border-line bg-paper text-muted hover:border-line hover:text-ink'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${
                    isActive
                      ? 'bg-[#22C55E] text-[#041019]'
                      : isCompleted
                      ? 'bg-[#22C55E]/20 text-forest'
                      : 'bg-mint-raised text-muted'
                  }`}
                >
                  {item.number}
                </span>
                <div className="min-w-0">
                  <span className="block font-display text-base font-bold tracking-tight">
                    {item.title}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {idx === 0 ? 'Stage 1 · Sample review' : idx === 1 ? 'Stage 2 · Line trial' : 'Stage 3 · Ongoing tracking'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Canvas */}
      <div
        id={`journey-panel-${stage.id}`}
        role="tabpanel"
        aria-labelledby={`journey-tab-${stage.id}`}
        aria-live="polite"
        className="mt-6 rounded-2xl border border-line bg-paper p-6 sm:p-8"
      >
        <motion.div
          key={stage.id}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="grid gap-8 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-6">
            <p className="font-mono text-xs font-semibold text-forest">
              {stage.number}. {stage.title} · {stage.horizon}
            </p>
            <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              {stage.summary}
            </h3>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {active < STAGES.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActive(active + 1)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#041019] hover:bg-[#4ADE80] transition-colors whitespace-nowrap"
                >
                  Next stage: {STAGES[active + 1].title}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              ) : (
                <a
                  href="/contact/"
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate('/contact/');
                    }
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-semibold text-[#041019] hover:bg-[#4ADE80] transition-colors whitespace-nowrap"
                >
                  Book a diagnostic
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setActive((active - 1 + STAGES.length) % STAGES.length)}
                className="min-h-[44px] rounded-lg border border-line px-4 py-2 text-sm font-medium text-muted hover:border-line hover:text-ink transition-colors whitespace-nowrap"
              >
                Previous stage
              </button>
            </div>
          </div>

          <dl className="grid gap-4 border-t border-line pt-6 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-xs font-semibold text-muted">What you bring</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{stage.inputs}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">What you see</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{stage.outcome}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-muted">Decision gate</dt>
              <dd className="mt-1 text-sm leading-relaxed text-forest">{stage.decisionGate}</dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
