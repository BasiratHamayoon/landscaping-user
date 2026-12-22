import HeroSection from '@/components/home/HeroSection';
import BrandsSection from '@/components/home/BrandsSection';
import AboutSection from '@/components/home/AboutSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import ServicesSection from '@/components/home/ServicesSection';
import FeaturedProductsSection from '@/components/home/FeaturedProductsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import LocationsSection from '@/components/home/LocationsSection';
import FAQSection from '@/components/home/FAQSection';

export const metadata = {
  title: 'The Maple Landscaping LLC | Landscape Design & Garden Maintenance in Dubai, UAE',
  description:
    'Transform your outdoor space with professional landscape design, garden maintenance, swimming pools, pergolas, and premium botanical products in Dubai, UAE.',
};

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden">
      <HeroSection />
      <BrandsSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <FeaturedProductsSection />
      <TestimonialsSection />
      <LocationsSection />
      <FAQSection />
    </div>
  );
}