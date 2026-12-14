import { Link } from 'react-router-dom';
import { categories, site } from '../data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <Link to="/" className="footer-mast">{site.name}</Link>
        <div className="footer-cols">
          <p className="footer-about">Mutual funds, LIC, insurance and financial planning for Nagpur families since {site.since}.</p>
          <div>
            <h3>Services</h3>
            <ul>
              {categories.map((c) => (
                <li key={c.id}><Link to={`/services?category=${c.id}`}>{c.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">All services</Link></li>
              <li><Link to="/#calculators">Calculators</Link></li>
              <li><Link to="/contact">Book a consultation</Link></li>
            </ul>
          </div>
          <div>
            <h3>Reach us</h3>
            <ul>
              <li><a href={site.phoneHref}>{site.phone}</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>{site.addressLines.join(', ')}</li>
            </ul>
          </div>
        </div>
        <p className="footer-legal">
          Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Past
          performance is not an indicator of future returns. Calculators on this site are illustrations and not a
          promise of returns. Insurance is the subject matter of solicitation.
          {site.arn && ` AMFI-registered Mutual Fund Distributor, ${site.arn}.`}
          {site.irdai && ` ${site.irdai}.`}
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Nagpur, India</span>
        </div>
      </div>
    </footer>
  );
}
