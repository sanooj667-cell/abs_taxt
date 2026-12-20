import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ClosingMotion from "@/components/ClosingMotion";
import styles from "./Closing.module.css";

export default function ContactCTA() {
  return (
    <section id="contact" aria-labelledby="contact-cta-heading" className={styles.cta}>
      <ClosingMotion>
        <span aria-hidden="true" className={styles.watermark} data-contact-watermark>
          CONNECT
        </span>
        <div className={styles.ctaContent}>
          <p className={styles.eyebrow}>Let&apos;s connect</p>
          <h2 id="contact-cta-heading" className={styles.ctaHeading}>
            <span data-contact-heading>Let&apos;s build a stronger financial future.</span>
          </h2>
          <p className={styles.ctaDescription}>Expert guidance. Confident decisions.</p>
          <div className={styles.actions}>
            <div data-magnet>
              <Link href="/contact" className={styles.primaryButton}>
                Book a Consultation <ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            </div>
            <div data-magnet>
              <Link href="/contact" className={styles.secondaryButton}>Contact Us</Link>
            </div>
          </div>
        </div>
      </ClosingMotion>
    </section>
  );
}
