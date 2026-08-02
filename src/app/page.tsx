import Herosection from "@/components/Herosection";
import Aboutsection from "@/components/Aboutseciton";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";
import Pricingsection from "@/components/Pricingsection";
import Blog from "@/components/Blog";
import ServiceSection from "@/components/ServiceSection";

export default function page() {
  return (
    <>
      <Herosection />
      <Aboutsection />
      <Testimonial/>
      <Contact />
      <Pricingsection />
      <Blog />
        <ServiceSection />
    </>
  );
}
