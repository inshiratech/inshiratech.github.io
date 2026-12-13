import TextileTraceability from '../components/TextileTraceability';
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import CaseEvidence from '../components/CaseEvidence';
import { DIAGNOSTIC_PATTERNS } from '../data/inshiraData';

interface CaseStudiesPageProps {
  onNavigate: (path: string) => void;
}

export default function CaseStudiesPage({ onNavigate }: CaseStudiesPageProps) {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-5 border-b border-line pb-10">
        <p className="font-mono text-xs font-semibold text-forest">
          Worked examples and illustrative factory scenarios
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          What factory records can reveal
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          Follow the review from the production step to the possible value, using records the plant already keeps.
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

      <CaseEvidence />
      <TextileTraceability expanded />

      <section className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold text-forest">
            Diagnostic patterns
          </p>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            How existing logs uncover hidden bottlenecks
          </h2>
          <p className="max-w-2xl text-sm text-muted">
            Representative factory workflows showing which records are paired and what comparisons are checked during a diagnostic.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {DIAGNOSTIC_PATTERNS.map((pattern) => (
            <div
              key={pattern.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-mint p-6"
            >
              <div className="space-y-4">
                <p className="text-xs font-medium text-forest">
                  {pattern.industry} · {pattern.profile}
                </p>
                <h3 className="font-display text-xl font-bold leading-snug text-ink">
                  {pattern.title}
                </h3>
                <div className="space-y-2 text-sm leading-relaxed text-muted">
                  <p>{pattern.challenge}</p>
                  <p className="text-muted">{pattern.approach}</p>
                </div>
              </div>

              <dl className="mt-6 space-y-2 border-t border-line pt-4 text-xs">
                <div>
                  <dt className="font-semibold text-muted">Records reviewed</dt>
                  <dd className="text-muted">{pattern.signals.recordsUsed}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-muted">Comparison checked</dt>
                  <dd className="text-forest">{pattern.signals.comparisonMetric}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
