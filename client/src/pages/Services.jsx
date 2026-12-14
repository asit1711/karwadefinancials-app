import { Link, useSearchParams } from 'react-router-dom';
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
        title="Everything your money needs, in one place."
        text={`${services.length} services across investing, insurance and planning. Filter by what you are looking for.`}
      />

      <section className="section section--s catalog">
        <div className="container">
          <div className="chips" role="group" aria-label="Filter services">
            {[{ id: 'all', label: 'All services' }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                className="chip"
                aria-pressed={active === c.id}
                onClick={() => pick(c.id)}
              >
                {c.label}
                <span className="num">
                  {c.id === 'all' ? services.length : services.filter((s) => s.cat === c.id).length}
                </span>
              </button>
            ))}
          </div>

          <h2 className="catalog-head">{active === 'all' ? 'All services' : labelOf[active]}</h2>
          <ul className="ruled svc-rows svc-rows--index">
            {list.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="svc-cat">{labelOf[s.cat]}</span>
                <Link to={`/contact?topic=${encodeURIComponent(s.title)}`} className="link">Ask about this</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </main>
  );
}
