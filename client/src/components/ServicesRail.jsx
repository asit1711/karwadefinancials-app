import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { categories, services } from '../data/site';
import useMediaQuery from '../hooks/useMediaQuery';

const labelOf = Object.fromEntries(categories.map((c) => [c.id, c.label]));

function Card({ s, i }) {
  const Icon = s.icon;
  return (
    <Link to={`/services?category=${s.cat}`} className="rail-card">
      <span className="rail-index tabular">{String(i + 1).padStart(2, '0')}</span>
      <span className="rail-icon"><Icon aria-hidden="true" /></span>
      <span className="rail-cat">{labelOf[s.cat]}</span>
      <h3>{s.title}</h3>
      <p>{s.text}</p>
      <span className="rail-go" aria-hidden="true"><FiArrowUpRight /></span>
    </Link>
  );
}

function Head() {
  return (
    <div className="rail-head">
      <div>
        <span className="eyebrow">Everything under one roof</span>
        <h2 className="h2">{services.length} services. One person to call.</h2>
      </div>
      <Link to="/services" className="btn btn-dark">
        See all services <FiArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}

/** Desktop: vertical scrolling moves the row of cards sideways while the section stays pinned. */
function PinnedRail() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const distance = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.5 });
  const x = useTransform([smooth, distance], ([p, d]) => -p * d);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      distance.set(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 48));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [distance]);

  return (
    <div className="rail-pin" ref={ref}>
      <div className="rail-sticky">
        <div className="container"><Head /></div>
        <motion.div className="rail-track" ref={trackRef} style={{ x }}>
          {services.map((s, i) => <Card key={s.title} s={s} i={i} />)}
        </motion.div>
        <div className="container">
          <div className="rail-progress" aria-hidden="true">
            <motion.span style={{ scaleX: smooth }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Phones: the same cards in a row you swipe. */
function SwipeRail() {
  return (
    <div className="rail-swipe">
      <div className="container"><Head /></div>
      <div className="rail-track rail-track-swipe">
        {services.map((s, i) => <Card key={s.title} s={s} i={i} />)}
      </div>
    </div>
  );
}

export default function ServicesRail() {
  const desktop = useMediaQuery('(min-width: 980px)');
  const reduce = useReducedMotion();
  return <section className="rail">{desktop && !reduce ? <PinnedRail /> : <SwipeRail />}</section>;
}
