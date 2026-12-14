import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import { site } from './data/site';

/** Jump to the top on a page change, or to the #section when the link names one. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** The booking bar that stays at the foot of the screen once the hero has passed. */
function BookingBar() {
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`bookbar${shown ? ' is-shown' : ''}`}>
      <div className="container bookbar-inner">
        <p>The first meeting is free.</p>
        <a href={site.whatsapp} target="_blank" rel="noreferrer" className="link" aria-label="Chat with us on WhatsApp">WhatsApp</a>
        {pathname !== '/contact' && <Link to="/contact" className="btn">Book a free call</Link>}
      </div>
    </div>
  );
}

export default function App() {
  useEffect(() => { document.documentElement.classList.add('js'); }, []);
  return (
    <Router>
      <ScrollManager />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <BookingBar />
    </Router>
  );
}
