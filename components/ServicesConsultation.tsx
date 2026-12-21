import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import AboutDuotoneIcon from "@/components/AboutDuotoneIcon";
import styles from "./ServicesConsultation.module.css";

export default function ServicesConsultation() {
  return (
    <section className={styles.banner} aria-labelledby="services-consultation-title">
      <AboutDuotoneIcon icon="mission" className={styles.icon} />
      <div className={styles.copy}>
        <h2 id="services-consultation-title">Not sure which service you need?</h2>
        <p className="inner-copy">Talk to our team for the right guidance.</p>
      </div>
      <Link href="/contact" className={`button ${styles.button}`}>
        Get Consultation <ArrowUpRight aria-hidden="true" size={17} />
      </Link>
    </section>
  );
}
