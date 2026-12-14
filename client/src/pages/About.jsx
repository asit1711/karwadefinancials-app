import PageHero from '../components/PageHero';
import { Cta, Partners, Process, Stats } from '../components/HomeSections';
import { site } from '../data/site';

const values = [
  ['Advice before products', 'We start with your goals and what you already hold. If you do not need a new policy, we say so.'],
  ['Plain language', 'Every fund and policy explained in words you can repeat to your family: what it costs, what it pays, what can go wrong.'],
  ['Present at claim time', 'We handle the forms and follow up with the insurer when you need the money most.'],
];

export default function About() {
  const years = new Date().getFullYear() - site.since;

  return (
    <main>
      <PageHero
        title={`${years} years. One city. One promise.`}
        text="Financial advice works best when the person giving it will still be there in twenty years."
      />

      <section className="section section--s">
        <div className="container about-grid">
          <figure className="about-figure">
            <div className="about-photo" data-slot="founder" data-alt="A portrait of the founder of Karwade Financial">
              <img src="/advisor.jpg" width="704" height="1070" alt="The founder of Karwade Financial" />
            </div>
            <figcaption>Since {site.since}. Founder, {site.name}</figcaption>
          </figure>
          <div className="about-text">
            <h2>Started as a family agency. Still run like one.</h2>
            <p>
              {site.name} opened in Nagpur in {site.since} with a simple idea: sit with each family, understand what
              they are working towards, and recommend only what helps them get there.
            </p>
            <p>
              Today that covers mutual funds, LIC, health and general insurance, and planning for retirement,
              education and tax. The way we work has not changed. We meet you in person, explain every
              recommendation, and pick up the phone when you need to make a claim.
            </p>
          </div>
        </div>
      </section>

      <Stats />

      <section className="band">
        <div className="container values-grid">
          <h2>Three promises we keep.</h2>
          <dl className="ruled why-rows">
            {values.map(([title, text]) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <Process />
      <div className="container"><Partners /></div>
      <Cta />
    </main>
  );
}
