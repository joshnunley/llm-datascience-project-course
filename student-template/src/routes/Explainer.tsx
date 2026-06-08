import { ExhibitView } from '../components/ExhibitView';
import { projectExplainer } from '../content/explainer';

export function Explainer() {
  return <ExhibitView exhibit={projectExplainer} sequenceAriaLabel="Project explainer sections" />;
}
