import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { site } from '../data/site';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();
  const last = useRef(0);

  // The bar retracts on the way down and returns on the way up.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y !== last.current) setHidden(y > 480 && y > last.current);
        last.current = y;
        frame = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span>Advising Nagpur families since {site.since}</span>
          <a href={site.phoneHref}>Call {site.phone}</a>
        </div>
      </div>
      <header className={`nav${hidden && !open ? ' is-hidden' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label={`${site.name} home`}>{site.name}</Link>
          <nav className="nav-links" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <Link to="/contact" className="btn btn--quiet nav-cta">Book a free call</Link>
            <button
              type="button"
              className="nav-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div className="mobile-menu" id="mobile-menu" hidden={!open}>
          <nav className="container" aria-label="Mobile">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end}>{l.label}</NavLink>
            ))}
            <div className="mobile-menu-foot">
              <Link to="/contact" className="btn">Book a free call</Link>
              <a href={site.phoneHref} className="btn btn--quiet">{site.phone}</a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
