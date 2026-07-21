import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Dermatopathology from './pages/Dermatopathology';
import Histology from './pages/Histology';
import IhcSpecialStains from './pages/IhcSpecialStains';
import ConsultationsSecondOpinions from './pages/ConsultationsSecondOpinions';
import Contact from './pages/Contact';

// HAZARD 3 (load-bearing — do not undo in future dispatches):
// Each page's <hero> element and the <section> that immediately follows it
// MUST render as immediate DOM siblings. The ported CSS relies on adjacent-
// sibling combinators — `.hero + .section` (padding-top) and
// `.hero + .credential-band` (border-top: 0, fixing a client-reported solid
// line under the hero) — that stop matching the instant a wrapper <div> is
// rendered between them. Page components use a React fragment (<>...</>) as
// their root, never a wrapper div, and put the `.page-<slug>` scope class on
// an ANCESTOR (the shared <main> here) instead of on a sibling-breaking wrapper.

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dermatopathology" element={<Dermatopathology />} />
        <Route path="/histology" element={<Histology />} />
        <Route path="/ihc-special-stains" element={<IhcSpecialStains />} />
        <Route path="/consultations-second-opinions" element={<ConsultationsSecondOpinions />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
