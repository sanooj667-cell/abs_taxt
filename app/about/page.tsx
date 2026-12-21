import type { Metadata } from "next";
import AboutHero from "@/components/AboutHero";
import AboutMissionVision from "@/components/AboutMissionVision";
import AboutMotion from "@/components/AboutMotion";
import AboutStory from "@/components/AboutStory";
import AboutTeam from "@/components/AboutTeam";
import AboutValues from "@/components/AboutValues";
import AboutWhyAbs from "@/components/AboutWhyAbs";
import ContactCTA from "@/components/ContactCTA";
import Navbar from "@/components/Navbar";
import "../inner-page.css";
import "./about.css";

export const metadata: Metadata = {
  title: "About Us | ABS TAX INNOVATIONS",
  description:
    "Built on trust and driven by expertise. Learn about ABS Tax Innovations' mission, core values, and approach to accounting, taxation, and business advisory.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="inner-page about-page">
        <AboutMotion>
          <AboutHero />
          <AboutStory />
          <AboutMissionVision />
          <AboutValues />
          <AboutTeam />
          <AboutWhyAbs />
        </AboutMotion>
        <ContactCTA />
      </main>
    </>
  );
}
