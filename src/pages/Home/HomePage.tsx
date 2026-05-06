import HeroSection from './HeroSection';
import LanguageSelector from './LanguageSelector';
import PopularCourses from './PopularCourses';
import ActivityFeed from './ActivityFeed';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <LanguageSelector />
      <PopularCourses />
      <ActivityFeed />
    </div>
  );
}
