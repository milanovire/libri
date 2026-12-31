import { ChevronRightIcon } from '@shared/ui';
import { navigationItems } from '@widgets/sidebar';

const exploreIds = new Set(['library', 'discover', 'collections']);
const exploreItems = navigationItems.filter((item) => exploreIds.has(item.id));

export function ExploreLibri() {
  return (
    <section className="explore" aria-labelledby="explore-title">
      <div className="explore__header">
        <h2 id="explore-title" className="explore__title">
          Explore Libri
        </h2>
        <p className="explore__subtitle">Future sections of your workspace.</p>
      </div>

      <div className="explore__grid">
        {exploreItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              className="explore__item"
              aria-disabled="true"
              title={`${item.label} — very soon`}
            >
              <span className="explore__icon" aria-hidden="true">
                <Icon />
              </span>
              <span className="explore__copy">
                <span className="explore__label">{item.label}</span>
                <span className="explore__meta">Very soon</span>
              </span>
              <ChevronRightIcon className="explore__arrow" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
