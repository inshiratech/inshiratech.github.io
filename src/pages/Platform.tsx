import FactoryPage, { Cards, Explorer } from '../components/FactoryPage';

export default function PlatformPage() {
  return <FactoryPage title="See what held up the job" intro="Start with one line. Inshira brings job records and shift notes together so you can see where work waits." action="Share data for a joint review">
    <Cards title="From records to a trial" items={[
      ["1. Follow the job","Compare planned and actual times to find a gap that keeps appearing."],
      ["2. Check with the shift team","Ask the people who ran those jobs what happened during the gap."],
      ["3. Test a change","Choose a change and agree how to measure it before the pilot begins."],
    ]} />
    <Explorer title="Example: a slow changeover" items={[
      ["Last good part","Read the finish time for the previous job."],
      ["Setup","Check the shift notes. Were tools and materials ready when the line stopped?"],
      ["First good part","Read the start time for saleable output. Compare the gap with similar changeovers."],
    ]} />
    <section className="max-w-3xl space-y-3"><h2 className="text-2xl font-semibold">When will we have an answer?</h2><p className="text-lg">During the diagnostic we check how often comparable jobs run. Before the paid pilot, we agree a review date that gives your team enough runs for a fair comparison.</p></section>
  </FactoryPage>;
}
