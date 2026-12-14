import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiMessageCircle, FiPhone } from 'react-icons/fi';
import { categories, site } from '../data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <span className="brand-mark" aria-hidden="true">K</span>
              <span className="brand-name">Karwade<span> Financial</span></span>
            </Link>
            <p>Mutual funds, LIC, insurance and financial planning for Nagpur families since {site.since}.</p>
          </div>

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
            <ul className="footer-contact">
              <li><FiPhone aria-hidden="true" /><a href={site.phoneHref}>{site.phone}</a></li>
              <li><FiMessageCircle aria-hidden="true" /><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
              <li><FiMail aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><FiMapPin aria-hidden="true" /><span>{site.addressLines.join(', ')}</span></li>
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
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>Nagpur, India</span>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">Karwade</div>
    </footer>
  );
}
