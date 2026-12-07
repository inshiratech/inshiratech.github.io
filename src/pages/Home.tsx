import FactoryPage, { Cards } from '../components/FactoryPage';

export default function HomePage() {
  return <FactoryPage title="Operational intelligence for SME manufacturers" intro="Inshira shows you where your factory loses time and money using records you already keep. See what to fix first. Keep your current systems and start without new sensors." tagline="Improve operational efficiency. Cut waste. Boost profits.">
    <Cards title="How to get started" items={[
      ["Diagnostic","Bring one problem and a sample of your records. See where a change could pay off."],
      ["Paid pilot","Test a change on your line. Compare similar jobs to see what improved."],
      ["Annual subscription","Track the result over time and find the next problem worth fixing."],
    ]} />
  </FactoryPage>;
}
