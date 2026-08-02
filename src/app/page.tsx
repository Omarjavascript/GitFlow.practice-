import Herosection from "@/components/Herosection";
import Ziadsection from "@/components/Ziadsection";
import AboutSection from "@/components/Aboutsection";
import Contactsection from "@/components/Contactsection";
import FeaturesSection from "@/components/FeaturesSection";
import FaqSection from "@/components/FaqSection";

export default function page() {
  return (
    <div>
      <Herosection />
      <Ziadsection />
      <AboutSection />
      <Contactsection />
      <FeaturesSection/>
      <FaqSection />

    </div>
  )
}
