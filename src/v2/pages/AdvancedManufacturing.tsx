import { ArrowUpRight } from 'lucide-react';

const enquiry = 'mailto:info@inshira.co.uk?subject=Advanced%20manufacturing%20enquiry';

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

      <section aria-labelledby="transformation-example" className="space-y-4 rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <h2 id="transformation-example" className="font-display text-2xl font-bold text-ink sm:text-3xl">
          Example: trace a batch without chasing paperwork
        </h2>
        <p className="max-w-3xl leading-relaxed text-muted">
          If batch records sit across paper job cards, spreadsheets and an ERP, we can start with one product family. We link material lots to job and inspection records, then measure how long a trace takes before and after the trial. That gives your team evidence to decide whether to extend it across the site.
        </p>
      </section>
    </article>
  );
}
