import FactoryScenario from '../components/FactoryScenario';
import EfficiencyEstimate from '../components/EfficiencyEstimate';
import FactoryPage, { Cards } from '../components/FactoryPage';

export default function PlatformPage() {
  return <FactoryPage title="See what held up the job" intro="Start with one line. Inshira brings job records and shift notes together so you can see where work waits." action="Share data for a joint review">
    <Cards title="From records to a trial" items={[
      ['Follow the job', 'Compare planned and actual times to find a gap that keeps appearing.'],
      ['Check with the shift team', 'Ask the people who ran those jobs what happened during the gap.'],
      ['Test a change', 'Choose a change and agree how to measure it before the pilot begins.'],
    ]} />
    <figure className="space-y-5 rounded-3xl border border-teal-500/40 bg-slate-900 p-6 sm:p-10">
      <h2 className="text-3xl font-semibold">What you see</h2>
      <figcaption className="text-teal-200">Product screenshot placeholder · illustrative job review</figcaption>
      <dl className="grid gap-4 sm:grid-cols-3">
        <div><dt className="font-bold">Where work waits</dt><dd>Setup between the last good part and the next good part.</dd></div>
        <div><dt className="font-bold">What might explain it</dt><dd>The shift note says the next tool was still being prepared.</dd></div>
        <div><dt className="font-bold">What it could cost</dt><dd>Lost line time and the estimated annual cost where records support it.</dd></div>
      </dl>
    </figure>
    <Cards title="What data we need" items={[
      ['Job records', 'Production records, job finish times and first good part records.'],
      ['Shift records', 'Shift notes, setup sheets and paper logs.'],
      ['Files you already have', 'Spreadsheets and exports from your existing systems. Start without new sensors or a connection to your planning or production systems.'],
    ]} />
    <Cards title="What the diagnostic delivers" items={[
      ['Biggest losses', 'Where time or material goes, in plain English.'],
      ['Estimated annual cost', 'What each loss could cost over a year, using your records and showing the assumptions.'],
      ['What to fix first', 'The first change worth testing. Report timing: [confirm timing after we receive the agreed records].'],
    ]} />
    <section className="space-y-4"><h2 className="text-3xl font-semibold">A changeover example</h2><FactoryScenario /></section>
    <EfficiencyEstimate />
    <section className="grid gap-8 sm:grid-cols-2">
      <div className="space-y-3"><h2 className="text-2xl font-semibold">Paid pilot</h2><p>Test one change on the line. Compare similar jobs before and after, and record anything else that could explain the difference.</p></div>
      <div className="space-y-3"><h2 className="text-2xl font-semibold">Annual subscription</h2><p>Keep using Inshira to track whether the result holds. Use the next set of records to find the next problem worth fixing.</p></div>
    </section>
    <Cards title="Time needed from your team" items={[
      ['People', 'A brief conversation with the person who runs the line. [Confirm hours].'],
      ['Records', 'Someone who knows where the job records are kept helps pull a sample. [Confirm hours].'],
      ['Process walk', 'Follow a job as it normally moves through the factory. Production keeps running. [Confirm hours].'],
    ]} />
    <section className="max-w-3xl space-y-3"><h2 className="text-2xl font-semibold">When will we have an answer?</h2><p className="text-lg">During the diagnostic we check how often comparable jobs run. Before the paid pilot, we agree a review date that gives your team enough runs for a fair comparison.</p></section>
  </FactoryPage>;
}
