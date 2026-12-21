import AboutDuotoneIcon from "@/components/AboutDuotoneIcon";
import { missionVision } from "@/lib/about";
import styles from "./AboutPrinciples.module.css";

export default function AboutMissionVision() {
  return (
    <section
      id="mission-vision"
      aria-labelledby="mission-vision-heading"
      className="inner-section"
    >
      <div className="inner-container" data-about-section>
        <h2 id="mission-vision-heading" className="sr-only">
          Mission and Vision
        </h2>

        <div className={styles.missionGrid}>
          {missionVision.map(({ id, number, title, description }) => (
            <article key={id} className={styles.missionItem}>
              <span
                aria-hidden="true"
                data-about-number
                data-about-watermark
                className={`inner-watermark ${styles.missionNumber}`}
              >
                {number}
              </span>

              <div className={styles.missionContent} data-about-stagger>
                <AboutDuotoneIcon icon={id} className={styles.missionIcon} />
                <h3 className={styles.missionTitle}>
                  {title}
                </h3>
                <p className={`inner-copy ${styles.missionDescription}`}>
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
