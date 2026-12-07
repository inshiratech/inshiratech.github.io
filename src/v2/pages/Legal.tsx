export default function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  return (
    <article className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      <header className="space-y-3 border-b border-line pb-6">
        <p className="font-mono text-xs font-semibold text-forest">
          Corporate Security & Compliance
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          {type === 'privacy' ? 'Data Security & Privacy Protocol' : 'Terms of Service & Licensing'}
        </h1>
        <p className="text-xs text-muted">Inshira Technologies Ltd · London, United Kingdom</p>
      </header>

      {type === 'privacy' ? (
        <div className="space-y-6 text-sm leading-relaxed text-muted">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">1. Read-Only Architecture</h2>
            <p>
              Inshira operates strictly as a read-only analytical layer alongside your existing systems. We do not connect active write-back loops and cannot alter PLC states, machine controllers, or production logic.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">2. Data Protection & Transparency</h2>
            <p>
              Inshira Technologies Ltd is a UK registered company and processes data in accordance with UK GDPR and the Data Protection Act 2018. Connections are encrypted in transit and at rest, and each customer sits in an isolated environment.
            </p>
            <p>
              We are not currently certified to ISO/IEC 27001. We follow its principles in how we develop, test, and log software, and make no claim of certification.
            </p>
          </section>
        </div>
      ) : (
        <div className="space-y-6 text-sm leading-relaxed text-muted">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">1. Scope of Diagnostics & Pilots</h2>
            <p>
              Diagnostics and paid pilots are scoped around specific production lines and existing operational records agreed jointly with your engineering and operations leads.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-ink">2. Customer Data Ownership</h2>
            <p>
              Manufacturers retain full ownership of all raw production records, shift logs, and exported operational datasets shared during diagnostics, pilots, or subscriptions.
            </p>
          </section>
        </div>
      )}
    </article>
  );
}
