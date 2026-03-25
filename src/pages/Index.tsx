import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutStrip from "@/components/AboutStrip";
import ServicesSection from "@/components/ServicesSection";
import BarbersSection from "@/components/BarbersSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="site-canvas min-h-screen relative">
      <Navbar />
      <main>
        <HeroSection />
        <AboutStrip />
        <ServicesSection />
        <BarbersSection />
        <GallerySection />
        <ReviewsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
