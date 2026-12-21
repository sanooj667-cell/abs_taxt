import AboutDuotoneIcon from "@/components/AboutDuotoneIcon";
import { coreValues } from "@/lib/about";
import styles from "./AboutPrinciples.module.css";

export default function AboutValues() {
  return (
    <section
      id="core-values"
      aria-labelledby="about-values-title"
      className="inner-section"
    >
      <div className={`inner-container ${styles.valuesContainer}`} data-about-section>
        <span aria-hidden="true" data-about-watermark className={`inner-watermark ${styles.valuesWatermark}`}>
          VALUES
        </span>
        <header>
          <p className="inner-eyebrow about-eyebrow">
            <span
              aria-hidden="true"
              data-about-line
            />
            <span data-about-stagger>OUR CORE VALUES</span>
          </p>

          <h2
            id="about-values-title"
            className="inner-section-heading overflow-hidden"
          >
            <span data-about-mask className="block">
              The principles behind <span className={styles.headingAccent}>everything we do.</span>
            </span>
          </h2>
        </header>

        <ul className={styles.valuesGrid}>
          {coreValues.map(({ id, title, icon, description }) => (
            <li key={id} data-about-stagger className={styles.valueItem}>
              <AboutDuotoneIcon icon={icon} className={styles.valueIcon} />
              <h3 className={styles.valueTitle}>{title}</h3>
              <p className={`inner-copy ${styles.valueDescription}`}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
