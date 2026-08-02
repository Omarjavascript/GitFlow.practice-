import Herosection from "@/components/Herosection";
import AboutSection from "@/components/Aboutsection";
import ServiceSection from "@/components/ServiceSection";
import Ziadsection from "@/components/Ziadsection";
import Contactsection from "@/components/Contactsection";
import FeaturesSection from "@/components/FeaturesSection";
import FaqSection from "@/components/FaqSection";
import Navbar from "@/components/Navbar";
export default function page() {
  return (
    <div>
      <Navbar />
      <Herosection />
      <ServiceSection />
      <Ziadsection />
      <AboutSection />
      <Contactsection />
      <FeaturesSection />
      <FaqSection />
    </div>
  );
}
