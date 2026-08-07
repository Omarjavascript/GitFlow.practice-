import Herosection from "@/components/Herosection";
import AboutSection from "@/components/Aboutsection";
import Pricing from "@/components/Pricing";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServiceSection from "@/components/ServiceSection";
import Ziadsection from "@/components/Ziadsection";
import Contactsection from "@/components/Contactsection";
import FeaturesSection from "@/components/FeaturesSection";
import FaqSection from "@/components/FaqSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export default function page() {
  return (
    <div>
      <Navbar />
      <Herosection />
      <ServiceSection />
      <Ziadsection />
      <AboutSection />
      <Pricing/>
      <TestimonialsSection />
      <Contactsection />
      <FeaturesSection />
      <FaqSection />
      <Footer/>
    </div>
  );
}
