import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SectionHead, Tabs } from './ui';
import { categories, services } from '../data/site';

/** The services, one category at a time. */
export default function ServicesRail() {
  const [cat, setCat] = useState(categories[0].id);

  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHead split title={`${services.length} services. One person to call.`}>
          <Link to="/services" className="link">See all services</Link>
        </SectionHead>
        <Tabs label="Service categories" items={categories} value={cat} onChange={setCat} idBase="svc" />
        {categories.map((c) => (
          <ul key={c.id} className="ruled svc-rows" role="tabpanel" id={`svc-panel-${c.id}`} aria-labelledby={`svc-tab-${c.id}`} hidden={c.id !== cat}>
            {services.filter((s) => s.cat === c.id).map((s) => (
              <li key={s.title}>
                <h3><Link to={`/services?category=${s.cat}`}>{s.title}</Link></h3>
                <p>{s.text}</p>
                <Link to={`/contact?topic=${encodeURIComponent(s.title)}`} className="link">Ask about this</Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
