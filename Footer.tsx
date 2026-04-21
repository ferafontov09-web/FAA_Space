import { StarfieldBackground } from '@/components/StarfieldBackground';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/sections/Hero';
import { Introduction } from '@/sections/Introduction';
import { Timeline } from '@/sections/Timeline';
import { HypothesesCarousel } from '@/sections/HypothesesCarousel';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <>
      {/* Background layers */}
      <StarfieldBackground />

      {/* Navigation */}
      <Navigation />

      {/* Page content */}
      <main className="relative" style={{ zIndex: 1 }}>
        <Hero />
        <Introduction />
        <Timeline />
        <HypothesesCarousel />
        <Footer />
      </main>
    </>
  );
}

export default App;
