import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import BackgroundTypography from "@/components/BackgroundTypography";
import styles from "./OurServices.module.css";
import OurServicesMotion from "@/components/OurServicesMotion";
import ServiceRelay from "@/components/ServiceRelay";
import { type ServiceItem, services } from "@/lib/services";

export default function OurServices({ items = services }: { items?: readonly ServiceItem[] }) {
  return (
    <section
      id="our-services"
      aria-labelledby="our-services-title"
      className={styles.section}
    >
      <OurServicesMotion>
        <BackgroundTypography
          text="EXPERTISE"
        />
        <div className={styles.content}>
          <header className="text-center">
            <h2
              id="our-services-title"
              className={styles.heading}
            >
              <span className="block" data-services-title>
                Our <span className={styles.headingAccent}>Services</span>
              </span>
            </h2>
            <p
              className={styles.description}
              data-services-description
            >
              Comprehensive accounting, tax and advisory services designed to simplify your
              finances and support your growth.
            </p>
          </header>

          <ServiceRelay items={items} />

          <div className={styles.cta} data-services-cta>
            <Link
              className={styles.button}
              href="/services"
            >
              Explore All Services
              <ArrowUpRight
                aria-hidden="true"
                className={styles.arrow}
              />
            </Link>
          </div>
        </div>
      </OurServicesMotion>
    </section>
  );
}