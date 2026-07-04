import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import GameModesSection from '../components/GameModesSection';
import RankingsSection from '../components/RankingsSection';
import PricingSection from '../components/PricingSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <GameModesSection />
        <RankingsSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
