import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiArrowDown, FiArrowUpRight, FiCheck, FiHeart, FiShield, FiTrendingUp } from 'react-icons/fi';
import { WordReveal } from './ui';
import { site } from '../data/site';

const ease = [0.22, 1, 0.36, 1];
const card = (delay) => ({
  initial: { opacity: 0, y: 40, scale: 0.94 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // Each layer drifts at its own speed as the hero scrolls away.
  const range = reduce ? [0, 0] : null;
  const ySlow = useTransform(scrollYProgress, [0, 1], range ?? [0, -60]);
  const yMid = useTransform(scrollYProgress, [0, 1], range ?? [0, -150]);
  const yFast = useTransform(scrollYProgress, [0, 1], range ?? [0, -260]);
  const copyY = useTransform(scrollYProgress, [0, 1], range ?? [0, 120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);

  return (
    <section className="hero" ref={ref}>
      <div className="hero-grid-lines" aria-hidden="true" />
      <motion.div className="hero-glow" style={{ scale: glowScale }} aria-hidden="true" />

      <div className="container hero-inner">
        <motion.div className="hero-copy" style={{ y: copyY, opacity: copyOpacity }}>
          <motion.span
            className="pill pill-dark"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="dot" /> Advising Nagpur families since {site.since}
          </motion.span>

          <WordReveal as="h1" className="h1" text="Wealth that grows. Cover that holds." delay={0.1} />

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
          >
            Mutual funds, LIC, health and general insurance, planned together by one advisor who knows your
            whole picture.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
          >
            <Link to="/contact" className="btn btn-lime">
              Book a free consultation <FiArrowUpRight aria-hidden="true" />
            </Link>
            <a href="#calculators" className="btn btn-ghost-light">Try the calculators</a>
          </motion.div>

          <motion.ul
            className="hero-points"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.95 }}
          >
            <li><FiCheck aria-hidden="true" /> First meeting is free</li>
            <li><FiCheck aria-hidden="true" /> 20 services, one advisor</li>
            <li><FiCheck aria-hidden="true" /> Help at claim time</li>
          </motion.ul>
        </motion.div>

        <div className="hero-visual" aria-hidden="true">
          <motion.div className="hv-layer hv-main" style={{ y: ySlow }}>
            <motion.div className="glass hv-card-main" {...card(0.35)}>
              <div className="hv-row">
                <span className="hv-icon lime"><FiTrendingUp /></span>
                <div>
                  <small>Monthly SIP</small>
                  <strong>₹10,000</strong>
                </div>
                <span className="hv-tag">15 years</span>
              </div>
              <div className="hv-value">
                <small>Could grow to</small>
                <span>₹50.5 L</span>
              </div>
              <svg viewBox="0 0 320 120" className="hv-chart">
                <defs>
                  <linearGradient id="hvFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#c8f56a" stopOpacity="0.45" />
                    <stop offset="1" stopColor="#c8f56a" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0 112 C60 108 110 98 160 82 C210 66 260 40 320 6 L320 120 L0 120 Z"
                  fill="url(#hvFill)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.3 }}
                />
                <motion.path
                  d="M0 112 C60 108 110 98 160 82 C210 66 260 40 320 6"
                  fill="none"
                  stroke="#c8f56a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.6, delay: 0.7, ease: 'easeInOut' }}
                />
                <path d="M0 112 L320 78" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeDasharray="5 7" />
              </svg>
              <div className="hv-legend">
                <span><i className="lg-lime" /> Estimated value</span>
                <span><i className="lg-dash" /> Amount invested</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div className="hv-layer hv-top" style={{ y: yFast }}>
            <motion.div className="glass hv-card-small float-a" {...card(0.6)}>
              <span className="hv-icon"><FiShield /></span>
              <div>
                <small>Term life cover</small>
                <strong>₹1 Cr</strong>
              </div>
              <svg viewBox="0 0 44 44" className="hv-ring">
                <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="5" />
                <motion.circle
                  cx="22" cy="22" r="18" fill="none" stroke="#c8f56a" strokeWidth="5" strokeLinecap="round"
                  transform="rotate(-90 22 22)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 0.82 }}
                  transition={{ duration: 1.4, delay: 1.1, ease: 'easeOut' }}
                />
              </svg>
            </motion.div>
          </motion.div>

          <motion.div className="hv-layer hv-bottom" style={{ y: yMid }}>
            <motion.div className="glass hv-card-small float-b" {...card(0.8)}>
              <span className="hv-icon"><FiHeart /></span>
              <div>
                <small>Family health floater</small>
                <strong>₹10 L, 4 members</strong>
              </div>
              <span className="hv-ok"><FiCheck /></span>
            </motion.div>
          </motion.div>

          <span className="hv-note">Illustration. Returns are not guaranteed.</span>
        </div>
      </div>

      <a href="#partners" className="hero-scroll" aria-label="Scroll down">
        <span>Scroll</span>
        <FiArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}
