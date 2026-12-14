export default function PageHero({ title, text }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}
