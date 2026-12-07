import FactoryPage, { Cards, Explorer } from '../components/FactoryPage';

export default function SolutionsPage() {
  return <FactoryPage title="Which factory problem should you tackle first?" intro="Start with a problem your team sees regularly. Choose one line and one question.">
    <Cards title="Common factory problems" items={[
      ["Setup delays","Which part of a tool change keeps the next job waiting?"],
      ["Material waste","Which product changes use the most material before the first saleable batch?"],
      ["Late orders","Where does finished work queue before the next team can take it?"],
    ]} />
    <Explorer title="What do you need to decide?" items={[
      ["Plant manager","What can we change next shift? Ask the shift lead what the team could prepare before the line stops."],
      ["Continuous improvement engineer","Did the trial work? Compare similar runs and check whether staffing or batch size changed."],
      ["Operations director","Is it worth backing? Separate time freed up from overtime avoided or extra orders filled."],
    ]} />
    <a className="block text-lg text-teal-300 underline" href="/industries/">See examples by industry</a>
  </FactoryPage>;
}
