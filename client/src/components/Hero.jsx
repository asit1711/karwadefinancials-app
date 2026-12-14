import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <figure className="hero-photo" data-slot="hero" data-alt="The Karwade Financial office, an advisor with clients">
          <img
            src="/office-meeting.jpg"
            width="1800"
            height="1005"
            alt="An advisor greeting a couple at the Karwade Financial office"
            fetchpriority="high"
          />
        </figure>
        <div className="hero-ledge">
          <h1>Wealth that grows. Cover that holds.</h1>
          <div className="hero-side">
            <p className="lead">Mutual funds, LIC and insurance, planned together by one Nagpur advisor.</p>
            <div className="actions">
              <Link to="/contact" className="btn">Book a free consultation</Link>
              <a href="#calculators" className="link">Try the calculators</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
