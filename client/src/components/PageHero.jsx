import { motion } from 'framer-motion';
import { WordReveal } from './ui';

export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="hero-grid-lines" aria-hidden="true" />
      <div className="hero-glow hero-glow-small" aria-hidden="true" />
      <div className="container">
        <motion.span
          className="pill pill-dark"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="dot" /> {eyebrow}
        </motion.span>
        <WordReveal as="h1" className="h1 h1-page" text={title} delay={0.1} />
        {text && (
          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
