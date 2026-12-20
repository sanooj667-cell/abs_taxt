import CompanyIntro from "@/components/CompanyIntro";
import ContactCTA from "@/components/ContactCTA";
import Hero from "@/components/Hero";
import IndustriesWeServe from "@/components/IndustriesWeServe";
import IntroMotion from "@/components/IntroMotion";
import Navbar from "@/components/Navbar";
import OurServices from "@/components/OurServices";
import ServiceMarquee from "@/components/ServiceMarquee";
import TaxInsights from "@/components/TaxInsights";
import Testimonials from "@/components/Testimonials";
import WhoWeHelp from "@/components/WhoWeHelp";
import WhyChoose from "@/components/WhyChoose";

export default function Home() {
  return (
    <IntroMotion>
      <Navbar />
      <main>
        <Hero />
        <ServiceMarquee />
        <CompanyIntro />
        <WhoWeHelp />
        <OurServices />
        <WhyChoose />
        <IndustriesWeServe />
        <Testimonials />
        <TaxInsights />
        <ContactCTA />
      </main>
    </IntroMotion>
  );
}
