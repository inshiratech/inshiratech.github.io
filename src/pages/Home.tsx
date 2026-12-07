import FactoryPage, { Cards } from '../components/FactoryPage';

export default function HomePage() {
  return <FactoryPage title="Operational intelligence for SME manufacturers" intro="Inshira shows you where your factory loses time and money using records you already keep. See what to fix first. Keep your current systems and start without new sensors." tagline="Improve operational efficiency. Cut waste. Boost profits.">
    <Cards title="How to get started" items={[
      ["Diagnostic","Bring one problem and a sample of your records. See where a change could pay off."],
      ["Paid pilot","Test a change on your line. Compare similar jobs to see what improved."],
      ["Annual subscription","Track the result over time and find the next problem worth fixing."],
    ]} />
    <section className="grid items-center gap-8 rounded-3xl border border-slate-700 bg-slate-900 p-6 sm:p-8 md:grid-cols-2">
      <div className="space-y-4">
        <h2 className="font-display text-3xl font-bold">Meet the people behind Inshira</h2>
        <p className="text-lg text-slate-300">Our team brings experience in manufacturing, energy research and product engineering. The idea began with a familiar sight: a shift supervisor piecing together a report after the chance to act had passed.</p>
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
  </FactoryPage>;
}
