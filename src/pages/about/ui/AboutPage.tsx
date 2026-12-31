import './AboutPage.scss';

export function AboutPage() {
  return (
    <article className="about">
      <header className="about__header">
        <p className="about__eyebrow">About Libri</p>
        <h1 className="about__title">A space for stories.</h1>
        <p className="about__lead">
          Libri is a digital literary space being shaped around the belief that
          books are more than text — they are places where perspectives begin.
        </p>
      </header>

      <div className="about__content">
        <p>
          The project brings together literature, readerly curiosity, and a quieter kind of digital design. Instead of treating books as items in a catalog, Libri is being developed as an editorial environment where stories can be encountered with context, atmosphere, and care.
        </p>
        <p>
          For now, the experience is intentionally minimal. The foundations are being laid for a product that will feel less like a dashboard and more like a well-made literary publication — thoughtful, precise, and open to the worlds contained within every page.
        </p>
      </div>
    </article>
  );
}
