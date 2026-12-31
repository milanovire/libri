import literaryStillLife from '@assets/literary-still-life.jpg';

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <header className="home-hero__header">
        <p className="home-hero__eyebrow">Your space, your stories</p>
        <h1 id="home-hero-title" className="home-hero__title">
          Welcome to <span className="home-hero__accent">Libri</span>.
        </h1>
        <p className="home-hero__subtitle">
          A new perspective on the world of literature.
        </p>
      </header>

      <div className="home-hero__workspace">
        <div className="home-hero__intro">
          <h2 className="home-hero__headline">
            A world <em>beyond</em> the pages.
          </h2>
          <p className="home-hero__description">
            Libri is a digital space where literature, stories, and readerly
            curiosity converge — an editorial environment for narratives that
            continue beyond the page.
          </p>

          <svg
            className="home-hero__mark"
            viewBox="0 0 120 76"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M22 14h76v48H22z"
              stroke="currentColor"
              strokeOpacity="0.9"
              strokeWidth="1.5"
            />
            <path
              d="M22 26h76"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <path
              d="M34 38h48M34 48h34"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              className="home-hero__mark-accent"
              d="M88 14v48"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <p className="home-hero__meta">The Libri experience · 2027</p>
        </div>

        <figure className="home-hero__media">
          <img
            src={literaryStillLife}
            alt="Vintage typewriter with letters and dried flowers on a table"
            width="1600"
            height="1179"
          />
        </figure>
      </div>
    </section>
  );
}
