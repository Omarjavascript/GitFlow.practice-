import Herosection from "@/components/Herosection";
import AboutSection from "@/components/Aboutsection";
import Contactsection from "@/components/Contactsection";
import FeaturesSection from "@/components/FeaturesSection";
export default function page() {
  return (
    <div>
      <Herosection />
      <AboutSection />
      <Contactsection />
      <FeaturesSection/>
    </div>
  );
}
