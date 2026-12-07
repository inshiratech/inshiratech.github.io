import { JobFlow, DiagnosticGraphic, ProcessGraphic } from '../components/FactoryGraphics';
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
    <section className="space-y-5">
      <h2 className="text-3xl font-semibold">What you see</h2>
      <figure className="overflow-hidden rounded-3xl border border-teal-500/40 bg-slate-900">
        <figcaption className="flex flex-wrap justify-between gap-2 border-b border-teal-500/30 bg-teal-950 px-6 py-4">
          <span className="font-semibold">Inshira Technologies · Job review</span>
          <span className="text-sm text-teal-200">Illustrative example, not a customer result</span>
        </figcaption>
        <dl className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          <div><dt className="text-sm text-teal-200">Where work waits</dt><dd className="mt-2 font-semibold">Between jobs</dd><dd>Setup is still underway after the last good part leaves the line.</dd></div>
          <div><dt className="text-sm text-teal-200">Likely reason</dt><dd className="mt-2 font-semibold">Next tool still being prepared</dd><dd>The shift note points to a tooling wait. Check it with the operator.</dd></div>
          <div><dt className="text-sm text-teal-200">What it could cost</dt><dd className="mt-2 font-semibold">Line time and possible overtime</dd><dd>Estimate annual setup hours from repeat jobs. Use payroll records to check whether the wait drives paid overtime.</dd></div>
        </dl>
      </figure>
    </section>
    <JobFlow />
    <ProcessGraphic />
    <Cards title="What data we need" items={[
      ['Job records', 'Production records, job finish times and first good part records.'],
      ['Shift records', 'Shift notes, setup sheets and paper logs.'],
      ['Files you already have', 'Spreadsheets and exports from your existing systems. Start without new sensors or a connection to your planning or production systems.'],
    ]} />
    <Cards title="What the diagnostic delivers" items={[
      ['Biggest losses', 'Where time or material goes, in plain English.'],
      ['Estimated annual cost', 'What each loss could cost over a year, using your records and showing the assumptions.'],
      ['What to fix first', 'The first change worth testing. We agree a report date once we have reviewed the sample records.'],
    ]} />
    <DiagnosticGraphic />
    <section className="space-y-4"><h2 className="text-3xl font-semibold">A changeover example</h2><FactoryScenario /></section>
    <EfficiencyEstimate />
    <section className="grid gap-8 sm:grid-cols-2">
      <div className="space-y-3"><h2 className="text-2xl font-semibold">Paid pilot</h2><p>Test one change on the line. Compare similar jobs before and after, and record anything else that could explain the difference.</p></div>
      <div className="space-y-3"><h2 className="text-2xl font-semibold">Annual subscription</h2><p>Keep using Inshira to track whether the result holds. Use the next set of records to find the next problem worth fixing.</p></div>
    </section>
    <p className="text-slate-300">For planning, allow around two hours of staff time across the activities below. We’ll agree what’s needed for your line.</p>
    <Cards title="Time needed from your team" items={[
      ['People', 'Allow about 30 minutes to speak with the person who runs the line.'],
      ['Records', 'Allow about an hour to gather a sample of the job records you already keep.'],
      ['Process walk', 'Allow about 30 minutes to follow a job on the floor. Production keeps running.'],
    ]} />
    <section className="max-w-3xl space-y-3"><h2 className="text-2xl font-semibold">When will we have an answer?</h2><p className="text-lg">During the diagnostic we check how often comparable jobs run. Before the paid pilot, we agree a review date that gives your team enough runs for a fair comparison.</p></section>
  </FactoryPage>;
}
