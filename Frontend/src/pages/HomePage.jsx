import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/home/HeroSection';
import AboutPreview from '../components/home/AboutPreview';
import ServicesSection from '../components/home/ServicesSection';
import WhyChooseSection from '../components/home/WhyChooseSection';
import TechStackSection from '../components/home/TechStackSection';
import FeaturedProjectsSection from '../components/home/FeaturedProjectsSection';
import IndustriesSection from '../components/home/IndustriesSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import LatestBlogsSection from '../components/home/LatestBlogsSection';
import CtaBanner from '../components/home/CtaBanner';

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutPreview />
        <ServicesSection />
        <WhyChooseSection />
        <TechStackSection />
        <FeaturedProjectsSection />
        <IndustriesSection />
        <TestimonialsSection />
        <LatestBlogsSection />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
