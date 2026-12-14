import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import PageHero from '../components/PageHero';
import { Cta } from '../components/HomeSections';
import { categories, services } from '../data/site';

const labelOf = Object.fromEntries(categories.map((c) => [c.id, c.label]));

export default function Services() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('category');
  const active = categories.some((c) => c.id === requested) ? requested : 'all';
  const list = active === 'all' ? services : services.filter((s) => s.cat === active);

  const pick = (id) => setParams(id === 'all' ? {} : { category: id }, { replace: true, preventScrollReset: true });

  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Everything your money needs, in one place."
        text={`${services.length} services across investing, insurance and planning. Filter by what you are looking for.`}
      />

      <section className="catalog">
        <div className="container">
          <div className="chips chips-filter" role="group" aria-label="Filter services">
            {[{ id: 'all', label: 'All services' }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip chip-light${active === c.id ? ' is-on' : ''}`}
                aria-pressed={active === c.id}
                onClick={() => pick(c.id)}
              >
                {c.label}
                <span className="chip-count tabular">
                  {c.id === 'all' ? services.length : services.filter((s) => s.cat === c.id).length}
                </span>
              </button>
            ))}
          </div>

          <motion.div layout className="catalog-grid">
            <AnimatePresence mode="popLayout">
              {list.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.article
                    layout
                    key={s.title}
                    className="catalog-card"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="catalog-card-top">
                      <span className="rail-icon"><Icon aria-hidden="true" /></span>
                      <span className="rail-cat">{labelOf[s.cat]}</span>
                    </div>
                    <h2>{s.title}</h2>
                    <p>{s.text}</p>
                    <Link to={`/contact?topic=${encodeURIComponent(s.title)}`} className="text-link">
                      Ask about this <FiArrowUpRight aria-hidden="true" />
                    </Link>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Cta />
    </main>
  );
}
