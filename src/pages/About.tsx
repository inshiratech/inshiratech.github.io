import FactoryPage, { Cards } from '../components/FactoryPage';

export default function AboutPage() {
  return <FactoryPage title="Operational intelligence built for manufacturers" intro="Inshira Technologies builds software for small and mid-sized manufacturers. It helps the people running a factory find lost time and check whether a change worked.">
    <Cards title="Why we built Inshira" items={[
      ["The records","A job log can tell you a batch started late."],
      ["The people","The shift team may know the tools were ready but the material was still at inspection."],
      ["The decision","Bring those accounts together to choose what to test on the next run."],
    ]} />
    <section className="max-w-3xl space-y-3"><h2 className="text-2xl font-semibold">Who builds it</h2><p className="text-lg">Founder Dr Mohammad Harris is an engineer with a background in manufacturing and energy research. Our team brings together industrial engineering, product development and AI.</p></section>
  </FactoryPage>;
}
