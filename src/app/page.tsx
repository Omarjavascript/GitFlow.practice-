import Herosection from "@/components/Herosection";
import Aboutsection from "@/components/Aboutseciton";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";
import Pricingsection from "@/components/Pricingsection";
import Blog from "@/components/Blog";
import ServiceSection from "@/components/ServiceSection";
import Ziadsection from "@/components/Ziadsection";
import AboutSection from "@/components/Aboutsection";
import Contactsection from "@/components/Contactsection";
import FeaturesSection from "@/components/FeaturesSection";
import FaqSection from "@/components/FaqSection";

export default function page() {
  return (
    <div>
      <Herosection />
      <Aboutsection />
      <Testimonial/>
      <Contact />
      <Pricingsection />
      <Blog />
        <ServiceSection />
            <Ziadsection />
      <AboutSection />
      <Contactsection />
      <FeaturesSection/>
      <FaqSection />
    </div>
  )
}
