import { Navigate, Route, Routes } from 'react-router-dom';
import { Home } from './routes/Home';
import { Explainer } from './routes/Explainer';
import { Journal } from './routes/Journal';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explainer" element={<Explainer />} />
      <Route path="/journal" element={<Journal />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
