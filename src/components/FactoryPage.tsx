import type { ReactNode } from 'react';

export function Cards({ title, items }: { title: string; items: [string, string][] }) {
  return <section className="space-y-5">
    <h2 className="text-2xl font-semibold">{title}</h2>
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map(([label, detail]) => <li key={label} className="rounded-2xl bg-white p-6 text-slate-900">
        <h3 className="mb-3 text-xl font-semibold">{label}</h3>
        <p className="text-lg leading-relaxed">{detail}</p>
      </li>)}
    </ul>
  </section>;
}

export default function FactoryPage({ title, intro, tagline, children, action = 'Book a diagnostic' }: {
  title: string; intro: string; tagline?: string; children: ReactNode; action?: string;
}) {
  return <article className="mx-auto max-w-6xl space-y-12 py-8 sm:py-14">
    <header className="max-w-4xl space-y-5">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
      {tagline && <p className="text-2xl font-semibold text-teal-300">{tagline}</p>}
      <p className="max-w-3xl text-xl leading-relaxed text-slate-200">{intro}</p>
    </header>
    {children}
    <a href="/contact/" className="inline-flex rounded-xl bg-teal-300 px-6 py-3 font-bold text-slate-950 hover:bg-teal-200">{action}</a>
  </article>;
}
