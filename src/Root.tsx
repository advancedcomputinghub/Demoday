import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import Team from './pages/Team';
import SelectedProjects from './pages/SelectedProjects';
import BookletAgenda from './pages/BookletAgenda';

export default function Root() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/team" element={<Team />} />
        <Route path="/selected-projects" element={<SelectedProjects />} />
        <Route path="/booklet-agenda" element={<BookletAgenda />} />
      </Routes>
    </Router>
  );
}
