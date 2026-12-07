import FactoryPage from '../components/FactoryPage';
import CaseEvidence from '../components/CaseEvidence';

export default function CaseStudiesPage() {
  return <FactoryPage title="What factory records can reveal" intro="Follow the review from the production step to the possible value." action="Share data for a joint review">
    <CaseEvidence />
  </FactoryPage>;
}
