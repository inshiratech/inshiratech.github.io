import ShifMethod from '../components/ShifMethod';
import JobReviewWalkthrough from '../components/JobReviewWalkthrough';
import IndustryExamples from './Industries';
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface SolutionsPageProps {
  onNavigate: (path: string) => void;
}

const ROLE_OPTIONS = [
  {
    id: 'plant-managers',
    label: 'Plant manager',
    href: '/solutions/plant-managers/',
    question: 'What can we change next shift?',
    answer: 'Ask the shift lead what the team could prepare before the previous job finishes.',
  },
  {
    id: 'ci-engineers',
    label: 'CI engineer',
    href: '/solutions/ci-engineers/',
    question: 'Did the trial work?',
    answer: 'Compare similar runs and check whether staffing, product grade, or batch size changed.',
  },
  {
    id: 'operations-directors',
    label: 'Operations director',
    href: '/solutions/operations-directors/',
    question: 'Is it worth backing?',
    answer: 'Separate hours freed from overtime avoided or extra orders filled before scaling.',
  },
];

export default function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  const [selectedRole, setSelectedRole] = useState(0);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <article className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-5 border-b border-line pb-10">
        <p className="font-mono text-xs font-semibold text-forest">
          Solutions · One line and one question
        </p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          Which factory problem should you tackle first?
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          Start with a problem your team already sees regularly. Choose one line, one recurring bottleneck, and use the records you already keep.
        </p>
        <a href="#industries" className="inline-flex min-h-11 items-center font-semibold text-forest underline underline-offset-4">See examples by industry ↓</a>
      </header>

      <section aria-labelledby="how-inshira-helps" className="space-y-5 rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <h2 id="how-inshira-helps" className="font-display text-2xl font-bold text-ink sm:text-3xl">How Inshira helps your team</h2>
        <p className="max-w-3xl text-base leading-relaxed text-muted">Start with the factory problem you need to solve. See what each person can do with the same evidence.</p>
        <dl className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 border-t border-line pt-4">
            <dt className="font-semibold text-forest">Plant managers</dt>
            <dd className="text-sm leading-relaxed text-muted">See which job is waiting, what it’s waiting for and who can clear it. Use that at the shift handover to move the next job forward.</dd>
          </div>
          <div className="space-y-2 border-t border-line pt-4">
            <dt className="font-semibold text-forest">Continuous improvement engineers</dt>
            <dd className="text-sm leading-relaxed text-muted">See whether startup scrap clusters around one product change. Test one setup change and compare scrap per run on similar jobs.</dd>
          </div>
          <div className="space-y-2 border-t border-line pt-4">
            <dt className="font-semibold text-forest">Operations directors</dt>
            <dd className="text-sm leading-relaxed text-muted">See where late work leads to paid overtime or a dedicated van. Use payroll or freight invoices to estimate what a pilot could save and decide whether to fund it.</dd>
          </div>
          <div>
            <dt className="font-semibold text-forest">Managing and finance directors</dt>
            <dd className="mt-2 text-muted">Which gains can you verify? Check payroll and additional orders against trial costs before funding a wider rollout.</dd>
          </div>
        </dl>
      </section>

      <ShifMethod />
      <IndustryExamples />

      <JobReviewWalkthrough />

      {/* Common factory problems */}
      <section className="space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          Common factory problems
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Setup delays', 'Which part of a tool change keeps the next job waiting?'],
            ['Material waste', 'Which product changes use the most material before the first saleable batch?'],
            ['Late orders', 'Where does finished work queue before the next team can take it?'],
          ].map(([title, copy]) => (
            <div key={title} className="rounded-2xl border border-line bg-mint p-6">
              <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Role-based interactive explorer */}
      <section className="rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              What do you need to decide?
            </h2>
            <p className="text-sm text-muted">
              Switch between roles to see the first question each team lead asks, then open the dedicated role guide.
            </p>
          </div>

          <div role="tablist" aria-label="Manufacturing roles" className="flex flex-wrap gap-2.5">
            {ROLE_OPTIONS.map((role, idx) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={selectedRole === idx}
                onClick={() => setSelectedRole(idx)}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                  selectedRole === idx
                    ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                    : 'border-line bg-paper text-muted hover:border-line hover:text-ink'
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>

          <div aria-live="polite" className="rounded-2xl border border-line bg-paper p-6">
            <h3 className="font-display text-xl font-bold text-ink">
              {ROLE_OPTIONS[selectedRole].question}
            </h3>
            <p className="mt-2 text-base text-muted">{ROLE_OPTIONS[selectedRole].answer}</p>
            <a
              href={ROLE_OPTIONS[selectedRole].href}
              onClick={(e) => go(e, ROLE_OPTIONS[selectedRole].href)}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline"
            >
              Open {ROLE_OPTIONS[selectedRole].label} guide
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Dedicated Role Pages Directory */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-ink">Role guides</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {ROLE_OPTIONS.map((role) => (
            <a
              key={role.id}
              href={role.href}
              onClick={(e) => go(e, role.href)}
              className="group flex flex-col justify-between rounded-2xl border border-line bg-mint p-6 hover:border-[#22C55E] transition-colors"
            >
              <div className="space-y-2">
                <span className="font-mono text-xs font-semibold text-forest">{role.label}</span>
                <h3 className="font-display text-lg font-bold text-ink group-hover:text-forest transition-colors">
                  {role.question}
                </h3>
                <p className="text-sm text-muted">{role.answer}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                View role page
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-6 border-t border-line pt-8">
        <a href="/case-studies/" onClick={(e) => go(e, '/case-studies/')} className="inline-flex items-center gap-2 text-base font-semibold text-forest hover:underline">
          See case studies
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <a
          href="/contact/"
          onClick={(e) => go(e, '/contact/')}
          className="inline-flex items-center gap-2 text-base font-semibold text-muted hover:text-ink hover:underline"
        >
          Book a diagnostic
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
