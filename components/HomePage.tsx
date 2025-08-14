import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { CampusSection } from './CampusSection';
import { FeaturesSection } from './FeaturesSection';
import { AboutSection } from './AboutSection';
import { CTASection } from './CTASection';
import { Footer } from './Footer';
import { FloatingMessenger } from './FloatingMessenger';

export function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <CampusSection />
      <FeaturesSection />
      <AboutSection />
      <CTASection />
      <Footer />
      <FloatingMessenger />
    </div>
  );
}
