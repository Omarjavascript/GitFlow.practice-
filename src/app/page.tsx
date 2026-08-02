import Herosection from "@/components/Herosection";
import Aboutsection from "@/components/Aboutseciton";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";
import Pricingsection from "@/components/Pricingsection";
import Blog from "@/components/Blog";
import Ziadsection from "@/components/Ziadsection";

import AboutSection from "@/components/Aboutsection";
import Contactsection from "@/components/Contactsection";
import FeaturesSection from "@/components/FeaturesSection";
export default function page() {
  return (
    <div>
      <Herosection />
      <Aboutsection />
      <Testimonial/>
      <Contact />
      <Pricingsection />
      <Blog />
      <Ziadsection />
      <AboutSection />
      <Contactsection />
      <FeaturesSection/>
    </div>
  );
}
