import { JobFlow, LossIcons, LossTimeline } from '../components/FactoryGraphics';
import FactoryScenario from '../components/FactoryScenario';
import CaseEvidence from '../components/CaseEvidence';
import { BLOG_POSTS } from '../data';
import { ArrowUpRight } from 'lucide-react';
import { Cards, Explorer } from '../components/FactoryPage';

export default function HomePage() {
  return <article className="mx-auto max-w-7xl space-y-12 pb-12 sm:space-y-20">
    <header className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#faf9f4] to-[#dcebe1] border border-[#b7cdc0] p-6 text-[#102c28] sm:p-12 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-6">
        <p className="font-semibold text-[#226353]">Industrial AI for SME manufacturers</p>
        <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">Find where your factory loses time and money.</h1>
        <p className="max-w-xl text-lg leading-relaxed">Inshira combines factory records with your operators’ experience to show what to fix first. Start without new sensors or changes to your core systems.</p>
        <p className="font-semibold">Improve operational efficiency. Cut waste. Boost profits.</p>
        <a href="/contact/" className="inline-flex items-center gap-3 rounded-full bg-[#103f35] px-6 py-3 font-bold text-white hover:bg-[#175949]">Book a diagnostic <ArrowUpRight aria-hidden="true" size={18}/></a>
        <a className="block w-fit font-semibold underline" href="mailto:info@inshira.co.uk">Email us a question</a>
      </div>
      <FactoryScenario />
    </header>
    <Cards title="How to get started" items={[
      ["Diagnostic","Bring one problem and a sample of your records. See where a change could pay off."],
      ["Paid pilot","Test a change on your line. Compare similar jobs to see what improved."],
      ["Annual subscription","Track the result over time and find the next problem worth fixing."],
    ]} />
    <section className="grid items-center gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <h2 className="font-display text-3xl font-bold">How it works: follow one late job</h2>
        <ol className="list-decimal space-y-3 pl-5 text-lg text-slate-200">
          <li>Compare the planned start with the time the job actually began.</li>
          <li>Read the shift note. In this example, the material was waiting for inspection.</li>
          <li>Try checking the material earlier. Compare the next similar job to see if it starts on time.</li>
        </ol>
        <a href="/platform/" className="inline-block text-teal-300 underline">Explore the platform</a>
      </div>
      <figure className="rounded-2xl border border-dashed border-teal-400/60 bg-slate-900 p-6">
        <figcaption className="mb-5 font-semibold text-teal-200">Illustrative example, not a customer result · Job review</figcaption>
        <dl className="divide-y divide-slate-700">
          {[['Job record', 'Start delayed'], ['Shift note', 'Material awaiting inspection'], ['Trial to check', 'Inspect before setup']].map(([label, value]) =>
            <div key={label} className="flex flex-wrap justify-between gap-2 py-3"><dt>{label}</dt><dd className="text-slate-300">{value}</dd></div>)}
        </dl>
      </figure>
    </section>
    <JobFlow />
    <Explorer title="Where factories lose time and money" items={[
      ['Between jobs', 'The machine is ready but the next tool is still being set up.'],
      ['At startup', 'Material goes through the line before the first saleable part comes out.'],
      ['Before dispatch', 'Finished orders wait for a test slot while the next shift works overtime.'],
    ]} />
    <section className="space-y-4 border-l-2 border-teal-400 pl-6">
      <h2 className="font-display text-3xl font-bold">Who is it for?</h2>
      <p className="max-w-3xl text-lg">We focus on SME manufacturers. If you manage several factories, start with one line, measure the results and decide what to repeat across sites.</p>
      <h3 className="text-xl font-semibold">When is it a poor fit?</h3>
      <p className="max-w-3xl text-lg">If you need software to schedule orders or control machines, your production planning or machine control system is the place to start.</p>
    </section>
    <LossIcons />
    <LossTimeline />
    <CaseEvidence />
    <a className="block text-teal-300 underline" href="/case-studies/">View case studies</a>
        <a className="block font-semibold underline" href="/contact/">Talk to us about your factory</a>
    <section className="space-y-5 rounded-3xl bg-[#e9f3ee] p-6 text-[#102c28] sm:p-10">
      <h2 className="font-display text-4xl font-bold">Knowledge Hub</h2>
      <p className="text-lg">Looking into downtime, changeovers or material waste? Find a guide for the problem on your line.</p>
      <ul className="divide-y divide-[#afc9bd] border-y border-[#afc9bd]">
        {BLOG_POSTS.slice(0, 3).map(post => <li key={post.slug}><a className="group flex items-center justify-between gap-5 py-5 text-lg font-semibold hover:underline" href={'/resources/' + post.slug + '/'}>
          {post.title}<ArrowUpRight aria-hidden="true" className="shrink-0" size={20}/>
        </a></li>)}
      </ul>
      <a href="/resources/" className="inline-block font-semibold underline">Browse the manufacturing guides</a>
    </section>
  </article>;
}
