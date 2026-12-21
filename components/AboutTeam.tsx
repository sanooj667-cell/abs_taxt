import styles from "./AboutTeam.module.css";

// These published service areas will give way to employee biographies when verified
// names, roles and company photographs are available.
const teamFocusAreas = [
  {
    title: "Business advisory",
    description: "Practical financial guidance, cash flow planning and support for long-term growth.",
  },
  {
    title: "Accounting & bookkeeping",
    description: "Clear financial records, accurate reporting and dependable everyday accounting support.",
  },
  {
    title: "Taxation & compliance",
    description: "Structured tax preparation, timely filings and responsive compliance support.",
  },
] as const;

export default function AboutTeam() {
  return (
    <section id="team" aria-labelledby="about-team-title" className="inner-section">
      <div className="inner-container" data-about-section>
        <header className={styles.header}>
          <div>
            <p className="inner-eyebrow about-eyebrow">
              <span aria-hidden="true" data-about-line />
              <span data-about-stagger>Meet our team</span>
            </p>
            <h2 id="about-team-title" className={`inner-section-heading ${styles.heading}`}>
              <span data-about-mask className={styles.headingMask}>
                People behind <span className={styles.accent}>the clarity.</span>
              </span>
            </h2>
          </div>
          <p data-about-stagger className={`inner-copy ${styles.introduction}`}>
            A dedicated team committed to delivering reliable, practical, and client-focused
            financial solutions.
          </p>
        </header>

        <ul className={styles.teamGrid} aria-label="Our team's areas of expertise">
          {teamFocusAreas.map(({ title, description }) => (
            <li key={title} className={styles.profile} data-about-stagger>
              <div className={styles.portrait} aria-hidden="true">
                <svg viewBox="0 0 120 132" fill="none" className={styles.silhouette}>
                  <circle cx="60" cy="42" r="24" fill="#AAB9C8" />
                  <path
                    d="M13 132v-12c0-26 21-44 47-44s47 18 47 44v12H13Z"
                    fill="#AAB9C8"
                  />
                </svg>
              </div>
              <div className={styles.profileCopy}>
                <h3>{title}</h3>
                <p className="inner-copy">{description}</p>
              </div>
            </li>
          ))}
        </ul>

        <p data-about-stagger className={styles.profileNotice}>
          Individual profiles and company photographs will be added once confirmed.
        </p>
      </div>
    </section>
  );
}
