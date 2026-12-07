import FactoryPage, { Explorer } from '../components/FactoryPage';

export default function IndustriesPage() {
  return <FactoryPage title="Where to look in your factory" intro="Choose the example closest to the way your factory works.">
    <Explorer title="Start with the records you have" items={[
      ["Machining and metalworking","Compare setup sheets for repeat jobs. Where do setters wait for tooling?"],
      ["Plastics and packaging","Check material use at startup. Which product changes take longer to reach saleable quality?"],
      ["Assembly","Match job cards with test records. How long does completed work wait for inspection?"],
    ]} />
  </FactoryPage>;
}
