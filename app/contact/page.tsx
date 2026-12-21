import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import ContactIcon from "./ContactIcon";
import ContactMotion from "./ContactMotion";
import SelectedEnquiryForm, { EnquiryForm } from "./EnquiryForm";
import { faqs, office, previewContact } from "./contactData";
import "../inner-page.css";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us | ABS TAX INNOVATIONS",
  description: "Get in touch with ABS Tax Innovations about accounting, taxation, compliance and business advisory.",
};

const phone = `tel:${office.phone.replace(/[^\d+]/g, "")}`;
const email = `mailto:${office.email}`;
const whatsapp = `https://wa.me/${office.whatsapp.replace(/\D/g, "")}`;
const address = encodeURIComponent(office.address);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${address}`;

const options = [
  { title: "Call Us", description: "Speak with our team", href: phone, icon: "phone" },
  { title: "Send a Message", description: "Tell us what you need", href: "#enquiry", icon: "message" },
  { title: "Email Us", description: "Write to us directly", href: email, icon: "email" },
] as const;

const details = [
  { title: "Office Address", value: office.address, icon: "pin", href: "" },
  { title: "Phone Number", value: office.phone, icon: "phone", href: phone },
  { title: "Email Address", value: office.email, icon: "email", href: email },
  { title: "Working Hours", value: office.hours, icon: "clock", href: "" },
] as const;

const steps = [
  { title: "You get in touch.", description: "Share what you need help with and the best way to reach you.", icon: "message" },
  { title: "We call you back.", description: "We’ll ask a few questions to understand your priorities and timing.", icon: "phone" },
  { title: "We have a discussion.", description: "We’ll talk through your options and agree on the next steps.", icon: "person" },
] as const;

export default function ContactPage() {
  const enquiryReady = Boolean(process.env.CONTACT_ENQUIRY_WEBHOOK_URL);
  return (
    <>
      <Navbar />
      <main className={`inner-page ${styles.contact}`} id="contact">
        <ContactMotion>
          <section className={`inner-hero ${styles.hero}`} data-contact-hero aria-labelledby="contact-title">
            <div className={`inner-watermark ${styles.watermark}`} aria-hidden="true"><span data-contact-watermark>CONTACT</span></div>
            <div className="inner-container">
              <p className="inner-eyebrow">Contact Us</p>
              <h1 className={`hero__title ${styles.heroHeading}`} id="contact-title">
                <span className={styles.mask}><span data-contact-heading>How would you like to</span></span>{" "}
                <span className={`hero__accent ${styles.mask}`}><span data-contact-heading>reach us?</span></span>
              </h1>
              <p className="hero__description">Tell us what’s on your mind, from a tax question to planning your next business move.</p>
              {previewContact && <p className={styles.preview}>Development preview. Contact details and office location are examples.</p>}
              <div className={styles.options}>
                {options.map(({ title, description, href, icon }, index) => (
                  <a className={styles.option} href={href} key={title} data-contact-option>
                    <ContactIcon name={icon} />
                    <span><strong>{title}</strong><small>{description}</small></span>
                    {index === 1 ? <ArrowDownRight size={19} aria-hidden="true" /> : <ArrowUpRight size={19} aria-hidden="true" />}
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className={`inner-container ${styles.section} ${styles.enquiry}`} aria-labelledby="get-in-touch" data-contact-group>
            <div data-contact-reveal>
              <p className={`inner-eyebrow ${styles.eyebrow}`}>Get in Touch</p>
              <h2 className="inner-section-heading" id="get-in-touch">Talk to a person.</h2>
              <p className="inner-copy">Tell us where you need support. A little context helps us make the first conversation count.</p>
              <dl className={styles.details}>
                {details.map(({ title, value, icon, href }) => (
                  <div className={styles.detail} key={title}>
                    <ContactIcon name={icon} size={27} />
                    <div><dt>{title}</dt><dd>{href ? <a href={href}>{value}</a> : value}</dd></div>
                  </div>
                ))}
              </dl>
            </div>
            <div id="enquiry" className={styles.formAnchor} data-contact-reveal>
              <Suspense fallback={<EnquiryForm ready={false} />}>
                <SelectedEnquiryForm ready={enquiryReady} />
              </Suspense>
            </div>
          </section>

          <section className={`inner-container ${styles.section}`} aria-labelledby="next-steps" data-contact-group>
            <h2 className="inner-section-heading" id="next-steps">What happens next?</h2>
            <ol className={styles.steps}>
              {steps.map(({ title, description, icon }, index) => (
                <li className={styles.step} key={title} data-contact-reveal>
                  <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                  <ContactIcon name={icon} size={38} />
                  <h3>{title}</h3>
                  <p className="inner-copy">{description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={`inner-container ${styles.section}`} aria-labelledby="office-location">
            <div className={styles.office}>
              <iframe title={previewContact ? "Example office location in Fort Kochi" : "ABS Tax Innovations office on Google Maps"} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" src={`https://maps.google.com/maps?q=${address}&output=embed`} />
              <div className={styles.officeCopy}>
                <p className="inner-eyebrow">Office Location</p>
                <h2 className="inner-section-heading" id="office-location">Find our office.</h2>
                <address>{office.address}</address>
                <a className={`${styles.button} ${styles.cyanButton}`} href={directions} target="_blank" rel="noopener noreferrer">Get Directions <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </div>
          </section>

          <section className={`inner-container ${styles.section}`} aria-labelledby="contact-faq">
            <h2 className="inner-section-heading" id="contact-faq">Before you get in touch.</h2>
            <div className={styles.faq}>
              {faqs.map(({ question, answer, icon }) => (
                <article key={question}>
                  <ContactIcon name={icon} size={28} />
                  <h3>{question}</h3>
                  <p className="inner-copy">{answer}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={`inner-container ${styles.section} ${styles.final}`} aria-labelledby="lets-talk">
            <h2 className="hero__title" id="lets-talk">Let’s <span className="hero__accent">talk.</span></h2>
            <p className="hero__description">Tell us what you are working through and where you could use a hand.</p>
            <div className={styles.finalActions}>
              <a className={styles.button} href={phone}><ContactIcon name="phone" size={20} /> Call Us</a>
              <a className={`${styles.button} ${styles.lightButton}`} href={whatsapp} target="_blank" rel="noopener noreferrer"><ContactIcon name="message" size={20} /> Chat on WhatsApp</a>
            </div>
          </section>
        </ContactMotion>
      </main>
    </>
  );
}
