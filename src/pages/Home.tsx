import CaseEvidence from '../components/CaseEvidence';
import FactoryPage, { Cards } from '../components/FactoryPage';

export default function HomePage() {
  return <FactoryPage title="Operational intelligence for SME manufacturers" intro="Inshira shows you where your factory loses time and money using records you already keep. See what to fix first. Keep your current systems and start without new sensors." tagline="Improve operational efficiency. Cut waste. Boost profits.">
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
        <figcaption className="mb-5 font-semibold text-teal-200">Product screenshot placeholder: job review</figcaption>
        <dl className="divide-y divide-slate-700">
          {[['Job record', 'Start delayed'], ['Shift note', 'Material awaiting inspection'], ['Trial to check', 'Inspect before setup']].map(([label, value]) =>
            <div key={label} className="flex flex-wrap justify-between gap-2 py-3"><dt>{label}</dt><dd className="text-slate-300">{value}</dd></div>)}
        </dl>
      </figure>
    </section>
    <Cards title="Where factories lose time and money" items={[
      ['Between jobs', 'The machine is ready but the next tool is still being set up.'],
      ['At startup', 'Material goes through the line before the first saleable part comes out.'],
      ['Before dispatch', 'Finished orders wait for a test slot while the next shift works overtime.'],
    ]} />
    <section className="space-y-4 border-l-2 border-teal-400 pl-6">
      <h2 className="font-display text-3xl font-bold">Who is it for?</h2>
      <p className="max-w-3xl text-lg">SME manufacturers who want to improve a working line using job logs, shift notes or spreadsheets they already keep.</p>
      <h3 className="text-xl font-semibold">When is it a poor fit?</h3>
      <p className="max-w-3xl text-lg">If you need software to schedule orders or control machines, your production planning or machine control system is the place to start.</p>
    </section>
    <CaseEvidence />
    <a className="block text-teal-300 underline" href="/case-studies/">View case studies</a>
    <section className="grid items-center gap-8 rounded-3xl border border-slate-700 bg-slate-900 p-6 sm:p-8 md:grid-cols-2">
      <div className="space-y-4">
        <h2 className="font-display text-3xl font-bold">Meet the people behind Inshira</h2>
        <p className="text-lg text-slate-300">Inshira is a software product built around existing factory data. Our team brings experience in manufacturing, energy research and product engineering. The idea began with a familiar sight: a shift supervisor piecing together a report after the chance to act had passed.</p>
        <a href="/about/" className="inline-block font-semibold text-teal-300 underline">Meet the team and read our story</a>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          ['Dr Mohammad Harris', '/assets/FLARE 2026 051.JPG'],
          ['Puja Hazlehurst', '/assets/Puja.jpg'],
          ['Dr Saed Hussain', '/assets/saed.jpeg'],
        ].map(([name, photo]) => <figure key={name}>
          <img src={photo} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-xl object-cover object-top" />
          <figcaption className="mt-2 text-sm text-slate-200">{name}</figcaption>
        </figure>)}
      </div>
    </section>
    <section className="space-y-3">
      <h2 className="font-display text-3xl font-bold">Knowledge Hub</h2>
      <p className="text-lg">Looking into downtime, changeovers or material waste? Find a guide for the problem on your line.</p>
      <a href="/resources/" className="inline-block text-teal-300 underline">Browse the manufacturing guides</a>
    </section>
  </FactoryPage>;
}
