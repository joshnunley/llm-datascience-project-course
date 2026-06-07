import { ExhibitView } from '../components/ExhibitView';
import { exampleExplainer } from '../content/exampleExplainer';

export function Explainer() {
  return <ExhibitView exhibit={exampleExplainer} sequenceAriaLabel="Project explainer sections" />;
}
