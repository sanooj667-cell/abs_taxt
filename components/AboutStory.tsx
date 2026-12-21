import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "./AboutHeroStory.module.css";

export default function AboutStory() {
  return (
    <section
      id="our-story"
      aria-labelledby="about-story-title"
      className="inner-section"
    >
      <div className={`inner-container ${styles.storyGrid}`}>
        <div data-about-reveal-image className={styles.storyImage}>
          <Image
            src="/images/about-story.jpg"
            alt="Three professionals discussing financial documents in a bright office"
            fill
            data-about-parallax-image
            sizes="(min-width: 1440px) 575px, (min-width: 1024px) 45vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
            className={styles.storyPhoto}
          />
        </div>

        <div data-about-section className={styles.storyContent}>
          <div aria-hidden="true" className={`inner-watermark ${styles.storyWatermark}`}>
            <span data-about-watermark>STORY</span>
          </div>

          <p className="inner-eyebrow about-eyebrow">
            <span aria-hidden="true" data-about-line />
            <span data-about-stagger>OUR STORY</span>
          </p>

          <h2 id="about-story-title" className="inner-section-heading">
            <span className={styles.mask}>
              <span data-about-mask>More than numbers.</span>
            </span>{" "}
            <span className={`${styles.mask} ${styles.accent}`}>
              <span data-about-mask>A partner in your growth.</span>
            </span>
          </h2>

          <div className={`inner-copy ${styles.storyCopy}`}>
            <p data-about-stagger>
              At ABS Tax Innovations, we help individuals, families, and growing businesses
              navigate the complexities of accounting and taxation with clarity and confidence.
            </p>
            <p data-about-stagger>
              We start with your questions. Then we look at the records, explain the options and
              agree on the next step. Our approach combines practical financial insights with
              personalized solutions, helping businesses focus on sustainable growth.
            </p>
          </div>

          <div data-about-stagger className={styles.storyAction}>
            <Link href="/services" className={styles.storyLink}>
              Explore our services
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
