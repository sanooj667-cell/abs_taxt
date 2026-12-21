import type { Metadata } from "next";
import ContactCTA from "@/components/ContactCTA";
import Navbar from "@/components/Navbar";
import ServicesAccordion from "@/components/ServicesAccordion";
import ServicesConsultation from "@/components/ServicesConsultation";
import ServicesHero from "@/components/ServicesHero";
import { services } from "@/lib/services";
import "../inner-page.css";
import styles from "./ServicesPage.module.css";

export const metadata: Metadata = {
  title: "Services | ABS TAX INNOVATIONS",
  description:
    "Explore accounting, taxation, business advisory, payroll, business registration, and audit support from ABS Tax Innovations.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="inner-page">
        <ServicesHero />
        <div className={`inner-container ${styles.content}`}>
          <ServicesAccordion items={services} />
          <div className={styles.consultation}>
            <ServicesConsultation />
          </div>
        </div>
        <ContactCTA />
      </main>
    </>
  );
}
