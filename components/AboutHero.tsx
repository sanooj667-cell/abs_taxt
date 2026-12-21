import { ArrowDown } from "lucide-react";
import styles from "./AboutHeroStory.module.css";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-title"
      className={`inner-hero ${styles.hero}`}
    >
      <div aria-hidden="true" className={`inner-watermark ${styles.heroWatermark}`}>
        <span data-about-watermark>ABOUT</span>
      </div>

      <header className={`inner-container ${styles.heroContent}`}>
        <p className={`inner-eyebrow about-eyebrow ${styles.heroEyebrow}`}>
          <span aria-hidden="true" data-about-hero-line />
          <span data-about-hero-eyebrow>ABOUT US</span>
        </p>

        <h1 id="about-hero-title" className={`hero__title ${styles.heroTitle}`}>
          <span className={styles.mask}>
            <span data-about-hero-mask>Built on trust.</span>
          </span>{" "}
          <span className={`${styles.mask} ${styles.accent}`}>
            <span data-about-hero-mask>Driven by expertise.</span>
          </span>
        </h1>

        <p data-about-hero-fade className="hero__description">
          At ABS Tax Innovations, we help individuals and growing businesses bring clarity,
          structure, and confidence to accounting, taxation, and financial decisions.
          Accounting and tax advice for the decisions that matter.
        </p>

        <div data-about-hero-fade className="hero__actions">
          <a href="#our-story" className={`button ${styles.heroButton}`}>
            Get to Know Us
            <ArrowDown aria-hidden="true" size={18} />
          </a>
        </div>
      </header>
    </section>
  );
}
