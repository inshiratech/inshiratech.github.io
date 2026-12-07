import FactoryPage, { Cards } from '../components/FactoryPage';

export default function CaseStudiesPage() {
  return <FactoryPage title="What factory records can reveal" intro="A UK electrical manufacturer wanted to understand how work moved through production." action="Share data for a joint review">
    <Cards title="Following the job" items={[
      ["The factory","Electrical manufacturing in the UK."],
      ["What we reviewed","We mapped the steps work took through production."],
      ["Possible gain found","The review identified an opportunity to improve production efficiency. The cash value still needs verification."],
    ]} />
  </FactoryPage>;
}
