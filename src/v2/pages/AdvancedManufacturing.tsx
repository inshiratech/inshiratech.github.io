import { ArrowUpRight } from 'lucide-react';

const enquiry = 'mailto:info@inshira.co.uk?subject=Advanced%20manufacturing%20enquiry';

const examples = [
  {
    maturity: 'Low digital maturity',
    technology: 'Smart machine monitoring',
    question: 'Where are we losing production time?',
    detail: 'A machine shop records stoppages on paper. Start with one legacy machine, capture its running and idle signals, and let operators tag the reason for each stop. Use the pattern to test whether staging tools earlier cuts waiting time.',
    measure: 'Minutes lost per changeover',
  },
  {
    maturity: 'Mid digital maturity',
    technology: 'AI-driven quality control',
    question: 'Can we spot defects before we scrap a full run?',
    detail: 'An extrusion line already logs temperature, pressure and inspection results. Train an AI model on past runs to flag when thickness may drift out of tolerance. Operators check a sample and decide whether to adjust the process.',
    measure: 'Kilograms of scrap per tonne produced',
  },
  {
    maturity: 'High digital maturity',
    technology: 'Self-healing production schedules',
    question: 'Can the schedule recover when a machine goes offline?',
    detail: 'A digital twin tests ways to move queued jobs to available machines. The AI can reassign work within agreed limits. If recovery requires overtime or a later delivery, the shift lead decides.',
    measure: 'Time to recover, missed deliveries and overtime hours',
  },
];

const deliveryStages = [
  {
    title: 'Agree what needs to change',
    description: 'Walk the process with your team, review your systems and records, and agree what success looks like in hours, cost or quality.',
  },
  {
    title: 'Prove it on one workflow',
    description: 'Connect the data you already collect and test the change with the people who run the process. Use industrial AI where it helps answer a specific production question.',
  },
  {
    title: 'Roll out what works',
    description: 'Use the pilot results to decide what to extend. Agree who owns the new workflow and how the team will track whether the gains hold.',
  },
];

export default function AdvancedManufacturingPage() {
  return (
    <article className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-16 sm:px-6 lg:px-8">
      <header className="space-y-5 border-b border-line pb-10">
        <p className="font-mono text-sm font-semibold text-forest">Advanced Manufacturing</p>
        <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
          Ready for your next digital transformation?
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted">
          Let’s do it together. We work with your manufacturing team to connect production data, improve how work moves through the factory and roll out changes you can measure.
        </p>
        <a
          href={enquiry}
          className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-[#041019] transition-colors hover:bg-[#4ADE80]"
        >
          Discuss your transformation
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </header>

      <section aria-labelledby="examples" className="space-y-6">
        <h2 id="examples" className="font-display text-2xl font-bold text-ink sm:text-3xl">
          Where is your factory on its digital journey?
        </h2>
        <p className="max-w-3xl leading-relaxed text-muted">These three example projects show how the next step depends on the data and systems you already have.</p>
        <div className="grid gap-6 lg:grid-cols-3">
          {examples.map(({ maturity, technology, question, detail, measure }) => (
            <div key={technology} className="space-y-3 border-t border-line pt-5">
              <p className="font-mono text-sm text-muted">{maturity}</p>
              <h3 className="font-display text-xl font-bold text-forest">{technology}</h3>
              <p className="font-semibold text-ink">{question}</p>
              <p className="leading-relaxed text-muted">{detail}</p>
              <p className="text-sm text-muted"><strong>What to track</strong><br />{measure}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="recovery" className="space-y-5 rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <p className="font-mono text-sm text-forest">High digital maturity · Industry 5.0</p>
        <h2 id="recovery" className="font-display text-2xl font-bold text-ink sm:text-3xl">
          How a self-healing schedule works
        </h2>
        <p className="max-w-3xl text-lg leading-relaxed text-ink">
          We keep people in the loop. We use AI to strengthen your team’s skills and give them more control over production. Replacing your workforce is never the goal.
        </p>
        <dl className="grid gap-6 lg:grid-cols-3">
          <div>
            <dt className="font-bold text-forest">Harness engineering</dt>
            <dd className="mt-2 leading-relaxed text-muted">Give the AI access to live job queues and approved machines. Replay past outages in the digital twin to check that it respects tooling, staffing and quality requirements.</dd>
          </div>
          <div>
            <dt className="font-bold text-forest">Closed-loop engineering</dt>
            <dd className="mt-2 leading-relaxed text-muted">When a machine stops, simulate alternative schedules. After a change, compare actual job starts with the revised plan and flag any new delay.</dd>
          </div>
          <div>
            <dt className="font-bold text-forest">Self-healing workflows</dt>
            <dd className="mt-2 leading-relaxed text-muted">If the backup machine is still busy, try another approved route. If none meets the agreed limits, pause automatic changes and show the shift lead the trade-offs.</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="transformation-delivery" className="space-y-6">
        <h2 id="transformation-delivery" className="font-display text-2xl font-bold text-ink sm:text-3xl">
          How we work with your team
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {deliveryStages.map(({ title, description }) => (
            <li key={title} className="rounded-2xl border border-line bg-mint p-6">
              <h3 className="font-display text-lg font-bold text-forest">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
