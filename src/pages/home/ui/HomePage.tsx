import { ComingSoonPanel } from './ComingSoonPanel';
import { ExploreLibri } from './ExploreLibri';
import { HomeHero } from './HomeHero';
import './HomePage.scss';

export function HomePage() {
  return (
    <div className="home">
      <HomeHero />
      <ExploreLibri />
      <ComingSoonPanel />
    </div>
  );
}
