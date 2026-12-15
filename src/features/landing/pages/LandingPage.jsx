import Hero from '../components/Hero.jsx';
import WhyWorkWithMe from '../components/WhyWorkWithMe.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import ServicesSection from '@/features/services/components/ServicesSection.jsx';
import ProblemsSlideshow from '@/features/problems/components/ProblemsSlideshow.jsx';

export default function LandingPage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      {/* <ProblemsSlideshow /> */}
      <WhyWorkWithMe />
      <CtaBanner />
    </>
  );
}
