import { Navigate, useParams } from 'react-router-dom';
import { ExhibitView } from '../components/ExhibitView';
import { getTutorial } from '../content/tutorials';

export function TutorialDetail() {
  const { slug } = useParams();
  const tutorial = slug ? getTutorial(slug) : undefined;
  if (!tutorial) return <Navigate to="/tutorials" replace />;
  return <ExhibitView exhibit={tutorial} sequenceAriaLabel={`${tutorial.title} steps`} />;
}
