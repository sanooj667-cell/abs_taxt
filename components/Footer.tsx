import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import ClosingMotion from "@/components/ClosingMotion";
import ContactDetails from "@/components/ContactDetails";
import { services } from "@/lib/services";
import styles from "./Closing.module.css";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Tax Insights", href: "/insights" },
  { name: "Contact Us", href: "/contact" },
];

function FooterLinks({ items }: { items: readonly { name: string; href: string }[] }) {
  return (
    <ul className={styles.linkList}>
      {items.map(({ name, href }) => (
        <li key={name}>
          <Link href={href} className={styles.footerLink}>
            <span>{name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

async function getCopyrightYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getUTCFullYear();
}

export default async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className={styles.footer}>
      <ClosingMotion>
        <div className={styles.footerContent}>
          <div className={styles.columns}>
            <div data-footer-column>
              <Link href="/" className={styles.logoLink} aria-label="ABS Tax Innovations home">
                <Image src="/images/logo.png" alt="" width={1312} height={1199} sizes="(min-width: 1024px) 160px, 118px" />
              </Link>
              <p className={styles.companyDescription}>
                Your trusted partner in accounting, taxation and business advisory.
              </p>
              <ul className={styles.socials} aria-label="Social profiles">
                <li aria-label="LinkedIn profile pending">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5.2 8.6a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM3.5 10h3.4v10H3.5zM9.1 10h3.3v1.4a3.5 3.5 0 0 1 3.2-1.7c2.8 0 4 1.7 4 4.6V20h-3.4v-5.2c0-1.4-.5-2.2-1.6-2.2-1.3 0-2 1-2 2.4v5H9.1z" />
                  </svg>
                </li>
                <li aria-label="Instagram profile pending">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M17 7h.01" strokeLinecap="round" />
                  </svg>
                </li>
                <li aria-label="Facebook profile pending">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 21v-8h2.8l.4-3.2H14v-2c0-.9.3-1.5 1.6-1.5h1.7V3.4a19 19 0 0 0-2.5-.2c-2.5 0-4.3 1.6-4.3 4.5v2.1H8V13h2.5v8z" />
                  </svg>
                </li>
              </ul>
            </div>
            <nav data-footer-column aria-labelledby="footer-quick-links">
              <h2 id="footer-quick-links">Quick Links</h2>
              <FooterLinks items={quickLinks} />
            </nav>
            <nav data-footer-column aria-labelledby="footer-services">
              <h2 id="footer-services">Our Services</h2>
              <FooterLinks items={services.map(({ title, slug }) => ({ name: title, href: `/services#${slug}` }))} />
            </nav>
            <div data-footer-column>
              <h2>Get in Touch</h2>
              <ContactDetails />
            </div>
          </div>
          <div className={styles.legal}>
            <p>&copy; {year} ABS Tax Innovations. All rights reserved.</p>
            <ul aria-label="Legal">
              <li>Privacy Policy</li>
              <li>Terms &amp; Conditions</li>
            </ul>
          </div>
        </div>
        <div aria-hidden="true" className={styles.brandMask}>
          <span data-footer-brand>ABS TAX INNOVATIONS</span>
        </div>
      </ClosingMotion>
    </footer>
  );
}
