import FactoryScenario from '../components/FactoryScenario';
import FactoryPage, { Cards } from '../components/FactoryPage';

const roles = {
  'solutions/plant-managers': {
    title: "Plant managers", question: "What can we change next shift?",
    start: "Choose a job that regularly starts late.",
    review: "Compare its planned start with its actual start. Ask the shift lead what the team was waiting for.",
    trial: "Try preparing the missing item before the previous run ends. Check the next comparable start.",
  },
  'solutions/ci-engineers': {
    title: "CI engineers", question: "Did the change actually help?",
    start: "Choose a recurring changeover and agree when the clock starts and stops.",
    review: "Compare similar runs. Record changes in product, staffing or batch size alongside the trial.",
    trial: "Check the time from the last good part to the next good part. Repeat the comparison before drawing a conclusion.",
  },
  'solutions/operations-directors': {
    title: "Operations directors", question: "Which improvement is worth funding?",
    start: "Start with the line that limits orders or drives overtime.",
    review: "Separate hours released from costs avoided. Ask whether the extra time can be used to fill an order.",
    trial: "Agree what evidence would justify an annual subscription before committing to a paid pilot.",
  },
};

export default function RolePage({ role }: { role: keyof typeof roles }) {
  const { title, question, start, review, trial } = roles[role];
  return <FactoryPage title={title} intro={question}>
    <Cards title="A practical starting point" items={[
      ['Start here', start], ['Review the records', review], ['Check the change', trial],
    ]} />
    {role === 'solutions/operations-directors' && <FactoryScenario />}
    <a href="/solutions/" className="block text-teal-300 underline">Explore all solutions</a>
  </FactoryPage>;
}
