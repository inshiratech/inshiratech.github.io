import { useState, type ReactNode } from 'react';

export function Cards({ title, items }: { title: string; items: [string, string][] }) {
  return <section className="space-y-5">
    <h2 className="text-2xl font-semibold">{title}</h2>
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map(([label, detail]) => <li key={label} className="relative overflow-hidden rounded-2xl border border-teal-400/25 border-t-2 border-t-teal-400 bg-gradient-to-br from-slate-800 to-slate-950 p-6 text-slate-100 shadow-lg">
        <h3 className="mb-3 text-xl font-semibold">{label}</h3>
        <p className="text-lg leading-relaxed text-slate-300">{detail}</p>
      </li>)}
    </ul>
  </section>;
}

export default function FactoryPage({ title, intro, tagline, children, action = 'Book a diagnostic' }: {
  title: string; intro: string; tagline?: string; children: ReactNode; action?: string;
}) {
  return <article className="mx-auto max-w-6xl space-y-12 py-8 sm:py-14">
    <header className="relative isolate overflow-hidden rounded-3xl border border-teal-300/20 bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 px-6 py-10 sm:px-12 sm:py-16 space-y-5">
      <h1 className="font-display max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
      {tagline && <p className="text-2xl font-semibold text-teal-300">{tagline}</p>}
      <p className="max-w-3xl text-xl leading-relaxed text-slate-200">{intro}</p>
      {tagline && <a href="/contact/" className="inline-flex rounded-xl bg-teal-300 px-6 py-3 font-bold text-slate-950 hover:bg-teal-200">{action}</a>}
    </header>
    {children}
    <a href="/contact/" className="inline-flex rounded-xl bg-teal-300 px-6 py-3 font-bold text-slate-950 hover:bg-teal-200">{action}</a>
  </article>;
}

export function Explorer({ title, items }: { title: string; items: [string, string][] }) {
  const [selected, setSelected] = useState(0);
  return <section className="space-y-5">
    <h2 className="font-display text-3xl font-semibold">{title}</h2>
    <div className="grid overflow-hidden rounded-2xl border border-teal-300/25 bg-slate-900 md:grid-cols-5">
      <div role="group" aria-label={title} className="flex flex-col gap-2 bg-slate-950/60 p-4 md:col-span-2">
        {items.map(([label], index) => <button type="button" key={label}
          aria-pressed={selected === index} onClick={() => setSelected(index)}
          className={selected === index
            ? 'rounded-lg border-l-4 border-teal-300 bg-teal-900/60 px-4 py-3 text-left font-bold text-white'
            : 'rounded-lg border-l-4 border-transparent px-4 py-3 text-left text-slate-200 hover:bg-slate-800'}>
          {label}
        </button>)}
      </div>
      <div aria-live="polite" className="flex flex-col justify-center gap-4 border-t border-teal-300/20 bg-gradient-to-br from-slate-900 to-teal-950 p-6 md:col-span-3 md:border-l md:border-t-0 md:p-10">
        <h3 className="text-2xl font-bold text-teal-200">{items[selected][0]}</h3>
        <p className="max-w-xl text-lg leading-relaxed text-slate-100">{items[selected][1]}</p>
      </div>
    </div>
  </section>;
}
