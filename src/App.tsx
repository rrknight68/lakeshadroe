import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dalal from './pages/Dalal';
import Contact from './pages/Contact';
import OwnersRedirect from './pages/OwnersRedirect';
import Nav from './components/Nav';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dalal" element={<Dalal />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/owners" element={<OwnersRedirect />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
